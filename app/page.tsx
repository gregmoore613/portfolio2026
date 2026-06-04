import { AboutSection } from "@/components/sections/AboutSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { WorkScrollSection } from "@/components/sections/WorkScrollSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <WorkScrollSection />
      <ProcessSection />
      <TestimonialSection />
      <ServicesSection />
      <FooterSection />
    </main>
  );
}
