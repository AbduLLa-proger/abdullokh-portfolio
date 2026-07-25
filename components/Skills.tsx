const skills = [
  "React",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "HTML5",
  "CSS3",
  "Git",
  "i18next",
];

export const Skills = () => {
  return (
    <section id="skills" className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl font-semibold text-white">
          <span className="mr-2 text-violet-500">•</span>
          Навыки
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-violet-500/40 hover:bg-violet-500/10"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
