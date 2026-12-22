import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, UtensilsCrossed, X } from 'lucide-react';
import {
  BEST_MENU_IDS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  formatNPR,
} from '../data/resortData';

type SortMode = 'featured' | 'price-asc' | 'price-desc';

function DishImage({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-surface-muted via-[#ebe6dc] to-[#e4dcd0] flex flex-col items-center justify-center p-6 text-center">
        <UtensilsCrossed className="w-7 h-7 text-ink-subtle mb-2" strokeWidth={1.5} />
        <span className="font-display text-base text-ink-muted">{item.name}</span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.imageAlt ?? item.name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
}

export default function MenuSection({
  activeCategory,
  onCategoryChange,
}: MenuSectionProps) {
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const signatureDishes = useMemo(
    () => MENU_ITEMS.filter((item) => item.signature && item.image),
    []
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (activeCategory === 'Best') {
        if (!query && !BEST_MENU_IDS.includes(item.id)) return false;
      } else if (item.category !== activeCategory) {
        return false;
      }
      if (vegOnly && item.dietary !== 'Veg') return false;
      if (
        query &&
        !item.name.toLowerCase().includes(query) &&
        !item.description.toLowerCase().includes(query) &&
        !item.category.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (activeCategory === 'Best' && !query) {
      return [...list].sort(
        (a, b) => BEST_MENU_IDS.indexOf(a.id) - BEST_MENU_IDS.indexOf(b.id)
      );
    }
    return [...list].sort((a, b) => {
      const aScore = (a.signature ? 2 : 0) + (a.valuePick ? 1 : 0);
      const bScore = (b.signature ? 2 : 0) + (b.valuePick ? 1 : 0);
      return bScore - aScore;
    });
  }, [activeCategory, vegOnly, searchQuery, sortMode]);

  const hasFilters =
    activeCategory !== 'Best' ||
    vegOnly ||
    searchQuery.trim() !== '' ||
    sortMode !== 'featured';

  const resetFilters = () => {
    onCategoryChange('Best');
    setVegOnly(false);
    setSearchQuery('');
    setSortMode('featured');
  };

  return (
    <section id="menu" className="py-20 sm:py-24 border-t border-line bg-canvas scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-ruby mb-2">Kitchen & Dining Menu</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
            Fresh Nepali food at the best price in Benighat Rorang
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Every dish is cooked to order with honest portions, fair local pricing, and zero service-charge surprises.
          </p>
        </div>

        {/* Signature Photographed Dishes Showcase (4-col desktop, 2-col tablet) */}
        <div className="mb-16">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h3 className="text-xl font-semibold text-ink">House Favorites</h3>
            <span className="text-sm text-ink-subtle hidden sm:inline">
              Fresh from our kitchen · 6:00 AM – 12:00 PM · Coffee Service 24 Hours
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {signatureDishes.map((item) => {
              const isExpanded = Boolean(expandedCards[item.id]);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-surface border border-line rounded-lg overflow-hidden transition-all duration-200 hover:border-line-strong hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                    <DishImage item={item} />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-subtle mb-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dietary}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.prepTime}</span>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-ink leading-snug">
                      {item.name}
                    </h4>
                    <p
                      className={`mt-2 text-sm text-ink-muted leading-relaxed ${
                        isExpanded ? '' : 'line-clamp-2'
                      }`}
                    >
                      {item.description}
                    </p>
                    {isExpanded && (
                      <div className="mt-3 pt-2.5 border-t border-line/70 space-y-1 text-xs text-ink-subtle">
                        {item.serving && <p>Serving: {item.serving}</p>}
                        {item.spice !== 'None' && <p>Spice level: {item.spice}</p>}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      aria-expanded={isExpanded}
                      className="mt-3 self-start inline-flex items-center gap-1 text-xs font-medium text-ruby hover:text-ruby-hover transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ruby rounded-sm"
                    >
                      <span>{isExpanded ? 'Show less' : 'More details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <div className="mt-4 pt-4 border-t border-line flex items-baseline justify-between gap-3">
                      <span className="font-display text-xl font-semibold text-ink tabular-nums">
                        {formatNPR(item.price)}
                      </span>
                      {item.valuePick && (
                        <span className="text-xs text-ruby font-medium">Best value</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Full Interactive Menu Controls */}
        <div className="pt-10 border-t border-line">
          <div className="space-y-4 mb-6">
            {/* Category Tabs — full width, wraps cleanly on desktop/tablet, smoothly scrollable on mobile */}
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="flex items-center gap-2 overflow-x-auto pb-2 thin-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`h-10 px-4 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-ruby ${
                      isActive
                        ? 'bg-ink text-white'
                        : 'bg-surface-muted text-ink-muted hover:text-ink hover:bg-[#e8e4dc]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search, Veg Toggle, Sort */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  aria-label="Search menu dishes"
                  className="w-full h-10 pl-9 pr-8 rounded-md border border-line bg-surface text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-ruby transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => setVegOnly((prev) => !prev)}
                className={`h-10 px-4 rounded-md border text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ruby ${
                  vegOnly
                    ? 'border-pine bg-pine text-white'
                    : 'border-line bg-surface text-ink-muted hover:text-ink hover:border-line-strong'
                }`}
              >
                Veg Only
              </button>

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort menu items"
                className="h-10 px-3 rounded-md border border-line bg-surface text-sm font-medium text-ink cursor-pointer focus:outline-none focus:border-ruby"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Count & Active Reset */}
          <div className="flex items-center justify-between gap-4 text-sm text-ink-subtle mb-6">
            <span className="tabular-nums">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {activeCategory === 'Best' && !searchQuery.trim()
                ? ' · Best picks (Coffee, Food, Snacks & Breakfast)'
                : activeCategory !== 'Best'
                  ? ` in ${activeCategory}`
                  : ''}
              {vegOnly ? ' · Vegetarian' : ''}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-ruby font-medium hover:underline cursor-pointer whitespace-nowrap"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Full Menu Grid — Clean Editorial Price List */}
          {filteredItems.length === 0 ? (
            <div className="bg-surface border border-line rounded-lg py-16 px-6 text-center">
              <UtensilsCrossed className="w-8 h-8 text-ink-subtle mx-auto mb-3" strokeWidth={1.5} />
              <h4 className="font-display text-xl font-semibold text-ink">
                No matching dishes found
              </h4>
              <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
                Try another keyword or clear your filters to browse our full best-price kitchen menu.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-10 px-5 rounded-md bg-ink text-white text-sm font-medium hover:bg-pine transition-colors cursor-pointer"
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 border-t border-line">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="py-6 border-b border-line flex items-start justify-between gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-subtle mb-1.5">
                      <span className={item.dietary === 'Veg' ? 'text-pine font-medium' : 'text-ink-subtle'}>
                        {item.dietary}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      {item.spice !== 'None' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.spice} spice</span>
                        </>
                      )}
                      {item.valuePick && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-ruby font-medium">Best Price Pick</span>
                        </>
                      )}
                    </div>

                    <h4 className="font-display text-lg font-semibold text-ink leading-snug">
                      {item.name}
                    </h4>

                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-2.5 text-xs text-ink-subtle">
                      {item.serving ? `${item.serving} · ` : ''}Ready in {item.prepTime}
                    </div>
                  </div>

                  <div className="shrink-0 pt-0.5 text-right">
                    <span className="font-display text-xl font-semibold text-ink tabular-nums whitespace-nowrap">
                      {formatNPR(item.price)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Note on Transparent Pricing */}
          <p className="mt-8 text-xs text-ink-subtle text-center">
            All prices are in Nepali Rupees (NPR) with complimentary refills on Dal Bhat rice, dal, and saag. For group bus or tour meal inquiries, call{' '}
            <a href="tel:010590322" className="text-ink font-medium hover:text-ruby underline underline-offset-2 tabular-nums">
              010590322
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
