import { useState } from 'react';
import { ArrowRight, Coffee } from 'lucide-react';
import { MENU_ITEMS, RESORT_INFO, formatNPR } from '../data/resortData';

interface CoffeeHighlightProps {
  onExploreCoffeeMenu: () => void;
}

const FEATURED_COFFEE_IDS = [
  'cappuccino',
  'himalayan-milk-coffee',
  'iced-latte',
  'hot-americano',
  'caffe-mocha',
  'caramel-macchiato',
];

export default function CoffeeHighlight({ onExploreCoffeeMenu }: CoffeeHighlightProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const featuredCoffees = FEATURED_COFFEE_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const totalCoffeeCount = MENU_ITEMS.filter((item) => item.category === 'Coffee Bar').length;

  return (
    <section
      id="coffee"
      className="py-20 sm:py-24 bg-pine text-white border-t border-pine scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Coffee Bar Photo */}
          <div className="lg:col-span-6 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
            <div className="w-full h-full rounded-xl overflow-hidden bg-ink border border-white/15 relative">
              {!imgFailed ? (
                <img
                  src={RESORT_INFO.coffeeImage}
                  alt={RESORT_INFO.coffeeImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2d4a3e] via-pine to-ink flex flex-col items-center justify-center p-8 text-center">
                  <Coffee className="w-10 h-10 text-white/60 mb-3" strokeWidth={1.5} />
                  <span className="font-display text-2xl font-semibold text-white">
                    24-Hour Coffee Bar
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end p-6">
                <p className="text-xs sm:text-sm text-white/90 tracking-wide">
                  Open 24 Hours Daily · Freshly Roasted Nepali Beans
                </p>
              </div>
            </div>
          </div>

          {/* Right Highlight Content & Curated Coffee Price List */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#f2c4cb] mb-2">
                24-Hour Coffee Service
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Nepal’s favorite coffees, brewed day & night
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                Whether you pass Benighat Rorang at dawn or midnight, our espresso bar pours smooth cappuccinos, iced lattes, classic Himalayan milk coffee, and rich hot chocolate at honest prices.
              </p>

              {/* Hairline Price Preview List */}
              <div className="mt-8 border-t border-white/15 divide-y divide-white/15">
                {featuredCoffees.map((coffee) => (
                  <div
                    key={coffee.id}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-white leading-snug">
                        {coffee.name}
                      </h3>
                      <p className="text-xs text-white/60 mt-0.5 truncate">
                        {coffee.serving} · {coffee.prepTime}
                      </p>
                    </div>
                    <span className="font-display text-lg font-semibold text-white tabular-nums whitespace-nowrap shrink-0">
                      {formatNPR(coffee.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCoffeeMenu}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View All {totalCoffeeCount} Coffees</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-white/65 tabular-nums">
                Starting from {formatNPR(80)} · Hot & Iced
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
