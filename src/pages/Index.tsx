import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeTicker from "@/components/MarqueeTicker";
import ShopSection from "@/components/ShopSection";
import { TaglineBanner, AboutSection, ServicesSection, EventsSection } from "@/components/HomeSections";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <HeroSection />
      <MarqueeTicker />
      <ShopSection />
      <TaglineBanner />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      <Footer />
    </div>
  );
}