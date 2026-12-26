import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { enquiry, footer, site } from "@/lib/content";
import { listStartMonths } from "@/lib/enquirySchema";
import { EnquiryForm } from "./EnquiryForm";
import { FormStamp } from "./FormStamp";
import styles from "./EnquiryForm.module.css";

async function getStartMonths() {
  "use cache";
  cacheLife("hours");
  return listStartMonths(new Date());
}

export async function EnquirySection() {
  const monthOptions = await getStartMonths();

  return (
    <section
      id="enquire"
      className={`container ${styles.section}`}
      aria-labelledby="enquire-heading"
    >
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h2 id="enquire-heading">{enquiry.heading}</h2>
          <p>{enquiry.intro}</p>
        </div>
        <div className={styles.direct}>
          <h3>{enquiry.directContactHeading}</h3>
          <address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phone.href}>{site.phone.display}</a>
            <span>{footer.location}</span>
          </address>
        </div>
      </div>
      <EnquiryForm
        monthOptions={monthOptions}
        stampField={
          <Suspense fallback={null}>
            <FormStamp />
          </Suspense>
        }
      />
    </section>
  );
}
