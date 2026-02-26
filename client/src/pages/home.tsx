import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EmploymentSection } from "@/components/sections/employment-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ContactSection />
      <EmploymentSection />
      <AboutSection />
      <Footer />
    </div>
  );
}
