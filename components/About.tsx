const details = [
  {
    label: "Локация",
    value: "Ташкент, Узбекистан",
  },
  {
    label: "Специализация",
    value: "Frontend Development",
  },
  {
    label: "Опыт",
    value: "4+ года",
  },
  {
    label: "Языки",
    value: "Русский, English B2",
  },
];

export const About = () => {
  return (
    <section id="about" className="border-b border-white/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            <span className="mr-2 text-violet-500">•</span>
            Обо мне
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Я frontend-разработчик с опытом создания адаптивных и удобных
            веб-интерфейсов. Работаю с React, TypeScript, Next.js и современными
            инструментами frontend-разработки.
          </p>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Помимо коммерческой разработки, создаю собственные проекты,
            npm-пакеты и приложения для локализации, обучения и автоматизации.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 font-medium text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
