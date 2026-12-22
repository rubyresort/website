import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Coffee,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import heroRubyResortImg from './assets/images/hero_ruby_resort_1797841070058.jpg';
import coffeeHimalayanBarImg from './assets/images/coffee_himalayan_bar_1797844272851.jpg';
import foodNepaliThaliImg from './assets/images/food_nepali_thali_1797841070430.jpg';
import foodMomoPlatterImg from './assets/images/food_momo_platter_1797841070407.jpg';
import foodTandoorSekuwaImg from './assets/images/food_tandoor_sekuwa_1797841071483.jpg';
import foodBiryaniCurryImg from './assets/images/food_biryani_curry_1797841072801.jpg';

// ============================================================================
// Types & Data
// ============================================================================

type MenuCategory =
  | 'Best'
  | 'Coffee Bar'
  | 'Nepali Thali'
  | 'Momo & Snacks'
  | 'Tandoor & Grill'
  | 'Curries & Biryani'
  | 'Breakfast & Tea'
  | 'Beverages';

type DietaryType = 'Veg' | 'Non-Veg';
type SpiceLevel = 'Mild' | 'Medium' | 'Spicy' | 'None';
type SortMode = 'featured' | 'price-asc' | 'price-desc';

interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Best'>;
  price: number;
  description: string;
  dietary: DietaryType;
  spice: SpiceLevel;
  prepTime: string;
  serving?: string;
  signature?: boolean;
  valuePick?: boolean;
  image?: string;
  imageAlt?: string;
}

const RESORT_INFO = {
  name: 'Ruby Resort',
  location: 'Benighat Rorang, Dhading',
  highwayNote: 'Prithvi Highway · Near Trishuli River',
  phone: '010590322',
  phoneHref: 'tel:010590322',
  email: 'info.rubyresort@gmail.com',
  hours: '6:00 AM – 12:00 PM Daily',
  coffeeHours: '24 Hours Daily',
  heroImage: heroRubyResortImg,
  heroImageAlt:
    'Ruby Resort wooden dining terrace overlooking green hills and river valley in Benighat Rorang at golden hour',
  coffeeImage: coffeeHimalayanBarImg,
  coffeeImageAlt:
    'Freshly poured cappuccino with latte art beside an iced latte and espresso overlooking misty green hills in Nepal',
  googleMapsReviewUrl: 'https://maps.app.goo.gl/Bqc3K5fyGn9qL38cA',
  socials: {
    facebook: {
      label: 'Facebook',
      href: 'https://www.facebook.com/rubyresortnepal',
    },
    tiktok: {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@rubyresort',
    },
    instagram: {
      label: 'Instagram',
      href: 'https://www.instagram.com/rubyresortnepal',
    },
  },
};

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Coffee', href: '#coffee' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

const MENU_CATEGORIES: MenuCategory[] = [
  'Best',
  'Coffee Bar',
  'Nepali Thali',
  'Momo & Snacks',
  'Tandoor & Grill',
  'Curries & Biryani',
  'Breakfast & Tea',
  'Beverages',
];

const BEST_MENU_IDS: string[] = [
  'cappuccino',
  'himalayan-milk-coffee',
  'iced-latte',
  'cold-coffee',
  'thakali-chicken-set',
  'veg-dal-bhat',
  'steamed-chicken-momo',
  'chicken-chowmein',
  'charcoal-chicken-sekuwa',
  'himalayan-chicken-biryani',
  'sel-roti-tarkari',
  'milk-masala-chiya',
];

const FEATURED_COFFEE_IDS = [
  'cappuccino',
  'himalayan-milk-coffee',
  'iced-latte',
  'hot-americano',
  'caffe-mocha',
  'caramel-macchiato',
];

