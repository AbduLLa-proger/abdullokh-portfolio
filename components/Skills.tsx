import styles from "./Skills.module.css";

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
    <section id="skills" aria-labelledby="skills-title" className="portfolio-container">
      <h2 id="skills-title" className="sr-only">
        Навыки
      </h2>
      <ul className={styles.list} role="list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};
