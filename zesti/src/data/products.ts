// ─── Types ────────────────────────────────────────────────────────────────────
export interface Product {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  accent: string;
  tag: string;
  ingredients: string[];
  emoji: string;
  nutrition: {
    calories: string;
    sugar: string;
    carbs: string;
    servingSize: string;
  };
  benefits: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'zesti-original',
    name: 'Zesti Original',
    tagline: 'The Classic Bold',
    description: 'A bold fusion of hibiscus, warming ginger and deep cocoa. The drink that started it all.',
    longDescription: 'Our flagship brew takes hand-picked Nigerian hibiscus petals, cold-presses them alongside freshly harvested ginger root, and finishes with a subtle infusion of sustainably sourced cocoa husks. The result is a deeply aromatic, crimson elixir that balances floral sweetness with a warm, spiced finish. Each 330ml can is brewed in small batches to guarantee quality and consistency — the same recipe that started Zesti from a Lagos kitchen to shelves across the UK.',
    price: 3.99,
    image: '/images/change_the_fola_to_zesti_202605252237.jpeg',
    accent: '#ff0001',
    tag: 'Bestseller',
    ingredients: ['Hibiscus', 'Ginger', 'Cocoa'],
    emoji: '🌺',
    nutrition: { calories: '35', sugar: '0g', carbs: '9g', servingSize: '330ml' },
    benefits: ['Rich in antioxidants', 'Supports digestion', 'Natural energy boost', 'Anti-inflammatory properties'],
  },
  {
    id: 2,
    slug: 'coconut-calm',
    name: 'Coconut Calm',
    tagline: 'Sip Into Serenity',
    description: 'Smooth coconut water meets tropical palm extract for the ultimate calm-in-a-can experience.',
    longDescription: 'Sourced from young green coconuts in the coastal plantations of West Africa, Coconut Calm is our most refreshing blend. We combine pure coconut water with a delicate infusion of palm heart extract and sun-dried lemongrass, creating a naturally hydrating drink that calms the body and clears the mind. Perfect after a workout, during a midday reset, or whenever you need a moment of pure tropical tranquility.',
    price: 3.99,
    image: '/images/premium-functional-drink-can-product-pho_8NFF2aDgVD22cQOQuDRQmw_PysVQ2KPTM-K8EewO_QGJg_sd.jpeg',
    accent: '#4db8d4',
    tag: 'New',
    ingredients: ['Coconut', 'Palm', 'Lemongrass'],
    emoji: '🥥',
    nutrition: { calories: '28', sugar: '0g', carbs: '7g', servingSize: '330ml' },
    benefits: ['Natural electrolytes', 'Deeply hydrating', 'Promotes relaxation', 'Rich in potassium'],
  },
  {
    id: 3,
    slug: 'ginger-fire',
    name: 'Ginger Fire',
    tagline: 'Feel The Heat',
    description: 'Raw ginger root distilled to perfection. A fiery kick that warms from the inside out.',
    longDescription: 'For those who crave intensity. Ginger Fire uses a triple-extraction process on raw ginger root sourced from the highlands of Ghana, layered with golden turmeric and finished with a crack of Cameroon black pepper. The result is a drink that genuinely warms — a slow, building heat that starts on the tongue and radiates through the body. Ideal for cold mornings, post-meal digestion, or anyone who believes flavour should be felt, not just tasted.',
    price: 3.99,
    image: '/images/Right_can__warm_amber_golden_orange_202605252229.jpeg',
    accent: '#e07b39',
    tag: 'Spicy 🔥',
    ingredients: ['Ginger Root', 'Turmeric', 'Black Pepper'],
    emoji: '🫚',
    nutrition: { calories: '30', sugar: '0g', carbs: '8g', servingSize: '330ml' },
    benefits: ['Warming & soothing', 'Aids digestion', 'Anti-inflammatory', 'Immune system support'],
  },
  {
    id: 4,
    slug: 'zobo-burst',
    name: 'Zobo Burst',
    tagline: 'Bursting With Colour',
    description: 'Vibrant hibiscus flowers blended with wild raspberries. A celebration of West African botanicals.',
    longDescription: 'A love letter to the zobo tradition. This vibrant crimson blend takes the classic Nigerian hibiscus drink and elevates it with wild raspberries and rose hip, creating a tart, fruity explosion that\'s as beautiful to look at as it is to drink. Each can captures the essence of West African botanical heritage — the same flowers that have been brewed by families for generations, now in a sleek, modern format that honours tradition while embracing the future.',
    price: 3.99,
    image: '/images/Left_can__deep_burgundy_crimson_color,_202605252225.jpeg',
    accent: '#c0385a',
    tag: 'Fan Fav',
    ingredients: ['Hibiscus', 'Raspberry', 'Rose Hip'],
    emoji: '🌸',
    nutrition: { calories: '32', sugar: '0g', carbs: '8g', servingSize: '330ml' },
    benefits: ['High in Vitamin C', 'Supports heart health', 'Natural detoxifier', 'Rich in antioxidants'],
  },
  {
    id: 5,
    slug: 'tiger-nut-cream',
    name: 'Tiger Nut Cream',
    tagline: 'Smooth & Nourishing',
    description: "Creamy tiger nut essence with a velvety finish. Nature's original plant-based indulgence.",
    longDescription: "Tiger nuts have been a West African staple for thousands of years — a naturally sweet, creamy tuber that's neither a nut nor a tiger, but something altogether more special. Our Tiger Nut Cream blends cold-pressed tiger nut milk with Madagascan vanilla and Medjool dates, creating a smooth, dessert-like drink that satisfies without a single gram of refined sugar. It's indulgence, reimagined through the lens of nature.",
    price: 3.99,
    image: '/images/Center_can__ivory_cream_color,_brand_202605252229.jpeg',
    accent: '#b8956a',
    tag: 'Creamy',
    ingredients: ['Tiger Nut', 'Vanilla', 'Dates'],
    emoji: '🤎',
    nutrition: { calories: '42', sugar: '0g', carbs: '10g', servingSize: '330ml' },
    benefits: ['Naturally creamy', 'Prebiotic fibre', 'Heart-healthy fats', 'Sustained energy'],
  },
];

