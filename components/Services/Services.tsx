import { services } from "@/lib/content";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section
      id="services"
      className={`container ${styles.services}`}
      aria-labelledby="services-heading"
    >
      <h2 id="services-heading" className={styles.heading}>
        {services.heading}
      </h2>
      <ul className={styles.list}>
        {services.items.map((service) => (
          <li key={service.name} className={styles.item}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
