import { domainToASCII } from "node:url";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const maxBodyBytes = 64 * 1024;
const contactFields = new Set(["name", "email", "message", "website"]);
const emailAtom = /^[\p{L}\p{M}\p{N}!#$%&'*+\/=?^_\x60{|}~-]+$/u;
const emailDomain = /^[\p{L}\p{M}\p{N}.-]+$/u;
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

const errors = {
  invalid_request: { status: 400, message: "Invalid contact request." },
  payload_too_large: { status: 413, message: "Contact request is too large." },
  unsupported_media_type: {
    status: 415,
    message: "Send the contact request as application/json.",
  },
  provider_failure: { status: 502, message: "Unable to send the message." },
  service_unavailable: {
    status: 503,
    message: "The contact service is unavailable.",
  },
} as const;

type ErrorCode = keyof typeof errors;
type ContactResponse =
  | { ok: true; message: string }
  | { ok: false; code: ErrorCode; message: string };
type JsonBody =
  | { ok: true; value: unknown }
  | { ok: false; code: "invalid_request" | "payload_too_large" };

const errorResponse = (code: ErrorCode) => {
  const { status, message } = errors[code];
  return NextResponse.json<ContactResponse>(
    { ok: false, code, message },
    { status },
  );
};

const successResponse = () =>
  NextResponse.json<ContactResponse>({
    ok: true,
    message: "Message sent successfully.",
  });

const readJsonBody = async (request: Request): Promise<JsonBody> => {
  if (Number(request.headers.get("content-length")) > maxBodyBytes) {
    return { ok: false, code: "payload_too_large" };
  }

  if (!request.body) {
    return { ok: false, code: "invalid_request" };
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytesRead = 0;
  let text = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;

      bytesRead += value.byteLength;
      if (bytesRead > maxBodyBytes) {
        void reader.cancel().catch(() => undefined);
        return { ok: false, code: "payload_too_large" };
      }
      text += decoder.decode(value, { stream: true });
    }

    const value: unknown = JSON.parse(text + decoder.decode());
    return { ok: true, value };
  } catch {
    return { ok: false, code: "invalid_request" };
  } finally {
    reader.releaseLock();
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const boundedText = (value: unknown, maxLength: number) => {
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed && [...trimmed].length <= maxLength ? trimmed : null;
};

const normalizeEmail = (value: unknown) => {
  const email = boundedText(value, 254);
  if (!email) return null;

  const parts = email.split("@");
  if (parts.length !== 2) return null;

  const [local, domain] = parts;
  if (!local.split(".").every((part) => emailAtom.test(part)) || !emailDomain.test(domain)) {
    return null;
  }

  const asciiDomain = domainToASCII(domain);
  const labels = asciiDomain.split(".");
  if (
    labels.length < 2 ||
    !labels.every((label) => domainLabel.test(label)) ||
    !/[a-z]/i.test(labels[labels.length - 1])
  ) {
    return null;
  }

  const address = local + "@" + asciiDomain;
  return Buffer.byteLength(local) <= 64 && Buffer.byteLength(address) <= 254
    ? address
    : null;
};

export const POST = async (request: Request) => {
  const mediaType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (mediaType !== "application/json") {
    return errorResponse("unsupported_media_type");
  }

  const body = await readJsonBody(request);
  if (!body.ok) return errorResponse(body.code);

  const data = body.value;
  if (!isRecord(data) || Object.keys(data).some((key) => !contactFields.has(key))) {
    return errorResponse("invalid_request");
  }

  const name = boundedText(data.name, 100);
  const email = normalizeEmail(data.email);
  const message = boundedText(data.message, 5000);
  const { website = "" } = data;
  if (!name || !email || !message || typeof website !== "string") {
    return errorResponse("invalid_request");
  }

  if (website.trim()) {
    return successResponse();
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = normalizeEmail(process.env.CONTACT_FROM_EMAIL);
  const to = normalizeEmail(process.env.CONTACT_TO_EMAIL);
  if (!apiKey || !from || !to) {
    return errorResponse("service_unavailable");
  }

  try {
    const resend = new Resend(apiKey);
    const { data: receipt, error } = await resend.emails.send({
      from: "Portfolio <" + from + ">",
      to: [to],
      replyTo: email,
      subject: "Portfolio message",
      text: ["Name: " + name, "Email: " + email, "", "Message:", message].join("\n"),
    });

    if (error || !receipt?.id) return errorResponse("provider_failure");
    return successResponse();
  } catch {
    return errorResponse("provider_failure");
  }
};
