import { Clock, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { RevealSection } from '../components/RevealSection.js';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Tell us your idea',
    description: 'Share your goals, selected services and vision for your project.',
  },
  {
    number: '02',
    title: 'Shape the scope',
    description: 'We review your requirements carefully and align on clear deliverables.',
  },
  {
    number: '03',
    title: 'We create together',
    description: 'We design and build your tailored solution, sharing progress for feedback.',
  },
  {
    number: '04',
    title: 'Review and deliver',
    description: 'Refine the final experience and receive polished, ready-to-launch assets.',
  },
];

const STUDIO_PILLARS = [
  { icon: ShieldCheck, label: 'Clear scope & intent' },
  { icon: Smartphone, label: 'Mobile-first thinking' },
  { icon: Layers, label: 'Practical deliverables' },
  { icon: Clock, label: 'Timelines agreed upfront' },
];

export function AboutSection() {
  return (
    <>
      <div className="border-y border-cyan/20 bg-electric-indigo/45 py-5 text-ice">
        <div className="mx-auto flex w-[min(1240px,calc(100%-2.5rem))] flex-wrap items-center justify-between gap-3">
          <strong className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">
            Small studio. Big attention to detail.
          </strong>
          <p className="m-0 text-sm text-ice sm:text-base">
            From your first online presence to your next big idea, let&apos;s make it clear,
            credible and memorable.
          </p>
        </div>
      </div>

      <section id="about" className="bg-deep-indigo py-20 text-ice sm:py-28">
        <RevealSection className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
          <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
                <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
                <span>About UN Digital Hub</span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-ice">
                Thoughtfully made.
                <br />
                <em className="italic font-medium text-cyan">Practical by design.</em>
              </h2>

              <p className="mt-6 text-base leading-[1.8] text-lavender sm:text-[1.06rem]">
                UN Digital Hub is an independent digital initiative focused on helping
                businesses, founders and students present their ideas clearly and build useful
                digital experiences. Our approach is practical, collaborative and detail-focused.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {STUDIO_PILLARS.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-2xl border border-electric-indigo bg-midnight/60 px-4 py-3 text-sm font-semibold text-ice"
                  >
                    <Icon size={17} className="shrink-0 text-cyan" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROCESS_STEPS.map((step, index) => (
                <article
                  key={step.number}
                  className={`rounded-2xl border border-electric-indigo bg-electric-indigo/35 p-7 shadow-[0_14px_34px_rgba(16,19,41,0.35)] transition-all duration-300 hover:border-cyan/60 hover:bg-electric-indigo/55 ${
                    index % 2 === 1 ? 'sm:translate-y-4' : ''
                  }`}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan/35 bg-midnight text-xs font-extrabold tracking-[0.08em] text-cyan">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-ice">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-lavender">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
