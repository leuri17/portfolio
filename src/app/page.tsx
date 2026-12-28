import AboutSection from '@/sections/aboutSection/AboutSection';
import CallToActionSection from '@/sections/callToActionSection/CallToActionSection';
import HeroSection from '@/sections/heroSection/HeroSection';
import ProjectSection from '@/sections/projectSection/ProjectSection';
import ServicesSection from '@/sections/servicesSection/ServicesSection';
import TechStackSection from '@/sections/techStackSection/TechStackSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectSection />
      <ServicesSection />
      <AboutSection />
      <TechStackSection />
      <CallToActionSection />
    </>
  );
}
