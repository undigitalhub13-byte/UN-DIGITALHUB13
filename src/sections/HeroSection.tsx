import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-midnight pt-14 pb-12 text-ice sm:pt-20 sm:pb-16"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 18%, rgba(52,61,120,0.65) 0%, transparent 48%), radial-gradient(circle at 16% 84%, rgba(85,230,208,0.1) 0%, transparent 40%)',
      }}
    >
      <div className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
              <span>Digital Strategy · Design · Development</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(3.1rem,6.4vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.02em] text-ice">
              Good ideas
              <br />
              deserve a <em className="italic font-medium text-cyan">memorable</em>
              <br />
              digital presence.
            </h1>

            <p className="mt-7 max-w-[54ch] text-base leading-relaxed text-lavender sm:text-lg">
              We help businesses, founders and students turn ideas into thoughtful digital
              experiences, useful tools and polished presentations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="cyan-btn-glow inline-flex items-center gap-2.5 rounded-full bg-cyan px-7 py-3.5 text-sm font-bold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
              >
                <span>Explore our services</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-electric-indigo bg-deep-indigo/70 px-7 py-3.5 text-sm font-bold text-ice transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
              >
                <span>Start an enquiry</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-lavender/15 pt-8 sm:grid-cols-3">
              <div>
                <strong className="block font-display text-3xl font-semibold leading-none text-cyan sm:text-4xl">
                  06
                </strong>
                <span className="mt-1.5 block text-xs text-lavender sm:text-sm">
                  Dedicated service pillars
                </span>
              </div>
              <div>
                <strong className="block font-display text-3xl font-semibold leading-none text-cyan sm:text-4xl">
                  01:01
                </strong>
                <span className="mt-1.5 block text-xs text-lavender sm:text-sm">
                  Personal creative attention
                </span>
              </div>
              <div>
                <strong className="block font-display text-3xl font-semibold leading-none text-cyan sm:text-4xl">
                  100%
                </strong>
                <span className="mt-1.5 block text-xs text-lavender sm:text-sm">
                  Custom-scoped deliverables
                </span>
              </div>
            </div>
          </div>

          <div
            aria-label="Editorial visual composition for UN Digital Hub"
            className="cyan-glow-card relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[28px] border border-electric-indigo bg-gradient-to-br from-deep-indigo via-midnight to-deep-indigo p-8 sm:min-h-[470px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(169,178,216,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(169,178,216,0.12) 1px, transparent 1px)',
                backgroundSize: '46px 46px',
                maskImage: 'radial-gradient(circle at center, black 45%, transparent 88%)',
              }}
            />

            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-cyan/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-electric-indigo"
            />

            <div className="absolute top-6 left-6 z-10 rounded-2xl border border-electric-indigo bg-deep-indigo/90 px-4 py-3 backdrop-blur-md">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-cyan">
                01 / Think
              </span>
              <strong className="text-xs font-semibold text-ice sm:text-sm">
                Strategy first
              </strong>
            </div>

            <div className="absolute top-6 right-6 rounded-full border border-cyan/30 bg-deep-indigo/70 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-lavender">
              Ideas Into Impact
            </div>

            <div className="relative z-10 flex h-48 w-48 flex-col items-center justify-center rounded-full border border-cyan/45 bg-gradient-to-br from-electric-indigo/85 to-midnight p-6 text-center shadow-[0_24px_54px_rgba(16,19,41,0.75)]">
              <img
                src="/assets/un-logo.png"
                alt="UN Digital Hub monogram"
                className="h-16 w-16 object-contain"
              />
              <p className="mt-2 font-display text-sm italic leading-snug text-cyan">
                Digital experiences, made with intent.
              </p>
            </div>

            <div className="absolute bottom-6 left-6 text-xs tracking-[0.14em] text-lavender/80">
              UDH / 2026
            </div>

            <div className="absolute right-6 bottom-6 z-10 rounded-2xl border border-electric-indigo bg-deep-indigo/90 px-4 py-3 backdrop-blur-md">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-cyan">
                02 / Make
              </span>
              <strong className="text-xs font-semibold text-ice sm:text-sm">
                Built with purpose
              </strong>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 flex items-center gap-5 text-[11px] font-bold uppercase tracking-[0.18em] text-lavender"
        >
          <span>Scroll to explore</span>
          <span className="h-px flex-1 bg-gradient-to-r from-cyan/70 to-electric-indigo/30" />
          <span>01 — 06 / Services</span>
        </div>
      </div>
    </section>
  );
}
