import { story } from "@/lib/content";
import styles from "./Story.module.css";

export function Story() {
  return (
    <section
      id="our-story"
      className={`container ${styles.story}`}
      aria-labelledby="story-heading"
    >
      <h2 id="story-heading" className={styles.heading}>
        {story.heading}
      </h2>
      <div className={styles.text}>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
