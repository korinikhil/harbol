import Link from "next/link";
import { navigation, site } from "@/lib/content";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.wordmark} href="/">
          {site.name}
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.links}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className={styles.link} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
