import { Keypad } from "./Keypad";
import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <section aria-labelledby="hero-title">
      <div className={`portfolio-container ${styles.hero}`}>
        <div className={styles.intro}>
          <p className={styles.role}>
            <span aria-hidden="true" />
            Frontend разработчик
          </p>

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.firstName}>Абдуллох</span>{" "}
            <span className={styles.lastName}>
              Бойбеков<span aria-hidden="true">.</span>
            </span>
          </h1>

          <p className={styles.lead}>
            Создаю современные, быстрые и удобные веб-приложения с фокусом на
            качество, производительность и пользовательский опыт.
          </p>

          <div className="mt-[clamp(1.35rem,2.7vw,2.125rem)] flex flex-wrap items-center gap-x-[clamp(0.75rem,1.9vw,2rem)] gap-y-3 text-[clamp(0.9rem,1.95vw,1.125rem)]">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-lavender px-[clamp(0.9rem,2.05vw,1.5rem)] py-2.5 font-extrabold text-background hover:bg-[#e3bbff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender"
            >
              Смотреть проекты <span aria-hidden="true" className="text-xl leading-none">↓</span>
            </a>
            <a
              href="#skills"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-sm hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender"
            >
              <span className={styles.stackIcon} aria-hidden="true"><span /></span>
              Мой стек
            </a>
          </div>
        </div>

        <Keypad />
      </div>
    </section>
  );
};
