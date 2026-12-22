import { Clock, Coffee, Mail, MapPin, Phone } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';

export default function Footer() {
  const { facebook, tiktok, instagram } = RESORT_INFO.socials;

  return (
    <footer id="contact" className="bg-ink text-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <h2 className="font-brand text-3xl sm:text-4xl font-normal tracking-wide text-white">
              {RESORT_INFO.name}
            </h2>
            <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-sm">
              Freshly prepared Nepali food at the best price, served with warmth along the Prithvi Highway in Benighat Rorang. Opening soon.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={RESORT_INFO.phoneHref}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Landline: {RESORT_INFO.phone}</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={facebook.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ruby Resort on Facebook"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-white/20 text-xs font-medium text-white/85 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.6v3h2.7v8h3.2Z" />
                </svg>
                <span>{facebook.label}</span>
              </a>

              <a
                href={tiktok.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ruby Resort on TikTok"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-white/20 text-xs font-medium text-white/85 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z" />
                </svg>
                <span>{tiktok.label}</span>
              </a>

              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ruby Resort on Instagram"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-white/20 text-xs font-medium text-white/85 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{instagram.label}</span>
              </a>
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white">Visit & Contact</h3>
            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white/50 mt-0.5 shrink-0" />
                <div>
                  <p className="text-white">{RESORT_INFO.location}</p>
                  <p className="text-xs text-white/60 mt-0.5">{RESORT_INFO.highwayNote}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-white/50 shrink-0" />
                <span>Service Hours: {RESORT_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Coffee className="w-4 h-4 text-white/50 shrink-0" />
                <span>Coffee Service: {RESORT_INFO.coffeeHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white/50 shrink-0" />
                <a
                  href={`mailto:${RESORT_INFO.email}`}
                  className="hover:text-white underline underline-offset-2 transition-colors"
                >
                  {RESORT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Food Menu & Prices
                </a>
              </li>
              <li>
                <a href="#coffee" className="hover:text-white transition-colors">
                  24-Hour Coffee Bar
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Ruby Resort
                </a>
              </li>
              <li>
                <a
                  href={RESORT_INFO.googleMapsReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Review on Google
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Back to Top
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
