import Link from "next/link";
import { footer, site } from "@/lib/content";
import { requireEnv } from "@/lib/env";
import styles from "./Footer.module.css";

export function Footer() {
  const buildNoteUrl = `${requireEnv("REPOSITORY_URL")}/blob/main/NOTES.md`;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <address className={styles.contact}>
          <span>{footer.location}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phone.href}>{site.phone.display}</a>
        </address>
        <ul className={styles.links}>
          <li>
            <Link href={footer.creditsLink.href}>{footer.creditsLink.label}</Link>
          </li>
          <li>
            <a href={buildNoteUrl}>{footer.buildNoteLabel}</a>
          </li>
        </ul>
        <p className={styles.notice}>{site.fictionNotice}</p>
      </div>
    </footer>
  );
}
