import Image from "next/image";

const projects = [
  {
    title: "LocaleFlow",
    description:
      "Платформа для управления переводами и локализациями в больших проектах.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/localeflow.png",
    href: "#",
    type: "Web App",
  },
  {
    title: "react-i18next-scanner",
    description:
      "CLI-инструмент для поиска неиспользуемых и динамических переводов в проектах.",
    stack: ["TypeScript", "Node.js", "CLI"],
    image: "/projects/react-i18next-scanner.png",
    href: "#",
    type: "NPM Package",
  },
  {
    title: "Math Speed Game",
    description:
      "Игра на реакцию и математику для тренировки скорости мышления.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/math-speed-game.png",
    href: "#",
    type: "Web App",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-2xl font-semibold text-white">
            <span className="mr-2 text-violet-500">•</span>
            Портфолио
          </h2>

          <a
            href="#"
            className="hidden text-sm font-medium text-violet-400 transition hover:text-violet-300 sm:block"
          >
            Смотреть все проекты →
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-violet-500/40"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                <Image
                  width={500}
                  height={500}
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <span className="shrink-0 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-400">
                    {project.type}
                  </span>
                </div>

                <p className="mt-3 leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <span key={technology} className="text-sm text-slate-500">
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  className="mt-5 inline-flex text-sm font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Посмотреть проект ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
