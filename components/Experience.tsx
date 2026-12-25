import styles from "./Experience.module.css";

const experience = [
  {
    role: "Frontend Developer",
    company: "Личные проекты",
    period: "2023 — настоящее время",
    description:
      "Разрабатываю собственные веб-приложения, npm-пакеты и инструменты для локализации, обучения и автоматизации.",
  },
  {
    role: "Frontend Developer",
    company: "B&M Inception",
    period: "Сентябрь 2021 — Февраль 2023",
    description:
      "Разрабатывал интерфейсы для проекта Plexys, работал с React, TypeScript, Tailwind CSS, Ant Design и взаимодействовал с дизайнерами и QA.",
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className={styles.experience}
    >
      <h2 id="experience-title" className={styles.heading}>
        Опыт
      </h2>

      {experience.map(({ company, role, period, description }) => (
        <details className={styles.entry} key={company}>
          <summary className={styles.summary}>
            <span className={styles.position}>
              <span className={styles.company}>
                {company}
                <span aria-hidden="true" className={styles.chevron} />
              </span>
              <span className={styles.role}>{role}</span>
            </span>
            <span className={styles.period}>{period}</span>
          </summary>
          <p className={styles.description}>{description}</p>
        </details>
      ))}
    </section>
  );
};