const MENU_ITEMS: MenuItem[] = [
  // Signature Photographed Dishes
  {
    id: 'thakali-chicken-set',
    name: 'Ruby Special Chicken Thakali Set',
    category: 'Nepali Thali',
    price: 380,
    description:
      'Steamed jeera rice with slow-simmered black lentil dal, local bone-in chicken curry, sautéed mustard saag, gundruk achar, crispy papad, and salad. Complimentary refills on rice, dal & saag.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '15 min',
    serving: 'Full platter · Free refills',
    signature: true,
    valuePick: true,
    image: foodNepaliThaliImg,
    imageAlt:
      'Authentic Nepali Thakali Dal Bhat Khana Set served on a brushed brass platter with rice, dal, chicken curry, saag, and pickle',
  },
  {
    id: 'steamed-chicken-momo',
    name: 'Handmade Steamed Chicken Momo',
    category: 'Momo & Snacks',
    price: 170,
    description:
      'Ten juicy thin-wrapped dumplings steamed fresh to order with minced chicken, spring onion, and ginger. Served hot with roasted tomato-sesame achar.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '12 min',
    serving: '10 pieces',
    signature: true,
    valuePick: true,
    image: foodMomoPlatterImg,
    imageAlt:
      'Steaming plate of handmade Nepali momo dumplings served with roasted tomato-sesame achar',
  },
  {
    id: 'charcoal-chicken-sekuwa',
    name: 'Charcoal-Grilled Chicken Sekuwa',
    category: 'Tandoor & Grill',
    price: 320,
    description:
      'Boneless chicken marinated overnight in mustard oil, timur pepper, and house spices, roasted over live charcoal with charred onion, capsicum, lime, and puffed chiura.',
    dietary: 'Non-Veg',
    spice: 'Spicy',
    prepTime: '18 min',
    serving: '250g skewer platter',
    signature: true,
    image: foodTandoorSekuwaImg,
    imageAlt:
      'Sizzling charcoal-grilled Nepali chicken sekuwa skewers with charred peppers, onions, chiura, and lime wedges',
  },
  {
    id: 'himalayan-chicken-biryani',
    name: 'Saffron Handi Chicken Biryani',
    category: 'Curries & Biryani',
    price: 350,
    description:
      'Fragrant long-grain basmati layered with tender spiced chicken, saffron, crispy caramelized onions, fresh mint, and toasted cashews. Served with cool cucumber raita.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '20 min',
    serving: 'Generous handi for 1–2',
    signature: true,
    image: foodBiryaniCurryImg,
    imageAlt:
      'Aromatic saffron-layered chicken biryani in a hammered copper handi with crispy onions, mint, and cucumber raita',
  },

  // Nepali Thali
  {
    id: 'veg-dal-bhat',
    name: 'Classic Veg Dal Bhat Tarkari',
    category: 'Nepali Thali',
    price: 240,
    description:
      'Comforting everyday highway favorite: steamed rice, spiced lentil dal, seasonal mixed vegetable curry, leafy saag, tomato achar, and papad with unlimited refills.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '10 min',
    serving: 'Full platter · Free refills',
    valuePick: true,
  },
  {
    id: 'local-mutton-thali',
    name: 'Benighat Mutton Khana Set',
    category: 'Nepali Thali',
    price: 520,
    description:
      'Tender hill-goat curry slow-cooked in whole Nepali spices, paired with brass-platter rice, rich black dal, ghee drizzle, buckwheat or saag side, and homemade pickle.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '18 min',
    serving: 'Full platter · Free refills',
  },
  {
    id: 'paneer-thali',
    name: 'Special Paneer Khana Set',
    category: 'Nepali Thali',
    price: 330,
    description:
      'Fresh cottage cheese simmered in mildly spiced onion-tomato gravy served with rice, yellow dal tadka, seasonal tarkari, saag, curd, and crisp papad.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '15 min',
    serving: 'Full platter',
  },
  {
    id: 'trishuli-fish-thali',
    name: 'Local River Fish Khana Set',
    category: 'Nepali Thali',
    price: 440,
    description:
      'Crispy pan-fried Trishuli river fish paired with traditional gravy, steamed rice, lentil dal, mustard greens, and fresh lime achar.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '20 min',
    serving: 'Full platter',
  },

  // Momo & Snacks
  {
    id: 'veg-steamed-momo',
    name: 'Steamed Veg Momo',
    category: 'Momo & Snacks',
    price: 130,
    description:
      'Hand-pleated dumplings filled with finely chopped cabbage, carrot, paneer, garlic, and coriander. Served with fiery roasted tomato achar.',
    dietary: 'Veg',
    spice: 'Medium',
    prepTime: '12 min',
    serving: '10 pieces',
    valuePick: true,
  },
  {
    id: 'jhol-momo-chicken',
    name: 'Chicken Jhol Momo',
    category: 'Momo & Snacks',
    price: 200,
    description:
      'Steamed chicken momos drenched in warm, tangy roasted soybean, sesame, and tomato broth spiced with timur and cilantro.',
    dietary: 'Non-Veg',
    spice: 'Spicy',
    prepTime: '15 min',
    serving: '10 pieces in broth',
  },
  {
    id: 'chicken-chowmein',
    name: 'Street-Style Chicken Chowmein',
    category: 'Momo & Snacks',
    price: 180,
    description:
      'Wok-tossed egg noodles with tender shredded chicken, crunchy cabbage, peppers, spring onion, and savory Nepali-style chili soy sauce.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '12 min',
    serving: 'Large plate',
    valuePick: true,
  },
  {
    id: 'veg-chowmein',
    name: 'Classic Veg Chowmein',
    category: 'Momo & Snacks',
    price: 140,
    description:
      'High-flame stir-fried noodles packed with crisp seasonal vegetables, toasted garlic, and tangy house sauce.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '10 min',
    serving: 'Large plate',
  },
  {
    id: 'crispy-aloo-sadheko',
    name: 'Aalu Sadeko & Chana Mix',
    category: 'Momo & Snacks',
    price: 150,
    description:
      'Boiled baby potatoes tossed with spiced chickpeas, red onion, green chili, roasted cumin, fresh lemon juice, and hot mustard oil tempering.',
    dietary: 'Veg',
    spice: 'Spicy',
    prepTime: '10 min',
    serving: 'Sharing bowl',
  },

  // Tandoor & Grill
  {
    id: 'pork-sekuwa',
    name: 'Smoky Pork Sekuwa',
    category: 'Tandoor & Grill',
    price: 340,
    description:
      'Charcoal-seared local pork glazed with crushed ginger, garlic, and roasted chili spices. Served with bhuja, salad, and green mint chutney.',
    dietary: 'Non-Veg',
    spice: 'Spicy',
    prepTime: '20 min',
    serving: '250g platter',
  },
  {
    id: 'paneer-tikka-skewers',
    name: 'Chargrilled Paneer Tikka',
    category: 'Tandoor & Grill',
    price: 290,
    description:
      'Soft cottage cheese cubes marinated in hung curd, Kashmiri chili, and carom seeds, blistered over charcoal with onion and bell pepper.',
    dietary: 'Veg',
    spice: 'Medium',
    prepTime: '16 min',
    serving: '6 skewers',
  },
  {
    id: 'chicken-chilli-dry',
    name: 'Crispy Chicken Chilli',
    category: 'Tandoor & Grill',
    price: 280,
    description:
      'Golden battered boneless chicken tossed in wok-seared capsicum, onion, fresh green chilies, and sweet-spicy tomato glaze.',
    dietary: 'Non-Veg',
    spice: 'Spicy',
    prepTime: '15 min',
    serving: 'Sharing plate',
  },

  // Curries & Biryani
  {
    id: 'veg-handi-biryani',
    name: 'Garden Veg Dum Biryani',
    category: 'Curries & Biryani',
    price: 260,
    description:
      'Long-grain basmati slow-cooked with seasonal vegetables, paneer cubes, saffron milk, mint, and toasted cashews. Paired with cucumber raita.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '18 min',
    serving: 'Serves 1–2',
  },
  {
    id: 'local-chicken-curry',
    name: 'Ruby House Chicken Curry',
    category: 'Curries & Biryani',
    price: 290,
    description:
      'Traditional Nepali-style bone-in chicken simmered gently with fresh tomatoes, ginger-garlic paste, coriander, and whole aromatic spices.',
    dietary: 'Non-Veg',
    spice: 'Medium',
    prepTime: '16 min',
    serving: 'Bowl (serves 2)',
  },
  {
    id: 'paneer-butter-masala',
    name: 'Creamy Paneer Butter Masala',
    category: 'Curries & Biryani',
    price: 270,
    description:
      'Velvety butter-tomato gravy finished with cashew cream, kasuri methi, and soft paneer cubes. Pairs best with warm roti or jeera rice.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '14 min',
    serving: 'Bowl (serves 2)',
  },
  {
    id: 'tandoori-roti-basket',
    name: 'Plain Roti / Butter Naan (2 pcs)',
    category: 'Curries & Biryani',
    price: 90,
    description:
      'Freshly puffed whole-wheat rotis or soft garlic-butter naan straight off the hot griddle.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '8 min',
    serving: '2 pieces',
  },

  // Breakfast & Tea
  {
    id: 'sel-roti-tarkari',
    name: 'Morning Puri / Roti Tarkari Set',
    category: 'Breakfast & Tea',
    price: 150,
    description:
      'Four fluffy golden puris or whole-wheat chapatis served with mildly spiced potato-chana curry and fresh pickled radish.',
    dietary: 'Veg',
    spice: 'Mild',
    prepTime: '10 min',
    serving: 'Full morning plate',
    valuePick: true,
  },
  {
    id: 'masala-omelette-toast',
    name: 'Masala Omelette & Toast Set',
    category: 'Breakfast & Tea',
    price: 140,
    description:
      'Two farm-fresh eggs whipped with onion, tomato, green chili, and coriander, served alongside buttered toasted bread.',
    dietary: 'Non-Veg',
    spice: 'Mild',
    prepTime: '8 min',
    serving: '2 eggs + 2 toasts',
  },
  {
    id: 'milk-masala-chiya',
    name: 'Spiced Milk Chiya',
    category: 'Breakfast & Tea',
    price: 40,
    description:
      'Brewed fresh with crushed cardamom, ginger, clove, and rich local milk. Our highway travelers’ favorite cup.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Hot ceramic cup',
    valuePick: true,
  },

  // Beverages
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    category: 'Beverages',
    price: 80,
    description:
      'Chilled sparkling soda squeezed with fresh valley limes, mint leaf, and your choice of sweet, salted, or mixed.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Tall glass',
  },
  {
    id: 'mango-sweet-lassi',
    name: 'Thick Yogurt Sweet Lassi',
    category: 'Beverages',
    price: 130,
    description:
      'Whisked creamy local curd chilled with a touch of cardamom and crushed nuts — refreshing after spicy sekuwa or a long drive.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Tall glass',
  },

  // Coffee Bar (24 Hours Daily — Popular Coffees in Nepal)
  {
    id: 'nepali-black-coffee',
    name: 'Nepali Black Coffee',
    category: 'Coffee Bar',
    price: 80,
    description:
      'Clean, freshly brewed Himalayan arabica served piping hot — simple, aromatic, and energizing for early morning or late-night drives.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Hot mug',
    valuePick: true,
  },
  {
    id: 'single-espresso',
    name: 'Single Shot Espresso',
    category: 'Coffee Bar',
    price: 90,
    description:
      'Concentrated, velvet-crema espresso pulled fresh from roasted Nepali hill beans.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '3 min',
    serving: 'Single shot (30ml)',
  },
  {
    id: 'double-espresso',
    name: 'Double Espresso (Doppio)',
    category: 'Coffee Bar',
    price: 130,
    description:
      'Rich, bold double shot with deep chocolatey notes and thick golden crema.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '3 min',
    serving: 'Double shot (60ml)',
  },
  {
    id: 'himalayan-milk-coffee',
    name: 'Himalayan Milk Coffee',
    category: 'Coffee Bar',
    price: 110,
    description:
      'Classic Nepali-style whipped hot milk coffee topped with gentle froth and a light pinch of cocoa — beloved across every highway stop.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Hot ceramic cup',
    valuePick: true,
  },
  {
    id: 'hot-americano',
    name: 'Hot Americano',
    category: 'Coffee Bar',
    price: 120,
    description:
      'Double espresso lengthened with hot spring water for a smooth, crisp, full-bodied black coffee.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Regular cup',
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'Coffee Bar',
    price: 140,
    description:
      'Freshly pulled espresso poured over crystal ice and chilled water — crisp and refreshing on warm valley afternoons.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Tall chilled glass',
  },
  {
    id: 'cold-coffee',
    name: 'Classic Cold Coffee',
    category: 'Coffee Bar',
    price: 140,
    description:
      'Chilled espresso blend whipped creamy with fresh local milk, ice, subtle sweetness, and cocoa dust.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Tall glass',
    valuePick: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee Bar',
    price: 160,
    description:
      'Equal thirds rich espresso, steamed milk, and airy micro-foam poured fresh with classic latte art.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Stoneware cup',
    valuePick: true,
  },
  {
    id: 'caffe-latte',
    name: 'Caffè Latte',
    category: 'Coffee Bar',
    price: 170,
    description:
      'Smooth double espresso folded into silky steamed milk for a mellow, comforting everyday cup.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Large cup',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'Coffee Bar',
    price: 170,
    description:
      'Velvety ristretto-style espresso crowned with thin, glossy micro-foam for a stronger coffee-forward balance.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Ceramic cup',
  },
  {
    id: 'iced-latte',
    name: 'Iced Caffè Latte',
    category: 'Coffee Bar',
    price: 180,
    description:
      'Layered cold fresh milk and ice topped slowly with rich espresso shots — a top favorite in Nepal cafes.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '4 min',
    serving: 'Tall glass',
  },
  {
    id: 'caffe-mocha',
    name: 'Caffè Mocha',
    category: 'Coffee Bar',
    price: 190,
    description:
      'Bold espresso melted into dark cocoa chocolate, finished with velvety steamed milk and chocolate drizzle.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Large cup',
  },
  {
    id: 'honey-cinnamon-latte',
    name: 'Honey Cinnamon Latte',
    category: 'Coffee Bar',
    price: 190,
    description:
      'Steamed milk and fresh espresso sweetened naturally with pure hill honey and warm ground cinnamon.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Large cup',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Coffee Bar',
    price: 210,
    description:
      'Vanilla-kissed steamed milk marked with rich espresso and finished with golden buttery caramel drizzle.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Large cup',
  },
  {
    id: 'espresso-affogato',
    name: 'Espresso Affogato',
    category: 'Coffee Bar',
    price: 220,
    description:
      'A chilled scoop of creamy vanilla ice cream drowned tableside in a piping-hot double shot of espresso.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Dessert glass',
  },
  {
    id: 'hot-chocolate',
    name: 'Rich Hot Chocolate',
    category: 'Coffee Bar',
    price: 160,
    description:
      'Thick, comforting cocoa whisked smoothly into hot frothy milk — ideal for cool Benighat evenings.',
    dietary: 'Veg',
    spice: 'None',
    prepTime: '5 min',
    serving: 'Hot mug',
  },
];

