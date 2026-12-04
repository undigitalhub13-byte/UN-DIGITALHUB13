import { ArrowUp, ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../assets/services.js';

export function Footer() {
  return (
    <>
      <section className="border-y border-lavender/15 bg-gradient-to-r from-deep-indigo via-electric-indigo/45 to-deep-indigo py-14 sm:py-16">
        <div className="mx-auto flex w-[min(1240px,calc(100%-2.5rem))] flex-wrap items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-9 bg-cyan/75" aria-hidden="true" />
              <span>Have an idea in mind?</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-none text-ice sm:text-5xl">
              Let&apos;s make it <em className="italic font-medium text-cyan">happen.</em>
            </h2>
          </div>

          <a
            href="#contact"
            className="cyan-btn-glow inline-flex items-center gap-2.5 rounded-full bg-cyan px-7 py-3.5 text-sm font-bold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
          >
            <span>Start your project</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="bg-midnight pt-16 pb-10 text-ice">
        <div className="mx-auto w-[min(1240px,calc(100%-2.5rem))]">
          <div className="grid gap-10 border-b border-lavender/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
            <div>
              <a
                href="#home"
                aria-label={`${BRAND_CONTACT.brandName} home`}
                className="inline-flex items-center gap-3.5"
              >
                <img
                  src="/assets/un-logo.png"
                  alt="UN Digital Hub logo"
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <span className="flex flex-col leading-tight">
                  <strong className="text-sm font-extrabold tracking-[0.15em] text-ice">
                    UN DIGITAL HUB
                  </strong>
                  <small className="mt-0.5 text-[10px] font-semibold tracking-[0.19em] text-lavender">
                    YOUR DIGITAL GROWTH PARTNER
                  </small>
                </span>
              </a>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-lavender">
                Thoughtful digital solutions for businesses, people and ideas.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan">
                Explore
              </h4>
              <ul className="grid gap-2.5 text-sm text-lavender">
                <li>
                  <a href="#about" className="transition-colors hover:text-cyan">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-cyan">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors hover:text-cyan">
                    Founder
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-cyan">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan">
                Connect
              </h4>
              <ul className="grid gap-2.5 text-sm text-lavender">
                <li>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-cyan"
                  >
                    <Mail size={14} aria-hidden="true" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-cyan"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>{BRAND_CONTACT.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-cyan"
                  >
                    <Instagram size={14} aria-hidden="true" />
                    <span>Instagram</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-cyan"
                  >
                    <Linkedin size={14} aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan">
                Based in India
              </h4>
              <p className="text-sm text-lavender">{BRAND_CONTACT.location}</p>
              <p className="mt-1.5 text-sm text-lavender">
                Made with care for ambitious ideas.
              </p>

              <div className="mt-4 rounded-xl border border-electric-indigo bg-deep-indigo/80 px-3.5 py-2.5 text-xs text-ice">
                <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-cyan">
                  Business Registration
                </span>
                <strong className="mt-0.5 block font-semibold">
                  Udyam: {BRAND_CONTACT.udyamRegistration}
                </strong>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-xs text-lavender">
            <span>© {new Date().getFullYear()} UN Digital Hub. All rights reserved.</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-bold text-cyan transition-colors hover:text-ice"
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
