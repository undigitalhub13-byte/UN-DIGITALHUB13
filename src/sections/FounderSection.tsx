import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { BRAND_CONTACT } from '../assets/services.js';
import { RevealSection } from '../components/RevealSection.js';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden border-t border-lavender/15 bg-deep-indigo py-20 text-ice sm:py-28"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 28%, rgba(52,61,120,0.6) 0%, transparent 52%), radial-gradient(circle at 82% 76%, rgba(85,230,208,0.08) 0%, transparent 45%)',
      }}
    >
      <RevealSection className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Official SUJ. Logo Showcase replacing the founder photograph */}
          <div className="relative">
            <div className="cyan-glow-card relative flex aspect-[4/4.2] flex-col items-center justify-between overflow-hidden rounded-[28px] border border-cyan/30 bg-gradient-to-br from-electric-indigo/60 via-midnight to-midnight p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at center, rgba(85,230,208,0.12) 0%, transparent 60%)',
                }}
              />

              <div className="relative z-10 flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-lavender">
                <span>Founder Identity</span>
                <span className="text-cyan">EST. INDIA</span>
              </div>

              <div className="relative z-10 flex flex-1 items-center justify-center py-8">
                <img
                  src="/assets/suj-logo-light.png"
                  alt="SUJ. official founder logo"
                  className="max-h-40 w-auto object-contain drop-shadow-[0_14px_30px_rgba(16,19,41,0.75)] sm:max-h-48"
                />
              </div>

              <div className="relative z-10 flex w-full items-center justify-between border-t border-lavender/15 pt-5 text-xs text-lavender">
                <div>
                  <strong className="block text-sm font-semibold text-ice">
                    M. Jaffer Sujaudeen
                  </strong>
                  <span>Founder · UN Digital Hub</span>
                </div>
                <span className="rounded-full border border-cyan/35 bg-deep-indigo/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan">
                  Cumbum, TN
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
              <span>The Person Behind The Work</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.6rem,4.8vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ice">
              Built on curiosity.
              <br />
              <em className="italic font-medium text-cyan">Driven by ideas.</em>
            </h2>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.8] text-lavender sm:text-[1.04rem]">
              UN Digital Hub is an independent digital initiative founded to help businesses,
              entrepreneurs and students translate ideas into clear, memorable digital
              experiences. Every collaboration receives hands-on creative direction,
              structured planning and attentive execution.
            </p>

            <div className="mt-8 rounded-2xl border border-electric-indigo bg-electric-indigo/35 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-lavender/15 pb-4">
                <h3 className="m-0 font-display text-3xl font-semibold text-ice">
                  M. Jaffer Sujaudeen
                </h3>
                <img
                  src="/assets/suj-logo-light.png"
                  alt="SUJ. monogram"
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <strong className="block text-sm font-bold text-cyan">
                    Founder &amp; CEO
                  </strong>
                  <span className="mt-1 block text-sm text-ice">UN Digital Hub</span>
                </div>
                <div>
                  <strong className="block text-sm font-bold text-cyan">
                    Chief Technology Officer
                  </strong>
                  <span className="mt-1 block text-sm text-ice">Suja Garments</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={BRAND_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-electric-indigo bg-midnight/60 px-5 py-2.5 text-sm font-semibold text-ice transition-colors hover:border-cyan hover:text-cyan"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-electric-indigo bg-midnight/60 px-5 py-2.5 text-sm font-semibold text-ice transition-colors hover:border-cyan hover:text-cyan"
              >
                <Instagram size={16} aria-hidden="true" />
                <span>Instagram</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