const SERVICE_PILLARS = [
  {
    number: '01',
    title: 'Honest Best-Price Dining',
    description:
      'Every thali, momo plate, and skewer is priced fairly for both local families and Prithvi Highway travelers—generous portions with zero hidden markups.',
  },
  {
    number: '02',
    title: 'Cooked Fresh to Order',
    description:
      'We source seasonal greens, fresh local meats, and Trishuli river fish daily. Nothing sits under heat lamps—your meal hits the pan when you arrive.',
  },
  {
    number: '03',
    title: 'Fast & Attentive Service',
    description:
      'Whether you have 25 minutes on a Kathmandu–Pokhara drive or a relaxed family dinner, our team keeps orders swift, warm, and welcoming.',
  },
  {
    number: '04',
    title: 'Easy Stopover & Parking',
    description:
      'Spacious free parking, spotless washrooms, and shaded terrace seating right in Benighat Rorang—everything needed for a refreshing break.',
  },
];

const GUEST_NOTES = [
  {
    quote:
      'Excited to see a clean, thoughtfully priced dining spot opening in Benighat Rorang. The Thakali menu and Rs. 170 momos look like an instant highway favorite.',
    author: 'Ramesh Adhikari',
    context: 'Family Traveler · Kathmandu',
  },
  {
    quote:
      'Good prices and warm service are what we always look for on the Prithvi Highway. Can’t wait to try the charcoal sekuwa and evening jhol momo once doors open.',
    author: 'Sunita Gurung',
    context: 'Regular Commuter · Pokhara',
  },
  {
    quote:
      'Having honest Nepali food cooked fresh to order right near Benighat Rorang is going to be our regular stop between Kathmandu and Chitwan.',
    author: 'Bikash Shrestha',
    context: 'Frequent Driver · Bharatpur',
  },
];

