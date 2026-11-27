import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingContactBar } from "@/components/FloatingContactBar";
import { COMPANY } from "@/data/guincho-sidbr";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: COMPANY.name,
  description: "Guincho e transporte de veículos em Joinville - SC.",
  telephone: "+55-47-99918-7946",
  hasMap: COMPANY.googleMapsUrl,
  geo: {
    "@type": "GeoCoordinates",
    latitude: -26.370983,
    longitude: -48.855174,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: COMPANY.service,
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: COMPANY.service },
      },
    ],
  },
  areaServed: COMPANY.region,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Portugal, 151 - Profipo",
    addressLocality: "Joinville",
    addressRegion: "SC",
    postalCode: "89233-140",
    addressCountry: "BR",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guincho SID BR | Transporte de Veículos em Joinville SC" },
      {
        name: "description",
        content:
          "Guincho e transporte de veículos em Joinville - SC. Entre em contato com o Guincho SID BR pelo telefone (47) 99918-7946.",
      },
      {
        property: "og:title",
        content: "Guincho SID BR | Transporte de Veículos em Joinville SC",
      },
      {
        property: "og:description",
        content: "Guincho e transporte de veículos em Joinville - SC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
      />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CtaBannerSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingContactBar />
    </div>
  );
}
