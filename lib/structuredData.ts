import { images, site } from "./content";
import { getSiteUrl } from "./env";

export function buildStructuredData() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        inLanguage: "en-US",
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#business`,
        name: site.name,
        description: site.description,
        url: siteUrl,
        image: `${siteUrl}${images.hero.src}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: site.areaServed,
      },
    ],
  };
}
