import type { Product, ShoeSizeRow, WatchSizeGuideRow } from '../types/store';

export const HERO_ATELIER_IMAGE =
  '/src/assets/images/hero_bespoke_atelier_1798522586422.jpg';

export const STORE_CONTACT = {
  ownerName: 'Syed Naqeeb ur Rehman',
  whatsappDisplay: '0340-8958010',
  whatsappRaw: '923408958010',
  email: 'syednaqeeb78601@gmail.com',
  address: 'Shopping Center, Mirpur, Azad Kashmir',
  hours: 'Mon – Sun · 11:00 AM – 9:30 PM PKT',
  sampleTurnaround: '10–18 days for prototypes',
};

export const QUANTITY_TIERS = [
  'Bespoke Single / VIP Set (1–10 units)',
  'Boutique Capsule (25–50 units)',
  'Emerging Brand Run (50–150 units)',
  'Wholesale Collection (150–500 units)',
  'Enterprise Production (500+ units)',
];

export const BRANDING_OPTIONS = [
  'Blind-debossed leather logo',
  'Custom watch dial & crown engraving',
  'Foil-stamped footbed & woven label',
  'Custom sole tooling / case finish',
  'Bespoke magnetic presentation box',
  'Numbered edition caseback / hangtag',
];

export const TIMELINE_OPTIONS = [
  'Urgent sampling (2–3 weeks)',
  'Standard launch (4–8 weeks)',
  'Seasonal collection (8–12 weeks)',
  'Exploratory planning (flexible)',
];

export const OEM_CAPABILITIES = [
  {
    index: '01',
    discipline: 'Footwear OEM / ODM',
    title: 'Custom Lasts, Upper Patterns & Welts',
    description:
      'Develop private-label court sneakers, suede runners, loafers, and storm-welted Chelsea boots from your tech pack or our proven production silhouettes.',
    details: [
      'Full-grain aniline calfskin, suede & nubuck hides',
      'Margom-profile stitched cupsoles or stacked leather heels',
      'Custom embossed insoles, lace aglets & rigid shoe boxes',
    ],
    moq: 'MOQ from 30 pairs per style',
    sample: '12–16 day prototype',
  },
  {
    index: '02',
    discipline: 'Horology OEM / ODM',
    title: 'Private-Label Dials, Cases & Movements',
    description:
      'Engineer dress quartz, field automatics, and column-wheel chronographs in 316L stainless steel with custom dial printing, luminous hands, and engraved casebacks.',
    details: [
      'Japanese Miyota or Swiss movement sourcing',
      'Boxed sapphire crystal & 3–10 ATM case sealing',
      'Brushed, PVD gold, or DLC finish matching with leather rolls',
    ],
    moq: 'MOQ from 25 pieces per colorway',
    sample: '14–21 day sample build',
  },
  {
    index: '03',
    discipline: 'Leather Accessories',
    title: 'Small Leather Goods & Travel Kits',
    description:
      'Pair your footwear or timepiece line with saddle-stitched wallets, cardholders, full-grain dress belts, watch straps, and padded travel rolls.',
    details: [
      'Hand-painted burnished edges & linen saddle stitching',
      'Solid brass or antique bronze custom-cast buckles',
      'Coordinated corporate gifting & numbered collector sets',
    ],
    moq: 'MOQ from 50 units per SKU',
    sample: '7–12 day sample',
  },
];

