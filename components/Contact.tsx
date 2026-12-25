import { ContactForm } from "./ContactForm";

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

        <ContactForm />
      </div>
    </section>
  );
};
