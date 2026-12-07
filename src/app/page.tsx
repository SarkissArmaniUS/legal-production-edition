import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Audience } from "@/components/sections/Audience";
import { Steps } from "@/components/sections/Steps";
import { Cases } from "@/components/sections/Cases";
import { Trust } from "@/components/sections/Trust";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";
import { NavEffects } from "@/components/ui/NavEffects";
import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "UA" },
  areaServed: "UA",
  openingHours: "Mo-Fr 09:00-19:00",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Audience />
        <Steps />
        <Cases />
        <Trust />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <NavEffects />
    </>
  );
}
