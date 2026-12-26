import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { credits, images, site } from "@/lib/content";
import styles from "./credits.module.css";

export const metadata: Metadata = {
  title: `${credits.heading} | ${site.name}`,
  description: credits.intro,
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <Header />
      <main id="content" tabIndex={-1} className={`container ${styles.page}`}>
        <h1>{credits.heading}</h1>
        <p>{credits.intro}</p>
        <div
          className={styles.tableScroller}
          role="region"
          aria-label={credits.heading}
          tabIndex={0}
        >
          <table className={styles.table}>
            <thead>
              <tr>
                {credits.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.values(images).map((image) => (
                <tr key={image.src}>
                  <th scope="row">{image.src.replace("/images/", "")}</th>
                  <td>{image.credit.shows}</td>
                  <td>{image.credit.creator}</td>
                  <td>{image.credit.source}</td>
                  <td>{image.credit.licence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href="/">{credits.backLink}</Link>
      </main>
      <Footer />
    </>
  );
}
