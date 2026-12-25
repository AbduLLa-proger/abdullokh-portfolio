import Image from "next/image";
import styles from "./Projects.module.css";

const coverSizes =
  "(min-width: 46rem) calc((min(92.5vw, 86rem) - clamp(1.5rem, 3.1vw, 3rem)) / 3), calc(100vw - clamp(2.5rem, 7.5vw, 8rem))";

const projects = [
  {
    id: "project-react-i18next-scanner",
    title: "react-i18next-scanner",
    description:
      "CLI-инструмент для поиска неиспользуемых и динамических переводов в проектах.",
    stack: ["TypeScript", "Node.js", "CLI"],
    image: "/projects/react-i18next-scanner.webp",
  },
  {
    id: "project-localeflow",
    title: "LocaleFlow",
    description:
      "Платформа для управления переводами и локализациями в больших проектах.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/localeflow.webp",
  },
  {
    id: "project-math-speed",
    title: "Math Speed",
    description:
      "Игра на реакцию и математику для тренировки скорости мышления.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/math-speed.webp",
  },
];

export const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`portfolio-container ${styles.gallery}`}
    >
      <h2 id="projects-title" className={styles.heading}>
        Избранные проекты{" "}
        <span className={styles.count}>
          ({String(projects.length).padStart(2, "0")})
        </span>
      </h2>

      <div className={styles.grid}>
        {projects.map(({ id, title, description, stack, image }) => (
          <article className={styles.project} id={id} key={id}>
            <details>
              <summary className={styles.cover}>
                <h3 className={styles.label}>
                  <Image
                    className={styles.image}
                    src={image}
                    width={1200}
                    height={800}
                    alt=""
                    loading="lazy"
                    sizes={coverSizes}
                  />
                  <span>{title}</span>
                  <span className={styles.indicator} aria-hidden="true" />
                </h3>
              </summary>

              <div className={styles.description}>
                <p>{description}</p>
                <p className={styles.stack}>{stack.join(" · ")}</p>
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
};
