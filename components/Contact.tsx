"use client";

import { FormEvent, useState } from "react";

const contacts = [
  {
    label: "Email",
    value: "1810211ab@gmail.com",
    href: "mailto:1810211ab@gmail.com",
  },
  {
    label: "Telegram",
    value: "@C21tury",
    href: "https://t.me/C21tury",
  },
  {
    label: "LinkedIn",
    value: "Abdullokh Boybekov",
    href: "https://www.linkedin.com/in/abdullokh-boybekov-22bb0a200/",
  },
  {
    label: "GitHub",
    value: "github.com/AbduLLa-proger",
    href: "https://github.com/AbduLLa-proger",
  },
];

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="border-b border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            <span className="mr-2 text-violet-500">•</span>
            Контакты
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
            Есть интересный проект, предложение о работе или вопрос? Напишите
            мне удобным способом.
          </p>

          <div className="mt-8 space-y-5">
            {contacts.map((contact) => (
              <div key={contact.label}>
                <p className="text-sm text-slate-500">{contact.label}</p>

                <a
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-white transition hover:text-violet-400"
                >
                  {contact.value}
                </a>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm text-slate-400">Имя</span>

              <input
                type="text"
                name="name"
                required
                placeholder="Ваше имя"
                className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm text-slate-400">Email</span>

              <input
                type="email"
                name="email"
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Отправка..." : "Отправить сообщение"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-sm text-emerald-400">
              Сообщение успешно отправлено!
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-400">
              Не удалось отправить сообщение. Попробуйте ещё раз.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
