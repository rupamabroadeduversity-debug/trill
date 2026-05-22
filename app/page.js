import Script from "next/script";
import { siteContent } from "@/data/site-content";
import AboutCafe from "@/components/about-cafe";
import AmbienceShowcase from "@/components/ambience-showcase";
import ContactSection from "@/components/contact-section";
import FaqSection from "@/components/faq-section";
import GallerySection from "@/components/gallery-section";
import HeroSection from "@/components/hero-section";
import LocationSection from "@/components/location-section";
import MenuHighlights from "@/components/menu-highlights";
import MobileDock from "@/components/mobile-dock";
import MusicEvents from "@/components/music-events";
import Navbar from "@/components/navbar";
import PageEffects from "@/components/page-effects";
import ReservationSection from "@/components/reservation-section";
import ReviewsSection from "@/components/reviews-section";
import SiteFooter from "@/components/site-footer";
import SmoothScroll from "@/components/smooth-scroll";
import TopRibbon from "@/components/top-ribbon";

const schema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Trill - Live Upto A Cuppa",
  description:
    "Music-led cafe concept in Baguiati / New Town with coffee, comfort food, and a youth-focused lounge atmosphere.",
  telephone: "+91-8401774691",
  priceRange: "INR 600 for two",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Swapnil Apartment, Rajarhat Main Road, Taltala",
    addressLocality: "Baguiati",
    addressRegion: "West Bengal",
    postalCode: "700059",
    addressCountry: "IN",
  },
  areaServed: ["Baguiati", "New Town", "Rajarhat", "Kolkata"],
  servesCuisine: ["Coffee", "Continental", "North Indian", "Chinese"],
  openingHours: "Mo-Su 12:00-23:00",
  image: [
    "https://trill-live-upto-a-cuppa.vercel.app/trill-signage-crop.jpg",
    "https://trill-live-upto-a-cuppa.vercel.app/og-trill.svg",
  ],
  url: "https://trill-live-upto-a-cuppa.vercel.app",
};

export default function Home() {
  return (
    <>
      <Script
        id="trill-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <SmoothScroll />
      <PageEffects />
      <TopRibbon />
      <Navbar items={siteContent.navItems} />

      <main className="relative overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <HeroSection />
        <MenuHighlights items={siteContent.menuHighlights} />
        <MusicEvents events={siteContent.events} />
        <AmbienceShowcase ambienceCards={siteContent.ambienceCards} />
        <AboutCafe stats={siteContent.stats} />
        <GallerySection items={siteContent.gallery} />
        <ReviewsSection reviews={siteContent.reviews} />
        <ReservationSection />
        <FaqSection faqs={siteContent.faqs} />
        <LocationSection />
        <ContactSection />
      </main>

      <SiteFooter items={siteContent.navItems} />
      <MobileDock />
    </>
  );
}