export const PRODUCTION_PROCESS = [
  {
    step: '01',
    title: 'Brief & Consultation',
    detail: 'Share tech packs, reference silhouettes, target quantities, and branding goals directly with our studio lead.',
  },
  {
    step: '02',
    title: 'Materials & Tailored Quote',
    detail: 'We send leather swatches, steel finish options, MOQ tiers, and a transparent custom quote tailored to your run.',
  },
  {
    step: '03',
    title: 'Golden Sample Approval',
    detail: 'Inspect physical prototypes for fit, stitching density, dial clarity, and custom packaging before bulk release.',
  },
  {
    step: '04',
    title: 'Bulk Production & QC',
    detail: 'Every finished pair, timepiece, and leather accessory passes individual inspection prior to domestic or export dispatch.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'shoe-essential-court',
    name: 'Essential Court Sneaker',
    category: 'shoes',
    shortTag: 'OEM Base',
    subtitle: 'Full-grain ivory calfskin low-top',
    description:
      'A clean minimalist sneaker platform ready for private-label branding. Available with custom colorway panels, Pantone-matched rubber cupsoles, and foil-stamped leather insoles.',
    material: 'Smooth Calfskin',
    moqLabel: 'MOQ 30 pairs',
    leadTime: '3–5 weeks bulk',
    image: '/src/assets/images/shoe_essential_court_1798516837283.jpg',
    featured: true,
    variants: [
      { name: 'Chalk Ivory', hex: '#EDEAE2' },
      { name: 'Warm Stone', hex: '#CFC7BA' },
      { name: 'Obsidian', hex: '#232220' },
    ],
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    sizeLabel: 'Size Run',
    specs: [
      { label: 'Service Model', value: 'OEM Tech Pack or ODM Private Label' },
      { label: 'Upper Options', value: 'Aniline calfskin, nappa, or pebbled hide' },
      { label: 'Outsole', value: '30mm stitched tonal rubber cupsole' },
      { label: 'Lining', value: 'Breathable calf leather & cushioned sock' },
      { label: 'Minimum Run', value: 'From 30 pairs across full size curve' },
    ],
    customOptions: [
      'Debossed heel tab & tongue crest',
      'Custom Pantone upper & outsole dyeing',
      'Foil-stamped footbed & branded dust bags',
    ],
  },
  {
    id: 'shoe-horizon-runner',
    name: 'Horizon Suede Runner',
    category: 'shoes',
    shortTag: 'ODM Ready',
    subtitle: 'Sand suede & cream leather retro runner',
    description:
      'Architectural multi-panel runner engineered for boutique streetwear and heritage labels seeking layered textures, dual-density midsoles, and custom honey-gum tooling.',
    material: 'Brushed Suede & Calfskin',
    moqLabel: 'MOQ 40 pairs',
    leadTime: '4–6 weeks bulk',
    image: '/src/assets/images/shoe_horizon_runner_1798516837038.jpg',
    featured: true,
    variants: [
      { name: 'Sand & Cream', hex: '#C7B299' },
      { name: 'Taupe Slate', hex: '#8A8277' },
    ],
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    sizeLabel: 'Size Run',
    specs: [
      { label: 'Service Model', value: 'OEM Patterning or ODM Rebrand' },
      { label: 'Upper Options', value: 'Water-resistant brushed suede & calfskin' },
      { label: 'Midsole', value: 'Dual-density compression-molded EVA' },
      { label: 'Outsole', value: 'Natural gum or tinted waffle tread' },
      { label: 'Minimum Run', value: 'From 40 pairs per colorway' },
    ],
    customOptions: [
      'Custom woven tongue label & metal eyelets',
      'Exclusive multi-tone suede panel blocking',
      'Private-label magnetic rigid box',
    ],
  },
  {
    id: 'shoe-atelier-chelsea',
    name: 'Atelier Chelsea Boot',
    category: 'shoes',
    shortTag: 'Bespoke Last',
    subtitle: 'Hand-burnished espresso dress boot',
    description:
      'Tailored almond-last Chelsea boot featuring hand-burnished aniline calfskin, 360° storm welt construction, and stacked leather heels built for luxury menswear houses.',
    material: 'Hand-Burnished Calfskin',
    moqLabel: 'MOQ 25 pairs',
    leadTime: '4–6 weeks bulk',
    image: '/src/assets/images/shoe_atelier_chelsea_1798516836841.jpg',
    featured: true,
    variants: [
      { name: 'Dark Espresso', hex: '#3D2B24' },
      { name: 'Chestnut', hex: '#6E4431' },
      { name: 'Jet Black', hex: '#1B1A19' },
    ],
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    sizeLabel: 'Size Run',
    specs: [
      { label: 'Service Model', value: 'Bespoke Small Batch / OEM' },
      { label: 'Construction', value: '360° stitched leather storm welt' },
      { label: 'Sole', value: 'Stacked leather heel with rubber top-lift' },
      { label: 'Pull Tabs', value: 'Double woven calfskin front & rear' },
      { label: 'Minimum Run', value: 'From 25 pairs (single pairs by quote)' },
    ],
    customOptions: [
      'Custom toe shape & last development',
      'Hand-applied museum patina or burnishing',
      'Embossed outsole crest & cedar shoe trees',
    ],
  },
  {
    id: 'watch-meridian-leather',
    name: 'Meridian Dress Watch',
    category: 'watches',
    shortTag: 'Private Label',
    subtitle: 'Slim champagne case & cognac strap platform',
    description:
      'An ultra-slim 7.4mm dress case engineered for fashion labels, corporate gifting programs, and boutique watch startups with clean sunburst dial branding space.',
    material: '316L Steel & Cognac Leather',
    moqLabel: 'MOQ 25 pieces',
    leadTime: '4–6 weeks bulk',
    image: '/src/assets/images/watch_meridian_leather_1798516838323.jpg',
    featured: true,
    variants: [
      { name: 'Champagne / Cognac', hex: '#B9975B' },
      { name: 'Champagne / Espresso', hex: '#4B352A' },
    ],
    sizes: ['36mm Case', '40mm Case'],
    sizeLabel: 'Case Size',
    specs: [
      { label: 'Movement', value: 'Japanese Miyota slim quartz (customizable)' },
      { label: 'Case Material', value: '316L stainless steel, gold PVD or brushed' },
      { label: 'Thickness', value: '7.4mm ultra-slim dress profile' },
      { label: 'Crystal', value: 'Domed mineral or sapphire crystal upgrade' },
      { label: 'Strap', value: 'Quick-release full-grain calfskin strap' },
    ],
    customOptions: [
      'Pad-printed or applied metallic dial logo',
      'Deep-etched caseback serialization',
      'Custom leather-wrapped presentation box',
    ],
  },
  {
    id: 'watch-classic-field',
    name: 'Classic Field Watch',
    category: 'watches',
    shortTag: 'OEM Base',
    subtitle: 'Brushed steel matte charcoal field chassis',
    description:
      'Rugged archival field platform with screw-down crown, anti-reflective sapphire glass, and woven canvas-leather strap—ideal for heritage, adventure, and microbrand launches.',
    material: 'Brushed 316L Steel',
    moqLabel: 'MOQ 25 pieces',
    leadTime: '5–7 weeks bulk',
    image: '/src/assets/images/watch_classic_field_1798516837731.jpg',
    featured: true,
    variants: [
      { name: 'Taupe Canvas', hex: '#8F826E' },
      { name: 'Charcoal Leather', hex: '#383735' },
    ],
    sizes: ['36mm Case', '40mm Case', '42mm Case'],
    sizeLabel: 'Case Size',
    specs: [
      { label: 'Movement', value: 'Automatic mechanical (41-hour reserve)' },
      { label: 'Case Material', value: 'Satin-brushed 316L surgical steel' },
      { label: 'Water Resistance', value: '10 ATM (100m screw-down crown)' },
      { label: 'Crystal', value: 'Anti-reflective sapphire glass' },
      { label: 'Dial', value: 'Custom matte texture & Swiss Super-LumiNova' },
    ],
    customOptions: [
      'Signed screw-down crown & rotor engraving',
      'Custom numeral typography & lume color',
      'Paired canvas watch roll packaging',
    ],
  },
  {
    id: 'watch-sovereign-chronograph',
    name: 'Sovereign Chronograph',
    category: 'watches',
    shortTag: 'Flagship OEM',
    subtitle: 'Integrated steel automatic chronograph',
    description:
      'Our flagship horological chassis featuring a tri-compax sunburst dial, boxed sapphire crystal, and hand-beveled integrated steel bracelet built for discerning watch brands.',
    material: 'Solid 316L Steel & Sapphire',
    moqLabel: 'MOQ 20 pieces',
    leadTime: '6–9 weeks bulk',
    image: '/src/assets/images/watch_sovereign_chronograph_1798516838566.jpg',
    featured: true,
    variants: [
      { name: 'Silver Steel', hex: '#C6C8CA' },
      { name: 'Brushed Graphite', hex: '#63666A' },
    ],
    sizes: ['40mm Case', '42mm Case'],
    sizeLabel: 'Case Size',
    specs: [
      { label: 'Movement', value: 'Column-wheel automatic or mecha-quartz' },
      { label: 'Case & Bracelet', value: 'Hand-beveled solid 316L steel links' },
      { label: 'Crystal', value: 'Boxed sapphire with inner AR coating' },
      { label: 'Water Resistance', value: '10 ATM (100m tested)' },
      { label: 'Clasp', value: 'Concealed butterfly deployant clasp' },
    ],
    customOptions: [
      'Custom dial guilloché, enamel, or sunburst',
      'Engraved butterfly clasp & exhibition back',
      'Numbered wooden collector case',
    ],
  },
  {
    id: 'leather-folio-cardholder',
    name: 'Bifold & Cardholder Suite',
    category: 'leather',
    shortTag: 'Private Label',
    subtitle: 'Saddle-stitched full-grain wallet & slim holder',
    description:
      'Coordinated small leather goods suite cut from drum-dyed calfskin with hand-burnished edges and optional RFID shielding for retail capsule lines and executive gifting.',
    material: 'Full-Grain Calfskin',
    moqLabel: 'MOQ 50 sets',
    leadTime: '2–4 weeks bulk',
    image: '/src/assets/images/leather_folio_cardholder_1798522586614.jpg',
    featured: true,
    variants: [
      { name: 'Dark Espresso', hex: '#3B2820' },
      { name: 'Cognac Tan', hex: '#8F5834' },
      { name: 'Matte Black', hex: '#1B1A19' },
    ],
    sizes: ['Standard Set', 'Cardholder Only', 'Bifold Only'],
    sizeLabel: 'Format',
    specs: [
      { label: 'Leather', value: 'Vegetable-tanned or aniline calfskin' },
      { label: 'Stitching', value: 'Waxed linen saddle stitch (custom thread)' },
      { label: 'Edge Finish', value: '3-coat hand-sanded burnished edges' },
      { label: 'Protection', value: 'Optional internal RFID blocking layer' },
      { label: 'Packaging', value: 'Cotton flannel pouch & rigid drawer box' },
    ],
    customOptions: [
      'Blind-debossed or gold-foil brand monogram',
      'Custom interior lining & contrast stitching',
      'Matched footwear & belt leather dye lots',
    ],
  },
  {
    id: 'leather-belt-watchroll',
    name: 'Dress Belt & Watch Roll',
    category: 'leather',
    shortTag: 'Collector Set',
    subtitle: 'Antique bronze buckle belt & 2-slot watch roll',
    description:
      'Signature pairing engineered to bundle seamlessly with footwear and watch releases. Features solid brass or bronze hardware alongside a suede-lined travel watch roll.',
    material: 'Cognac Hide & Suede Lining',
    moqLabel: 'MOQ 40 sets',
    leadTime: '3–4 weeks bulk',
    image: '/src/assets/images/leather_belt_watchroll_1798522586625.jpg',
    featured: true,
    variants: [
      { name: 'Cognac / Bronze', hex: '#9A5E35' },
      { name: 'Espresso / Brushed Steel', hex: '#3E2A22' },
    ],
    sizes: ['Belt 32–42"', '2-Slot Roll', '3-Slot Roll'],
    sizeLabel: 'Configuration',
    specs: [
      { label: 'Belt Hide', value: '3.5mm full-grain lined leather strap' },
      { label: 'Hardware', value: 'Solid cast brass or brushed steel buckle' },
      { label: 'Watch Roll', value: 'Removable snap-cushions, microfiber lining' },
      { label: 'Customization', value: 'Buckle mold engraving & embossed loop' },
      { label: 'Minimum Run', value: 'From 40 sets (bundle discounts by quote)' },
    ],
    customOptions: [
      'Laser-engraved solid brass buckle',
      'Debossed strap tip & watch roll flap crest',
      'Gift-ready rigid linen presentation sleeve',
    ],
  },
];

