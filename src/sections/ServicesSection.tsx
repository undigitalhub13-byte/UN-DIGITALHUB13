import { ArrowRight, Check } from 'lucide-react';
import type { ServiceDefinition } from '../assets/services.js';
import { RevealSection } from '../components/RevealSection.js';
import { ServiceCard } from '../components/ServiceCard.js';

interface ServicesSectionProps {
  services: ServiceDefinition[];
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

export function ServicesSection({
  services,
  selectedServiceIds,
  onToggleService,
}: ServicesSectionProps) {
  const selectedSet = new Set(selectedServiceIds);
  const selectedServices = services.filter((service) => selectedSet.has(service.id));

  return (
    <section
      id="services"
      className="border-t border-lavender/15 bg-midnight py-20 text-ice sm:py-28"
      style={{
        backgroundImage:
          'radial-gradient(circle at 85% 12%, rgba(52,61,120,0.45) 0%, transparent 45%)',
      }}
    >
      <RevealSection className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
              <span>What We Do</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,4.8vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ice">
              Digital services,
              <br />
              <em className="italic font-medium text-cyan">designed around you.</em>
            </h2>
          </div>

          <p className="m-0 text-base leading-relaxed text-lavender">
            Explore our six core service pillars below. Select one or multiple services to
            include them directly in your project enquiry.
          </p>
        </div>

        {selectedServices.length > 0 && (
          <div
            role="status"
            aria-live="polite"
            className="cyan-glow-card mt-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan/35 bg-deep-indigo px-5 py-4 text-ice"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <strong className="text-sm text-cyan">
                {selectedServices.length}{' '}
                {selectedServices.length === 1 ? 'service selected' : 'services selected'}:
              </strong>
              <div className="flex flex-wrap gap-2">
                {selectedServices.map((service) => (
                  <span
                    key={service.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-electric-indigo/60 px-3 py-1 text-xs font-semibold text-ice"
                  >
                    <Check size={12} className="text-cyan" aria-hidden="true" />
                    {service.title}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="cyan-btn-glow inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-xs font-bold text-midnight transition-colors hover:bg-ice sm:text-sm"
            >
              <span>Continue to enquiry</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isSelected={selectedSet.has(service.id)}
              onToggle={onToggleService}
            />
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
