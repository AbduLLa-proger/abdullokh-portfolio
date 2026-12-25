import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { Resend } from "resend";
import { POST } from "../app/api/contact/route";

const url = "http://localhost/api/contact";
const validContact = {
  name: "Alex",
  email: "visitor@example.com",
  message: "Hello from the contact form.",
};
const configuration = {
  RESEND_API_KEY: "test-api-key",
  CONTACT_FROM_EMAIL: "portfolio@example.com",
  CONTACT_TO_EMAIL: "owner@example.com",
};

const deliveries: unknown[] = [];
let providerResponse: () => Response;

beforeEach(() => {
  Object.assign(process.env, configuration);
  deliveries.length = 0;
  providerResponse = () => Response.json({ id: "mock-email-id" });

  mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) => {
    assert.equal(init?.method, "POST");
    assert.ok(typeof init?.body === "string");
    const payload: unknown = JSON.parse(init.body);
    deliveries.push(payload);
    return providerResponse();
  });
});

afterEach(() => mock.restoreAll());

const jsonRequest = (data: unknown, headers?: HeadersInit) => {
  const requestHeaders = new Headers(headers);
  if (!requestHeaders.has("content-type")) {
    requestHeaders.set("content-type", "application/json");
  }

  return new Request(url, {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify(data),
  });
};

const assertError = async (response: Response, status: number, code: string) => {
  assert.equal(response.status, status);
  const body: unknown = await response.json();
  assert.ok(body && typeof body === "object" && "message" in body);
  assert.equal(typeof body.message, "string");
  assert.deepEqual(body, { ok: false, code, message: body.message });
  return body.message;
};

test("returns 200 after Resend accepts a trimmed international submission", async () => {
  const response = await POST(
    jsonRequest({
      name: "  Абдуллох  ",
      email: "  привет+работа@bücher.example  ",
      message: "  Салом! <b>Пример</b>\nСпасибо.  ",
      website: "",
    }, { "content-type": "Application/JSON; charset=UTF-8" }),
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    message: "Message sent successfully.",
  });
  assert.deepEqual(deliveries, [{
    from: "Portfolio <portfolio@example.com>",
    to: ["owner@example.com"],
    reply_to: "привет+работа@xn--bcher-kva.example",
    subject: "Portfolio message",
    text: "Name: Абдуллох\nEmail: привет+работа@xn--bcher-kva.example\n\nMessage:\nСалом! <b>Пример</b>\nСпасибо.",
  }]);
});

test("accepts the maximum name, email, and message lengths", async () => {
  const domain = ["a".repeat(63), "b".repeat(63), "c".repeat(61)].join(".");
  const response = await POST(jsonRequest({
    name: "🙂".repeat(100),
    email: "a".repeat(64) + "@" + domain,
    message: "🙂".repeat(5000),
  }));
  assert.equal(response.status, 200);
  assert.equal(deliveries.length, 1);
});

test("rejects fields beyond their individual length limits", async () => {
  const domain = ["a".repeat(63), "b".repeat(63), "c".repeat(62)].join(".");
  for (const override of [
    { name: "a".repeat(101) },
    { message: "🙂".repeat(5001) },
    { email: "a".repeat(64) + "@" + domain },
  ]) {
    await assertError(await POST(jsonRequest({ ...validContact, ...override })), 400, "invalid_request");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects invalid email addresses", async () => {
  for (const email of ["visitor", "visitor@@example.com", "a..b@example.com", "a@example.com/path", "a@-example.com"]) {
    await assertError(await POST(jsonRequest({ ...validContact, email })), 400, "invalid_request");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects an empty value in every required field", async () => {
  for (const field of Object.keys(validContact)) {
    await assertError(await POST(jsonRequest({ ...validContact, [field]: "" })), 400, "invalid_request");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects whitespace-only values in every required field", async () => {
  for (const field of Object.keys(validContact)) {
    await assertError(
      await POST(jsonRequest({ ...validContact, [field]: " \t\n\u00a0 " })),
      400,
      "invalid_request",
    );
  }
  assert.equal(deliveries.length, 0);
});

test("rejects invalid payload and field types", async () => {
  for (const data of [
    null,
    [],
    "contact",
    {},
    { ...validContact, name: 12 },
    { ...validContact, email: ["visitor@example.com"] },
    { ...validContact, message: {} },
    { ...validContact, website: null },
  ]) {
    await assertError(await POST(jsonRequest(data)), 400, "invalid_request");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects visitor attempts to supply sender or recipient fields", async () => {
  for (const field of ["from", "to", "replyTo"]) {
    await assertError(
      await POST(jsonRequest({ ...validContact, [field]: "other@example.com" })),
      400,
      "invalid_request",
    );
  }
  assert.equal(deliveries.length, 0);
});

test("rejects an oversized declared request body", async () => {
  const response = await POST(jsonRequest(validContact, { "content-length": "65537" }));
  await assertError(response, 413, "payload_too_large");
  assert.equal(deliveries.length, 0);
});

test("counts bytes when the content length is absent or understated", async () => {
  const data = { ...validContact, message: "🙂".repeat(16_400) };
  for (const headers of [undefined, { "content-length": "200" }]) {
    await assertError(await POST(jsonRequest(data, headers)), 413, "payload_too_large");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects malformed JSON and invalid UTF-8", async () => {
  for (const body of ['{"name":', new Uint8Array([0x22, 0xff, 0x22])]) {
    const request = new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
    });
    await assertError(await POST(request), 400, "invalid_request");
  }
  assert.equal(deliveries.length, 0);
});

test("rejects unsupported content types, including a native HTML form POST", async () => {
  const request = new Request(url, {
    method: "POST",
    body: new URLSearchParams(validContact),
  });
  await assertError(await POST(request), 415, "unsupported_media_type");
  assert.equal(deliveries.length, 0);
});

test("returns 503 when any required environment variable is missing", async () => {
  for (const [key, value] of Object.entries(configuration)) {
    delete process.env[key];
    await assertError(await POST(jsonRequest(validContact)), 503, "service_unavailable");
    process.env[key] = value;
  }
  assert.equal(deliveries.length, 0);
});

test("returns 503 when a configured address is invalid", async () => {
  process.env.CONTACT_FROM_EMAIL = "invalid-address";
  await assertError(await POST(jsonRequest(validContact)), 503, "service_unavailable");
  assert.equal(deliveries.length, 0);
});

test("maps a returned Resend error to a generic 502", async (context) => {
  context.mock.method(console, "error", () => undefined);
  providerResponse = () => Response.json(
    { name: "validation_error", message: "Private upstream diagnostics" },
    { status: 422 },
  );

  const message = await assertError(await POST(jsonRequest(validContact)), 502, "provider_failure");
  assert.equal(message, "Unable to send the message.");
  assert.equal(deliveries.length, 1);
});

test("maps a thrown provider exception to a generic 502", async (context) => {
  context.mock.method(Resend.prototype, "post", async () => {
    throw new Error("Private exception details");
  });

  const message = await assertError(await POST(jsonRequest(validContact)), 502, "provider_failure");
  assert.equal(message, "Unable to send the message.");
  assert.equal(deliveries.length, 0);
});

test("silently discards a filled honeypot even when Resend is unconfigured", async () => {
  delete process.env.RESEND_API_KEY;
  const response = await POST(jsonRequest({ ...validContact, website: "bot.example.com" }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    message: "Message sent successfully.",
  });
  assert.equal(deliveries.length, 0);
});