export const SHOE_SIZE_CHART: ShoeSizeRow[] = [
  { eu: 'EU 39', uk: 'UK 6', us: 'US 7', cm: 24.5, cmLabel: '24.5 cm' },
  { eu: 'EU 40', uk: 'UK 6.5', us: 'US 7.5', cm: 25.3, cmLabel: '25.3 cm' },
  { eu: 'EU 41', uk: 'UK 7.5', us: 'US 8.5', cm: 26.0, cmLabel: '26.0 cm' },
  { eu: 'EU 42', uk: 'UK 8', us: 'US 9', cm: 26.7, cmLabel: '26.7 cm' },
  { eu: 'EU 43', uk: 'UK 9', us: 'US 10', cm: 27.3, cmLabel: '27.3 cm' },
  { eu: 'EU 44', uk: 'UK 10', us: 'US 11', cm: 28.0, cmLabel: '28.0 cm' },
  { eu: 'EU 45', uk: 'UK 11', us: 'US 12', cm: 28.7, cmLabel: '28.7 cm' },
];

export const WATCH_SIZE_GUIDE: WatchSizeGuideRow[] = [
  {
    caseMm: 36,
    wristRange: '14.5 – 16.5 cm',
    minCm: 14,
    maxCm: 16.5,
    lugToLug: '43 mm',
    strapWidth: '18 mm',
    fitNote: 'Classic understated proportion ideal for slimmer wrists and formal cuffs.',
  },
  {
    caseMm: 40,
    wristRange: '16.5 – 18.5 cm',
    minCm: 16.5,
    maxCm: 18.5,
    lugToLug: '47 mm',
    strapWidth: '20 mm',
    fitNote: 'Our universal balanced fit suitable for most wrists across dress and field styles.',
  },
  {
    caseMm: 42,
    wristRange: '18.5 – 21.0 cm',
    minCm: 18.5,
    maxCm: 22,
    lugToLug: '49.5 mm',
    strapWidth: '22 mm',
    fitNote: 'Confident wrist presence designed for broader frames and sport chronographs.',
  },
];
