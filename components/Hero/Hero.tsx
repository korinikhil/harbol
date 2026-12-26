import Image from "next/image";
import { hero, images } from "@/lib/content";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.text}>
        <h1 id="hero-heading">{hero.headline}</h1>
        <p className={styles.supportingLine}>{hero.supportingLine}</p>
        <div className={styles.actions}>
          <a className="button" href={hero.primaryAction.href}>
            {hero.primaryAction.label}
          </a>
          <a className={styles.secondaryAction} href={hero.secondaryAction.href}>
            {hero.secondaryAction.label}
          </a>
        </div>
      </div>
      <div className={styles.media}>
        {/* next/image replaced `priority` with `preload` in Next.js 16. This is the
            largest element on first load, so it is the only image that gets it. */}
        <Image
          className={styles.image}
          src={images.hero.src}
          alt={images.hero.alt}
          width={images.hero.width}
          height={images.hero.height}
          sizes="(min-width: 64rem) 60vw, 100vw"
          preload
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
