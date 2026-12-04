import { Check, Plus } from 'lucide-react';
import type { ServiceDefinition } from '../assets/services.js';

interface ServiceCardProps {
  service: ServiceDefinition;
  isSelected: boolean;
  onToggle: (serviceId: string) => void;
}

export function ServiceCard({ service, isSelected, onToggle }: ServiceCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-[26px] border p-7 transition-all duration-300 sm:p-8 ${
        isSelected
          ? 'cyan-glow-card border-cyan bg-gradient-to-br from-electric-indigo to-deep-indigo text-ice'
          : 'border-electric-indigo/80 bg-electric-indigo/30 text-ice shadow-[0_14px_34px_rgba(16,19,41,0.4)] hover:-translate-y-1.5 hover:border-cyan/60 hover:bg-electric-indigo/50'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-4xl font-semibold leading-none text-cyan">
            {service.number}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${
              isSelected
                ? 'border border-cyan/40 bg-midnight/60 text-cyan'
                : 'border border-lavender/20 bg-midnight/50 text-lavender'
            }`}
          >
            {service.idealFor}
          </span>
        </div>

        <h3 className="mt-5 font-display text-3xl font-semibold leading-[1.08] text-ice">
          {service.title}
        </h3>

        <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.11em] text-cyan">
          {service.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-lavender">
          {service.description}
        </p>

        <ul className="mt-5 grid gap-2 border-t border-lavender/15 pt-4">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm font-medium text-ice/95"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7">
        <button
          type="button"
          aria-pressed={isSelected}
          onClick={() => onToggle(service.id)}
          className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300 ${
            isSelected
              ? 'cyan-btn-glow border-cyan bg-cyan text-midnight hover:bg-ice'
              : 'border-cyan/45 bg-midnight/50 text-cyan hover:border-cyan hover:bg-cyan hover:text-midnight'
          }`}
        >
          {isSelected ? (
            <>
              <Check size={16} aria-hidden="true" />
              <span>Selected for enquiry</span>
            </>
          ) : (
            <>
              <Plus size={16} aria-hidden="true" />
              <span>Select for enquiry</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
