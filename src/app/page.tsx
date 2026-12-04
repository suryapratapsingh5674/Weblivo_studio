import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyWeblivoSection } from "@/components/sections/WhyWeblivoSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <ServicesSection />
        <SelectedWorkSection />
        <WhyWeblivoSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
