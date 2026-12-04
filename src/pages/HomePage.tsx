import { useState } from 'react';
import { SERVICES } from '../assets/services.js';
import { Footer } from '../components/Footer.js';
import { Navbar } from '../components/Navbar.js';
import { AboutSection } from '../sections/AboutSection.js';
import { ContactSection } from '../sections/ContactSection.js';
import { FounderSection } from '../sections/FounderSection.js';
import { HeroSection } from '../sections/HeroSection.js';
import { ServicesSection } from '../sections/ServicesSection.js';

export function HomePage() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    SERVICES[0].id,
  ]);

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleResetServices = () => {
    setSelectedServiceIds([SERVICES[0].id]);
  };

  return (
    <div className="editorial-grain relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[200] focus:bg-peach focus:px-5 focus:py-3 focus:font-bold focus:text-burgundy"
      >
        Skip to content
      </a>

      <Navbar selectedCount={selectedServiceIds.length} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection
          services={SERVICES}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />
        <FounderSection />
        <ContactSection
          services={SERVICES}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onResetServices={handleResetServices}
        />
      </main>

      <Footer />
    </div>
  );
}
