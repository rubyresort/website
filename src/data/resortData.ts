import heroRubyResortImg from '../assets/images/hero_ruby_resort_1797841070058.jpg';
import coffeeHimalayanBarImg from '../assets/images/coffee_himalayan_bar_1797844272851.jpg';
import foodNepaliThaliImg from '../assets/images/food_nepali_thali_1797841070430.jpg';
import foodMomoPlatterImg from '../assets/images/food_momo_platter_1797841070407.jpg';
import foodTandoorSekuwaImg from '../assets/images/food_tandoor_sekuwa_1797841071483.jpg';
import foodBiryaniCurryImg from '../assets/images/food_biryani_curry_1797841072801.jpg';

export type MenuCategory =
  | 'Best'
  | 'Coffee Bar'
  | 'Nepali Thali'
  | 'Momo & Snacks'
  | 'Tandoor & Grill'
  | 'Curries & Biryani'
  | 'Breakfast & Tea'
  | 'Beverages';

export type DietaryType = 'Veg' | 'Non-Veg';
export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy' | 'None';

export interface MenuItem {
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

export const RESORT_INFO = {
  name: 'Ruby Resort',
  location: 'Benighat Rorang, Dhading',
  highwayNote: 'Prithvi Highway · Near Trishuli River',
  phone: '010590322',
  phoneHref: 'tel:010590322',
  email: 'info.rubyresort@gmail.com',
  hours: '6:00 AM – 12:00 PM Daily',
  coffeeHours: '24 Hours Daily',
  heroImage: heroRubyResortImg,
  heroImageAlt: 'Ruby Resort wooden dining terrace overlooking green hills and river valley in Benighat Rorang at golden hour',
  coffeeImage: coffeeHimalayanBarImg,
  coffeeImageAlt: 'Freshly poured cappuccino with latte art beside an iced latte and espresso overlooking misty green hills in Nepal',
  googleMapsReviewUrl: 'https://maps.app.goo.gl/Bqc3K5fyGn9qL38cA',
  socials: {
    facebook: {
      label: 'Facebook',
      handle: 'rubyresortnepal',
      href: 'https://www.facebook.com/rubyresortnepal',
    },
    tiktok: {
      label: 'TikTok',
      handle: '@rubyresort',
      href: 'https://www.tiktok.com/@rubyresort',
    },
    instagram: {
      label: 'Instagram',
      handle: '@rubyresortnepal',
      href: 'https://www.instagram.com/rubyresortnepal',
    },
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Best',
  'Coffee Bar',
  'Nepali Thali',
  'Momo & Snacks',
  'Tandoor & Grill',
  'Curries & Biryani',
  'Breakfast & Tea',
  'Beverages',
];

export const BEST_MENU_IDS: string[] = [
  // Popular Coffees
  'cappuccino',
  'himalayan-milk-coffee',
  'iced-latte',
  'cold-coffee',
  // Nepali Food & Thali
  'thakali-chicken-set',
  'veg-dal-bhat',
  // Momo & Snacks
  'steamed-chicken-momo',
  'chicken-chowmein',
  // Grill & Biryani
  'charcoal-chicken-sekuwa',
  'himalayan-chicken-biryani',
  // Breakfast & Tea
  'sel-roti-tarkari',
  'milk-masala-chiya',
];

export const MENU_ITEMS: MenuItem[] = [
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
    imageAlt: 'Authentic Nepali Thakali Dal Bhat Khana Set served on a brushed brass platter with rice, dal, chicken curry, saag, and pickle',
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
    imageAlt: 'Steaming plate of handmade Nepali momo dumplings served with roasted tomato-sesame achar',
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
    imageAlt: 'Sizzling charcoal-grilled Nepali chicken sekuwa skewers with charred peppers, onions, chiura, and lime wedges',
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
    imageAlt: 'Aromatic saffron-layered chicken biryani in a hammered copper handi with crispy onions, mint, and cucumber raita',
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

export const SERVICE_PILLARS = [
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

export const GUEST_NOTES = [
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

export function formatNPR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN')}`;
}