export const TESTIMONIALS = [
  { name: 'Amara J.', initial: 'A', location: 'Lagos, Nigeria', text: "I never thought I'd replace my morning coffee, but Zesti Original has me converted. The ginger kick is just perfect.", rating: 5 },
  { name: 'Sophie T.', initial: 'S', location: 'London, UK', text: "Coconut Calm is my go-to after yoga. So refreshing and I love that there's nothing artificial in it.", rating: 5 },
  { name: 'Marcus O.', initial: 'M', location: 'Accra, Ghana', text: "Zobo Burst tastes like my grandma's zobo but in a sleek can. They've absolutely nailed it.", rating: 5 },
  { name: 'Priya K.', initial: 'P', location: 'Manchester, UK', text: 'Ginger Fire is genuinely warming. Great for cold days and settling my stomach. Obsessed.', rating: 5 },
];

export const PHILOSOPHY = [
  { icon: '🌿', title: '100% Natural', desc: 'Every ingredient sourced directly from nature. No synthetic additives, ever.' },
  { icon: '🚫', title: 'No Preservatives', desc: 'Fresh-tasting because we never mask nature with chemicals.' },
  { icon: '🌱', title: 'Botanically Sourced', desc: 'Hand-selected botanical ingredients from trusted sustainable farms.' },
  { icon: '🐾', title: 'Fully Vegan', desc: 'Plant-based from start to finish. Kind to animals, kind to you.' },
  { icon: '🍃', title: 'No Added Sugar', desc: 'Naturally sweetened — we let the botanicals do the talking.' },
  { icon: '✋', title: 'Small-Batch Crafted', desc: 'Made with care in small batches for consistent quality every time.' },
];
