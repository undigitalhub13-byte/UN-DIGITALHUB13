import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_CONTACT } from '../assets/services.js';

interface NavbarProps {
  selectedCount: number;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ selectedCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="border-b border-lavender/15 bg-midnight px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender">
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_rgba(85,230,208,0.55)]"
            aria-hidden="true"
          />
          <span>Independent digital studio for ambitious ideas · India</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-lavender/15 bg-deep-indigo/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[78px] w-[min(1240px,calc(100%-2.5rem))] items-center justify-between gap-6">
          <a
            href="#home"
            onClick={closeMenu}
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

          <nav
            aria-label="Primary navigation"
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } fixed inset-x-0 top-[78px] flex-col items-start gap-5 border-b border-lavender/15 bg-deep-indigo px-6 py-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="relative py-1 text-sm font-semibold text-lavender transition-colors hover:text-ice after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="cyan-btn-glow inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-bold text-midnight transition-all duration-300 hover:-translate-y-0.5 hover:bg-ice"
            >
              <span>Start a project</span>
              {selectedCount > 0 ? (
                <span
                  aria-label={`${selectedCount} services selected`}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-midnight px-1.5 text-xs font-extrabold text-cyan"
                >
                  {selectedCount}
                </span>
              ) : (
                <ArrowUpRight size={15} aria-hidden="true" />
              )}
            </a>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-lavender/25 bg-electric-indigo/40 text-ice md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
    </>
  );
}
