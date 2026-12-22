import { useEffect } from 'react';
import { MapPin, Phone, X } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';

interface OpeningSoonModalProps {
  open: boolean;
  onClose: () => void;
}

export default function OpeningSoonModal({ open, onClose }: OpeningSoonModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-soon-title"
    >
      <div
        className="fixed inset-0 bg-ink/60 backdrop-blur-[3px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg rounded-xl bg-surface border border-line shadow-2xl overflow-hidden">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close announcement"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ruby"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-7 sm:p-9 text-center">
          <p className="text-xs sm:text-sm font-medium text-ruby tracking-wide mb-3">
            <span className="font-brand text-base font-normal">{RESORT_INFO.name}</span> · {RESORT_INFO.location}
          </p>

          <h2
            id="opening-soon-title"
            className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink leading-tight"
          >
            Opening Soon
          </h2>

          <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-md mx-auto">
            We are getting ready to welcome you in Benighat Rorang with fresh Nepali food, the best prices on the highway, and warm service. Browse our menu preview below.
          </p>

          <div className="mt-6 py-4 px-4 rounded-lg bg-canvas border border-line flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-ruby shrink-0" />
              <span>Benighat Rorang</span>
            </span>
            <span className="hidden sm:inline text-line-strong" aria-hidden="true">|</span>
            <a
              href={RESORT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-ruby transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-ruby shrink-0" />
              <span>{RESORT_INFO.phone}</span>
            </a>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
            >
              Preview Our Menu
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto h-11 px-6 rounded-md border border-line-strong bg-surface text-ink text-sm font-medium hover:bg-surface-muted transition-colors cursor-pointer whitespace-nowrap"
            >
              Enter Website
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-ink-subtle">
            <span>Follow updates:</span>
            <a
              href={RESORT_INFO.socials.facebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink hover:text-ruby transition-colors"
            >
              Facebook
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={RESORT_INFO.socials.tiktok.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink hover:text-ruby transition-colors"
            >
              TikTok
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={RESORT_INFO.socials.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink hover:text-ruby transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
