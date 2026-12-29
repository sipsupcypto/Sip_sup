export type ProductCategory = 'shoes' | 'watches' | 'leather';

export type ServiceType = 'oem' | 'odm' | 'bespoke';

export type InquiryStatus = 'new' | 'sampling' | 'quoted' | 'production' | 'closed';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortTag?: string;
  subtitle: string;
  description: string;
  material: string;
  moqLabel: string;
  leadTime: string;
  image: string;
  featured: boolean;
  variants: ColorVariant[];
  sizes: string[];
  sizeLabel: string;
  specs: ProductSpec[];
  customOptions: string[];
}

export interface QuoteBriefItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  image: string;
  variantName: string;
  specChoice: string;
  estimatedUnits: string;
  customizationNote?: string;
}

export interface DesignPreferences {
  dressType: string;
  fabricChoice: string;
  colorPalette: string;
  selectedColors: string[];
  customColorHex?: string;
  embellishments: string[];
  embellishmentNote?: string;
  size: string;
  fit: string;
  measurementNote?: string;
  occasion: string;
}

export interface QuoteInquiry {
  id: string;
  createdAt: string;
  status: InquiryStatus;
  serviceType: ServiceType;
  categories: ProductCategory[];
  quantityTier: string;
  brandingNeeds: string[];
  timeline: string;
  contactName: string;
  companyName?: string;
  email: string;
  phone: string;
  countryCity: string;
  brief: string;
  selectedItems: QuoteBriefItem[];
  designPreferences?: DesignPreferences;
  ownerNote?: string;
}

export interface StoreSettings {
  announcementEnabled: boolean;
  announcementText: string;
  whatsappDisplay: string;
  whatsappRaw: string;
  hours: string;
  sampleTurnaround: string;
}

export interface ShoeSizeRow {
  eu: string;
  uk: string;
  us: string;
  cm: number;
  cmLabel: string;
}

export interface WatchSizeGuideRow {
  caseMm: number;
  wristRange: string;
  minCm: number;
  maxCm: number;
  lugToLug: string;
  strapWidth: string;
  fitNote: string;
}

export interface PerformanceReview {
  id: string;
  author: string;
  company?: string;
  location: string;
  category: ProductCategory;
  rating: number;
  headline: string;
  comment: string;
  metricTag?: string;
  createdAt: string;
  verified: boolean;
  isLive?: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'default' | 'success' | 'error';
}