function formatNPR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN')}`;
}

// ============================================================================
// Dish Image Helper
// ============================================================================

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

// ============================================================================
// Main Single-File Application
// ============================================================================

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [coffeeImgFailed, setCoffeeImgFailed] = useState(false);

  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Best');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const signatureDishes = useMemo(
    () => MENU_ITEMS.filter((item) => item.signature && item.image),
    []
  );

  const featuredCoffees = useMemo(
    () =>
      FEATURED_COFFEE_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
        (x): x is MenuItem => Boolean(x)
      ),
    []
  );

  const totalCoffeeCount = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'Coffee Bar').length,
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
    setActiveCategory('Best');
    setVegOnly(false);
    setSearchQuery('');
    setSortMode('featured');
  };

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExploreCoffeeMenu = () => {
    setActiveCategory('Coffee Bar');
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { facebook, tiktok, instagram } = RESORT_INFO.socials;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-canvas/95 backdrop-blur-md border-b border-line'
            : 'bg-canvas border-b border-line/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-brand text-2xl sm:text-[26px] font-normal tracking-wide text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby rounded-sm"
          >
            {RESORT_INFO.name}
          </a>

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

        {mobileOpen && (
          <div className="md:hidden border-t border-line bg-surface px-5 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center h-11 px-2 text-base font-medium text-ink hover:text-ruby transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-line">
              <a
                href={RESORT_INFO.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="w-full h-11 rounded-md bg-ruby text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-ruby-hover transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {RESORT_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-medium text-ruby mb-3">
                <span className="inline-block animate-opening-flash font-semibold">
                  Opening Soon
                </span>{' '}
                · Benighat Rorang
              </p>
              <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-ink">
                Best-price food and warm service by the Highway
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
                    <span className="font-brand text-3xl font-normal tracking-wide">
                      Ruby Resort
                    </span>
                    <span className="text-sm text-white/75 mt-1">
                      Benighat Rorang · Opening Soon
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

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
              <span className="inline-block text-sm font-semibold text-ruby animate-opening-flash">
                Opening Soon
              </span>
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
        <section id="menu" className="py-20 sm:py-24 border-t border-line bg-canvas scroll-mt-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-ruby mb-2">Kitchen & Dining Menu</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                Fresh Nepali food at the best price in Benighat Rorang
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                Every dish is cooked to order with honest portions, fair local pricing, and zero service-charge surprises.
              </p>
            </div>

            {/* House Favorites Photo Showcase */}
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

            {/* Full Interactive Menu */}
            <div className="pt-10 border-t border-line">
              <div className="space-y-4 mb-6">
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
                        onClick={() => setActiveCategory(category)}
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

              <div className="flex items-center justify-between gap-4 text-sm text-ink-subtle mb-6">
                <span className="tabular-nums">
                  Showing {filteredItems.length}{' '}
                  {filteredItems.length === 1 ? 'dish' : 'dishes'}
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

              {filteredItems.length === 0 ? (
                <div className="bg-surface border border-line rounded-lg py-16 px-6 text-center">
                  <UtensilsCrossed
                    className="w-8 h-8 text-ink-subtle mx-auto mb-3"
                    strokeWidth={1.5}
                  />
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
                          <span
                            className={
                              item.dietary === 'Veg'
                                ? 'text-pine font-medium'
                                : 'text-ink-subtle'
                            }
                          >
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

              <p className="mt-8 text-xs text-ink-subtle text-center">
                All prices are in Nepali Rupees (NPR) with complimentary refills on Dal Bhat rice, dal, and saag. For group bus or tour meal inquiries, call{' '}
                <a
                  href={RESORT_INFO.phoneHref}
                  className="text-ink font-medium hover:text-ruby underline underline-offset-2 tabular-nums"
                >
                  {RESORT_INFO.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Stylish 24-Hour Coffee Bar Highlight */}
        <section
          id="coffee"
          className="py-20 sm:py-24 bg-pine text-white border-t border-pine scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
                <div className="w-full h-full rounded-xl overflow-hidden bg-ink border border-white/15 relative">
                  {!coffeeImgFailed ? (
                    <img
                      src={RESORT_INFO.coffeeImage}
                      alt={RESORT_INFO.coffeeImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setCoffeeImgFailed(true)}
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
                    onClick={handleExploreCoffeeMenu}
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

        {/* Service Pillars, Guest Notes & Google Review Card */}
        <section id="why-us" className="py-20 sm:py-24 bg-canvas border-t border-line scroll-mt-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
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
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-ink text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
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
    </div>
  );
}
