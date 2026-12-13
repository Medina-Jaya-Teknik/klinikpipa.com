import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import ServiceSection from "@/components/ServiceSection";
import CostEstimatorSection from "@/components/CostEstimatorSection";
import AreaSection from "@/components/AreaSection";
import FAQSection from "@/components/FAQSection";
import { defaultFaqs } from "@/lib/faq-data";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import MapSection from "@/components/MapSection";
import CTASection from "@/components/CTASection";
import { generateFAQSchema, generateServiceSchema, generateWebSiteSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    title: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
    description: siteConfig.description,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${siteConfig.domain}/logo%20landscape.png`,
        width: 1200,
        height: 630,
        alt: "Klinik Pipa - Jasa Saluran Mampet Bandung, Deteksi Pipa Bocor & Detox Pipa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Saluran Mampet Bandung & Pipa Bocor | Klinik Pipa",
    description: siteConfig.description,
    images: [`${siteConfig.domain}/logo%20landscape.png`],
  },
};

export default function Home() {
  const webSiteSchema = generateWebSiteSchema();
  const faqSchema = generateFAQSchema(defaultFaqs);
  const homeServiceSchema = generateServiceSchema(
    "Jasa Saluran Mampet Bandung, Deteksi Pipa Bocor & Cuci Detox Pipa",
    siteConfig.description,
    siteConfig.domain
  );

  return (
    <>
      {/* Homepage WebSite (Google Site Name), FAQ & Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webSiteSchema, faqSchema, homeServiceSchema]),
        }}
      />
      <Hero />
      <TrustSection />
      <ServiceSection />
      <CostEstimatorSection />
      <AreaSection />
      <CTASection />
      <FAQSection />
      <BlogPreviewSection />
      <MapSection />
    </>
  );
}
