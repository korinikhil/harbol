import type { Metadata } from "next";
import { BeforeAfter } from "@/components/BeforeAfter/BeforeAfter";
import { EnquirySection } from "@/components/EnquiryForm/EnquirySection";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Services } from "@/components/Services/Services";
import { Story } from "@/components/Story/Story";
import { buildStructuredData } from "@/lib/structuredData";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const structuredData = JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c");

  return (
    <>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Services />
        <BeforeAfter />
        <Story />
        <EnquirySection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
    </>
  );
}
