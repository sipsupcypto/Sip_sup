export interface ColorPaletteOption {
  id: string;
  name: string;
  mood: string;
  swatches: string[];
}

export interface ColorSwatchOption {
  name: string;
  hex: string;
}

export const DRESS_TYPES = [
  'Frock',
  'Maxi',
  'Lehenga',
  'Suit (2/3-Piece)',
  'Anarkali',
  'Sharara / Gharara',
  'Kurta & Trouser Set',
  'Bridal Gown',
  'Kaftan / Abaya',
  'Custom Silhouette',
];

export const FABRIC_CHOICES = [
  { name: 'Lawn', note: 'Breathable summer drape' },
  { name: 'Cotton', note: 'Crisp everyday structure' },
  { name: 'Pure Silk', note: 'Luminous fluid sheen' },
  { name: 'Raw Silk', note: 'Textured heirloom weave' },
  { name: 'Velvet', note: 'Rich plush winter finish' },
  { name: 'Chiffon', note: 'Sheer airy layering' },
  { name: 'Organza', note: 'Sculpted translucent volume' },
  { name: 'Georgette', note: 'Graceful heavy fall' },
  { name: 'Banarasi / Jamawar', note: 'Woven metallic jacquard' },
  { name: 'Linen', note: 'Natural refined texture' },
];

export const COLOR_PALETTES: ColorPaletteOption[] = [
  {
    id: 'ivory-gold',
    name: 'Ivory & Antique Gold',
    mood: 'Nikah · Classic Bridal',
    swatches: ['#FAF7F0', '#DFD3BA', '#B89758', '#6B5535'],
  },
  {
    id: 'crimson-champagne',
    name: 'Crimson & Champagne',
    mood: 'Traditional Wedding',
    swatches: ['#721C24', '#A42A2E', '#DFC59C', '#4A181D'],
  },
  {
    id: 'emerald-bronze',
    name: 'Emerald & Bronze',
    mood: 'Mehndi · Reception',
    swatches: ['#154734', '#2A6B52', '#8C6D46', '#D4C2A3'],
  },
  {
    id: 'sage-blush',
    name: 'Sage & Dusty Rose',
    mood: 'Eid · Daytime Festive',
    swatches: ['#9BAE9E', '#D8B4B0', '#EFE8DF', '#6E7F70'],
  },
  {
    id: 'midnight-silver',
    name: 'Midnight & Silver',
    mood: 'Evening · Formal Party',
    swatches: ['#161B2E', '#2E3A59', '#C0C5CE', '#E8EBF0'],
  },
  {
    id: 'obsidian-sand',
    name: 'Obsidian & Warm Sand',
    mood: 'Modern Minimal Luxe',
    swatches: ['#161513', '#49453E', '#C9B99F', '#FAF9F7'],
  },
];

export const INDIVIDUAL_COLORS: ColorSwatchOption[] = [
  { name: 'Ivory Pearl', hex: '#F6F1E7' },
  { name: 'Champagne', hex: '#DFC59C' },
  { name: 'Antique Gold', hex: '#B89758' },
  { name: 'Dusty Rose', hex: '#CFA3A0' },
  { name: 'Maroon / Crimson', hex: '#6E1D23' },
  { name: 'Emerald Green', hex: '#184A36' },
  { name: 'Pistachio Sage', hex: '#9FB09E' },
  { name: 'Royal Navy', hex: '#1A2440' },
  { name: 'Powder Blue', hex: '#B3C6D6' },
  { name: 'Warm Plum', hex: '#4B283C' },
  { name: 'Slate Charcoal', hex: '#3A3A3A' },
  { name: 'Jet Black', hex: '#161513' },
];

export const EMBELLISHMENT_OPTIONS = [
  'Zardozi & Dabka handwork',
  'Tilla & metallic thread embroidery',
  'Mirror work & delicate sequins',
  'Hand-beaded pearls & crystals',
  'French / Chantilly lace edging',
  'Gota Patti & kiran borders',
  'Resham floral threadwork',
  'Cutwork & scalloped organza',
  'Stone & rhinestone detailing',
  'Minimal solid / clean tailoring',
];

export const SIZE_PREFERENCES = [
  'XS (UK 6–8)',
  'S (UK 8–10)',
  'M (UK 10–12)',
  'L (UK 12–14)',
  'XL (UK 14–16)',
  'XXL (UK 18+)',
  'Custom Measurements',
];

export const FIT_PREFERENCES = [
  { name: 'Tailored Slim', desc: 'Contoured waist & clean sleeve lines' },
  { name: 'Classic Regular', desc: 'Balanced ease for all-day wear' },
  { name: 'Relaxed / Flowy', desc: 'Generous flare & airy silhouette' },
  { name: 'Structured Bridal', desc: 'Layered volume & fitted bodice' },
];

export const OCCASION_THEMES = [
  'Wedding / Bridal',
  'Nikah / Engagement',
  'Mehndi / Mayun',
  'Walima / Reception',
  'Eid Festive',
  'Party / Evening Formal',
  'Family Gathering / Dinner',
  'Corporate / Smart Luxury',
  'Resort / Everyday Couture',
];
