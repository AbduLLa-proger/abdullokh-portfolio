"use client";

import { useRef, useState, type FormEvent } from "react";

const endpoint = "/api/contact";
const feedback = {
  success: "Сообщение успешно отправлено!",
  invalid:
    "Проверьте адрес Email, имя (до 100 символов) и сообщение (до 5000 символов).",
  error: "Не удалось отправить сообщение. Попробуйте ещё раз.",
};

type SubmissionStatus = "idle" | "submitting" | keyof typeof feedback;

export const ContactForm = () => {
  const inFlight = useRef(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;

    inFlight.current = true;
    setStatus("submitting");

    const form = event.currentTarget;
    try {
      const formData = new FormData(form);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      if (!response.ok) {
        setStatus(response.status === 400 ? "invalid" : "error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <form
      action={endpoint}
      method="post"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
    >
      <noscript>
        <p className="mb-5 text-sm text-slate-400">
          Для отправки через форму включите JavaScript или воспользуйтесь ссылкой Email.
        </p>
      </noscript>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-slate-400">Имя</span>

          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Ваше имя"
            className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm text-slate-400">Email</span>

          <input
            type="text"
            name="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            placeholder="example@email.com"
            className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
          />
        </label>
      </div>

      <label className="mt-5 flex flex-col gap-2">
        <span className="text-sm text-slate-400">Сообщение</span>

        <textarea
          name="message"
          rows={6}
          required
          placeholder="Расскажите о вашем проекте"
          className="resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
        />
      </label>

      <label className="sr-only" aria-hidden="true">
        Сайт
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Отправка..." : "Отправить сообщение"}
      </button>

      <div aria-live="polite" aria-atomic="true">
        {status === "submitting" && (
          <span className="sr-only">Отправка сообщения...</span>
        )}
        {status !== "idle" && status !== "submitting" && (
          <p
            className={
              status === "success"
                ? "mt-4 text-sm text-emerald-400"
                : "mt-4 text-sm text-red-400"
            }
          >
            {feedback[status]}
          </p>
        )}
      </div>
    </form>
  );
};
