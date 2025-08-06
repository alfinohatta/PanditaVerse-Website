import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import CollectionsSection from '@/components/sections/CollectionsSection';
import PricingSection from '@/components/sections/PricingSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import PartnersSection from '@/components/sections/PartnersSection';
import EventsSection from '@/components/sections/EventsSection';
import FaqSection from '@/components/sections/FaqSection';
import CareersSection from '@/components/sections/CareersSection';
import ContactSection from '@/components/sections/ContactSection';
import ServicesTabs from '@/components/sections/ServicesTabs';
import ParallaxSection from '@/components/sections/ParallaxSection';
import InteractiveParticles from '@/components/3d/InteractiveParticles';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <div className="relative">
          <InteractiveParticles />
          <AboutSection />
        </div>
        <ParallaxSection>
          <ServicesTabs id="services" />
        </ParallaxSection>
        <ParallaxSection>
          <CollectionsSection id="collections" />
        </ParallaxSection>
        <ParallaxSection>
          <PricingSection id="pricing" />
        </ParallaxSection>
        <ParallaxSection>
          <TestimonialsSection id="testimonials" />
        </ParallaxSection>
        <ParallaxSection>
          <PartnersSection id="partners" />
        </ParallaxSection>
        <ParallaxSection>
          <EventsSection id="events" />
        </ParallaxSection>
        <ParallaxSection>
          <FaqSection id="faq" />
        </ParallaxSection>
        <ParallaxSection>
          <CareersSection id="careers" />
        </ParallaxSection>
        <ParallaxSection>
          <ContactSection id="contact" />
        </ParallaxSection>
      </main>
      <Footer />
    </div>
  );
}
