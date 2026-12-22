import { useState } from 'react';
import { Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import MenuSection from './components/MenuSection';
import CoffeeHighlight from './components/CoffeeHighlight';
import ResortHighlights from './components/ResortHighlights';
import Footer from './components/Footer';
import OpeningSoonModal from './components/OpeningSoonModal';
import { MenuCategory, RESORT_INFO } from './data/resortData';

export default function App() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [openingSoonOpen, setOpeningSoonOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Best');

  const handleExploreCoffeeMenu = () => {
    setActiveCategory('Coffee Bar');
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-ruby mb-3">
                Opening Soon · Benighat Rorang
              </p>
              <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-ink">
                Best-price food and warm service by the valley
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                Ruby Resort is opening soon along the Prithvi Highway with freshly cooked Nepali Thali, steaming momos, sizzling sekuwa, and 24-hour coffee service.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-md bg-ruby text-white text-sm font-medium hover:bg-ruby-hover active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby"
                >
                  Explore Food Menu
                </a>
                <a
                  href="#coffee"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-md border border-line-strong bg-surface text-ink text-sm font-medium hover:border-ink hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby"
                >
                  24-Hr Coffee Bar
                </a>
              </div>
            </div>

            {/* Right Photographic Frame */}
            <div className="lg:col-span-7 min-h-[280px] sm:min-h-[380px] lg:min-h-[440px]">
              <div className="w-full h-full rounded-xl overflow-hidden bg-surface-muted border border-line relative">
                {!heroImgFailed ? (
                  <img
                    src={RESORT_INFO.heroImage}
                    alt={RESORT_INFO.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-pine via-[#284d3f] to-ink flex flex-col justify-end p-8 text-white">
                    <span className="font-brand text-3xl font-normal tracking-wide">Ruby Resort</span>
                    <span className="text-sm text-white/75 mt-1">
                      Benighat Rorang · Opening Soon
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Grounding Info Strip */}
          <div className="mt-10 sm:mt-12 pt-6 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
            <div>
              <span className="block text-xs text-ink-subtle mb-1">Location</span>
              <span className="text-sm font-medium text-ink">Benighat Rorang, Dhading</span>
            </div>
            <div>
              <span className="block text-xs text-ink-subtle mb-1">Coffee Service</span>
              <a
                href="#coffee"
                className="text-sm font-medium text-pine hover:text-ruby hover:underline"
              >
                24 Hours Daily
              </a>
            </div>
            <div>
              <span className="block text-xs text-ink-subtle mb-1">Status</span>
              <button
                type="button"
                onClick={() => setOpeningSoonOpen(true)}
                className="text-sm font-medium text-ruby hover:underline cursor-pointer"
              >
                Opening Soon
              </button>
            </div>
            <div>
              <span className="block text-xs text-ink-subtle mb-1">Call Directly</span>
              <a
                href={RESORT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-ruby hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-ruby" />
                <span>{RESORT_INFO.phone}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Food & Coffee Menu */}
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Stylish 24-Hour Coffee Bar Highlight */}
        <CoffeeHighlight onExploreCoffeeMenu={handleExploreCoffeeMenu} />

        {/* Service Pillars & Guest Notes */}
        <ResortHighlights />
      </main>

      <Footer />

      {/* Opening Soon Arrival Popup */}
      <OpeningSoonModal
        open={openingSoonOpen}
        onClose={() => setOpeningSoonOpen(false)}
      />
    </div>
  );
}
