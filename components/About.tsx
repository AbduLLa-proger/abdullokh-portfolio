import Image from "next/image";
import { Experience } from "./Experience";
import { PortraitScene } from "./PortraitScene";
import styles from "./About.module.css";

const portraitSizes =
  "(min-width: 50.0625rem) calc((min(49.95vw, 46.44rem) + clamp(1.25rem, 3.75vw, 4rem)) * 1.05), calc(min(100vw - clamp(2.5rem, 7.5vw, 8rem), 26.25rem) * 1.05)";

export const About = () => {
  return (
    <div className={`portfolio-container ${styles.layout}`}>
      <figure className={styles.art}>
        <PortraitScene>
          <Image
            src="/abdullokh.png"
            alt="Портрет Абдуллоха Бойбекова"
            width={1122}
            height={1402}
            sizes={portraitSizes}
            loading="lazy"
          />
        </PortraitScene>
      </figure>

      <div className={styles.text}>
        <section id="about" aria-labelledby="about-title" className={styles.about}>
          <h2 id="about-title" className={styles.heading}>
            Обо мне<span aria-hidden="true">.</span>
          </h2>

          <p className={styles.bio}>
            Я фронтенд-разработчик из Ташкента, Узбекистан. На React, Next.js и
            TypeScript создаю веб-интерфейсы и инструменты для локализации.
          </p>
          <p className={styles.facts}>
            <span>4+ года опыта</span>{" "}
            <span>Русский, английский B2</span>
          </p>
        </section>

        <Experience />
      </div>
    </div>
  );
};
