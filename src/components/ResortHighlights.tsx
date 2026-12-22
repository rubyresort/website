import { ArrowUpRight, Star } from 'lucide-react';
import { GUEST_NOTES, RESORT_INFO, SERVICE_PILLARS } from '../data/resortData';

export default function ResortHighlights() {
  return (
    <section id="why-us" className="py-20 sm:py-24 bg-canvas border-t border-line scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Asymmetric Header & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-ruby mb-2">Our Promise</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Good food, fair prices, and genuine warmth
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              Ruby Resort began as a welcoming stop along the Prithvi Highway in Benighat Rorang—built on one simple standard: treat every traveler and local family like a guest at our own table.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {SERVICE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="pt-5 border-t border-line-strong">
                <span className="text-xs font-medium text-ruby tabular-nums block mb-2">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Adjacent Guest Notes */}
        <div className="mt-20 pt-14 border-t border-line">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl font-semibold text-ink">
              Notes from our guests
            </h3>
            <span className="text-sm text-ink-subtle">
              Families, locals & highway travelers
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_NOTES.map((note) => (
              <blockquote
                key={note.author}
                className="flex flex-col justify-between p-6 rounded-lg bg-surface border border-line"
              >
                <p className="text-sm text-ink leading-relaxed">“{note.quote}”</p>
                <footer className="mt-5 pt-4 border-t border-line">
                  <div className="text-sm font-semibold text-ink">{note.author}</div>
                  <div className="text-xs text-ink-subtle mt-0.5">{note.context}</div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Stylish Google Business Review & Rating Card */}
          <div className="mt-10 p-7 sm:p-9 rounded-xl bg-surface border border-line flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="flex items-center gap-0.5 text-[#d97706]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-ink-subtle">
                  Google Business Profile · Benighat Rorang
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                Share your rating on Google
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Your honest feedback helps highway travelers and families discover Ruby Resort for fresh food, 24-hour coffee, and warm service.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={RESORT_INFO.googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover active:scale-[0.99] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby"
              >
                <span>Rate & Review on Google</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
