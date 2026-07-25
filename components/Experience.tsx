const experience = [
  {
    role: "Frontend Developer",
    company: "B&M Inception",
    period: "Сентябрь 2021 — Февраль 2023",
    description:
      "Разрабатывал интерфейсы для проекта Plexys, работал с React, TypeScript, Tailwind CSS, Ant Design и взаимодействовал с дизайнерами и QA.",
  },
  {
    role: "Frontend Developer",
    company: "Pet Projects",
    period: "2023 — настоящее время",
    description:
      "Разрабатываю собственные веб-приложения, npm-пакеты и инструменты для локализации, обучения и автоматизации.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-semibold text-white">
          <span className="mr-2 text-violet-500">•</span>
          Опыт
        </h2>

        <div className="mt-8 space-y-6">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.role}
                  </h3>

                  <p className="mt-1 text-violet-400">{item.company}</p>
                </div>

                <span className="text-sm text-slate-500">{item.period}</span>
              </div>

              <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
