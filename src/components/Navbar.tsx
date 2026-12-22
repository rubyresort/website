import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Coffee', href: '#coffee' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-md border-b border-line'
          : 'bg-canvas border-b border-line/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-brand text-2xl sm:text-[26px] font-normal tracking-wide text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby rounded-sm"
        >
          {RESORT_INFO.name}
        </a>

        {/* Zone 2: Clean text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-ink transition-colors duration-150 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-ruby after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RESORT_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-ink hover:bg-surface-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ruby"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-surface px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="flex items-center h-11 px-2 text-base font-medium text-ink hover:text-ruby transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-line">
            <a
              href={RESORT_INFO.phoneHref}
              onClick={handleNavClick}
              className="w-full h-11 rounded-md bg-ruby text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-ruby-hover transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {RESORT_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
