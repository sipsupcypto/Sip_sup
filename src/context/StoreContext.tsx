import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { PRODUCTS, STORE_CONTACT } from '../data/catalog';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
} from '../lib/firebase';
import type {
  DesignPreferences,
  InquiryStatus,
  PerformanceReview,
  Product,
  ProductCategory,
  QuoteBriefItem,
  QuoteInquiry,
  ServiceType,
  StoreSettings,
  ToastMessage,
} from '../types/store';
import { generateInquiryId } from '../utils/format';

const STORAGE_KEYS = {
  quoteBrief: 'sipsup_quote_brief_v2',
  saved: 'sipsup_saved_v2',
};

const DEFAULT_SETTINGS: StoreSettings = {
  announcementEnabled: true,
  announcementText:
    'Accepting Q1–Q2 private-label OEM/ODM production briefs · Footwear, Watches & Leather Goods',
  whatsappDisplay: STORE_CONTACT.whatsappDisplay,
  whatsappRaw: STORE_CONTACT.whatsappRaw,
  hours: STORE_CONTACT.hours,
  sampleTurnaround: STORE_CONTACT.sampleTurnaround,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function sanitizeId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

interface SubmitInquiryInput {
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
  designPreferences?: DesignPreferences;
}

interface SubmitReviewInput {
  author: string;
  company?: string;
  location: string;
  category: ProductCategory;
  rating: number;
  headline: string;
  comment: string;
  metricTag?: string;
}

interface StoreContextValue {
  products: Product[];
  cloudProductsCount: number;
  quoteBrief: QuoteBriefItem[];
  savedIds: string[];
  inquiries: QuoteInquiry[];
  liveReviews: PerformanceReview[];
  designPreferences: DesignPreferences | null;
  storeSettings: StoreSettings;
  activeCategory: 'all' | ProductCategory;
  searchQuery: string;
  selectedProductId: string | null;
  isQuoteDrawerOpen: boolean;
  isSavedDrawerOpen: boolean;
  isSearchOpen: boolean;
  isSizeGuideOpen: boolean;
  sizeGuideTab: 'shoes' | 'watches';
  isOwnerModalOpen: boolean;
  announcementVisible: boolean;
  toasts: ToastMessage[];
  // Auth state
  authReady: boolean;
  user: User | null;
  isOwner: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  // UI controls
  setActiveCategory: (category: 'all' | ProductCategory) => void;
  setSearchQuery: (query: string) => void;
  openProduct: (productId: string) => void;
  closeProduct: () => void;
  openQuoteDrawer: () => void;
  closeQuoteDrawer: () => void;
  openSavedDrawer: () => void;
  closeSavedDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openSizeGuide: (tab?: 'shoes' | 'watches') => void;
  closeSizeGuide: () => void;
  setSizeGuideTab: (tab: 'shoes' | 'watches') => void;
  openOwnerModal: () => void;
  closeOwnerModal: () => void;
  dismissAnnouncement: () => void;
  scrollToInquiry: (presetCategory?: ProductCategory) => void;
  inquiryPresetCategory: ProductCategory | null;
  clearInquiryPreset: () => void;
  // Quote brief actions
  addToQuoteBrief: (
    product: Product,
    variantName: string,
    specChoice: string,
    estimatedUnits: string,
    customizationNote?: string,
  ) => void;
  removeFromQuoteBrief: (key: string) => void;
  clearQuoteBrief: () => void;
  setAttachedDesignPreferences: (prefs: DesignPreferences | null) => void;
  toggleSaved: (productId: string) => void;
  submitInquiry: (input: SubmitInquiryInput) => Promise<QuoteInquiry>;
  // Owner actions
  refreshInquiries: () => Promise<void>;
  seedPortfolioToCloud: () => Promise<void>;
  saveProductToCloud: (product: Product) => Promise<void>;
  deleteProductFromCloud: (productId: string) => Promise<void>;
  updateInquiryInCloud: (
    inquiryId: string,
    status: InquiryStatus,
    ownerNote: string,
  ) => Promise<void>;
  deleteInquiryFromCloud: (inquiryId: string) => Promise<void>;
  saveStoreSettingsToCloud: (next: StoreSettings) => Promise<void>;
  submitReview: (input: SubmitReviewInput) => Promise<PerformanceReview>;
  toggleVerifyReviewInCloud: (reviewId: string, verified: boolean) => Promise<void>;
  deleteReviewFromCloud: (reviewId: string) => Promise<void>;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cloudProductsCount, setCloudProductsCount] = useState(0);
  const [quoteBrief, setQuoteBrief] = useState<QuoteBriefItem[]>(() =>
    readStorage(STORAGE_KEYS.quoteBrief, []),
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.saved, []),
  );
  const [inquiries, setInquiries] = useState<QuoteInquiry[]>([]);
  const [liveReviews, setLiveReviews] = useState<PerformanceReview[]>([]);
  const [designPreferences, setDesignPreferences] = useState<DesignPreferences | null>(null);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isOwner, setIsOwner] = useState(false);

  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<'shoes' | 'watches'>('shoes');
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [inquiryPresetCategory, setInquiryPresetCategory] = useState<ProductCategory | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.quoteBrief, JSON.stringify(quoteBrief));
    } catch {
      // Ignore storage quota errors
    }
  }, [quoteBrief]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // Ignore
    }
  }, [savedIds]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => dismissToast(id), 3400);
    },
    [dismissToast],
  );

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser && nextUser.emailVerified) {
        if (nextUser.email?.toLowerCase() === OWNER_EMAIL) {
          setIsOwner(true);
        } else {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
            setIsOwner(adminSnap.exists());
          } catch {
            setIsOwner(false);
          }
        }
      } else {
        setIsOwner(false);
        setInquiries([]);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load public bespoke portfolio & settings
  const loadPublicData = useCallback(async () => {
    try {
      const pq = query(
        collection(db, 'products'),
        where('category', 'in', ['shoes', 'watches', 'leather']),
        limit(50),
      );
      const snap = await getDocs(pq);
      setCloudProductsCount(snap.size);
      // Only switch to cloud docs if they match the bespoke moqLabel schema
      const validDocs = snap.docs.filter((d) => typeof d.data().moqLabel === 'string');
      if (validDocs.length > 0) {
        const loaded: Product[] = validDocs.map((d) => {
          const data = d.data();
          const cat: ProductCategory =
            data.category === 'watches'
              ? 'watches'
              : data.category === 'leather'
                ? 'leather'
                : 'shoes';
          return {
            id: String(data.id ?? d.id),
            name: String(data.name ?? ''),
            category: cat,
            shortTag: data.shortTag ? String(data.shortTag) : undefined,
            subtitle: String(data.subtitle ?? ''),
            description: String(data.description ?? ''),
            material: String(data.material ?? ''),
            moqLabel: String(data.moqLabel ?? 'Custom MOQ'),
            leadTime: String(data.leadTime ?? '3–6 weeks bulk'),
            image: String(data.image ?? ''),
            featured: Boolean(data.featured),
            variants: Array.isArray(data.variants) ? data.variants : [],
            sizes: Array.isArray(data.sizes) ? data.sizes : [],
            sizeLabel: String(data.sizeLabel ?? 'Configuration'),
            specs: Array.isArray(data.specs) ? data.specs : [],
            customOptions: Array.isArray(data.customOptions) ? data.customOptions : [],
          };
        });
        setProducts(loaded);
      }
    } catch {
      // Keep bundled bespoke portfolio silently
    }

    try {
      const sSnap = await getDoc(doc(db, 'storeSettings', 'storefront'));
      if (sSnap.exists() && typeof sSnap.data().sampleTurnaround === 'string') {
        const d = sSnap.data();
        setStoreSettings({
          announcementEnabled: Boolean(d.announcementEnabled),
          announcementText: String(d.announcementText ?? DEFAULT_SETTINGS.announcementText),
          whatsappDisplay: String(d.whatsappDisplay ?? DEFAULT_SETTINGS.whatsappDisplay),
          whatsappRaw: String(d.whatsappRaw ?? DEFAULT_SETTINGS.whatsappRaw),
          hours: String(d.hours ?? DEFAULT_SETTINGS.hours),
          sampleTurnaround: String(d.sampleTurnaround ?? DEFAULT_SETTINGS.sampleTurnaround),
        });
      }
    } catch {
      // Keep default settings
    }

    try {
      const rq = query(
        collection(db, 'reviews'),
        where('category', 'in', ['shoes', 'watches', 'leather']),
        limit(60),
      );
      const rSnap = await getDocs(rq);
      const validReviews: PerformanceReview[] = rSnap.docs
        .filter((d) => {
          const data = d.data();
          return (
            typeof data.headline === 'string' &&
            typeof data.comment === 'string' &&
            typeof data.author === 'string'
          );
        })
        .map((d) => {
          const data = d.data();
          const cat: ProductCategory =
            data.category === 'watches'
              ? 'watches'
              : data.category === 'leather'
                ? 'leather'
                : 'shoes';
          return {
            id: String(data.id ?? d.id),
            author: String(data.author),
            company: data.company ? String(data.company) : undefined,
            location: String(data.location ?? ''),
            category: cat,
            rating: Math.min(5, Math.max(1, Math.round(Number(data.rating) || 5))),
            headline: String(data.headline),
            comment: String(data.comment),
            metricTag: data.metricTag ? String(data.metricTag) : undefined,
            createdAt: String(data.createdAtStr ?? ''),
            verified: Boolean(data.verified),
            isLive: true,
          };
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setLiveReviews(validReviews);
    } catch {
      // Keep curated archive silently if offline or rules not yet deployed
    }
  }, []);

  useEffect(() => {
    void loadPublicData();
  }, [loadPublicData]);

  const refreshInquiries = useCallback(async () => {
    if (!auth.currentUser || !isOwner) return;
    try {
      const iq = query(collection(db, 'inquiries'), limit(100));
      const snap = await getDocs(iq);
      const list: QuoteInquiry[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: String(data.id ?? d.id),
            createdAt: String(data.createdAtStr ?? ''),
            status: (data.status as InquiryStatus) ?? 'new',
            serviceType: (data.serviceType as ServiceType) ?? 'oem',
            categories: Array.isArray(data.categories) ? data.categories : ['shoes'],
            quantityTier: String(data.quantityTier ?? ''),
            brandingNeeds: Array.isArray(data.brandingNeeds) ? data.brandingNeeds : [],
            timeline: String(data.timeline ?? ''),
            contactName: String(data.contactName ?? ''),
            companyName: data.companyName ? String(data.companyName) : undefined,
            email: String(data.email ?? ''),
            phone: String(data.phone ?? ''),
            countryCity: String(data.countryCity ?? ''),
            brief: String(data.brief ?? ''),
            selectedItems: Array.isArray(data.selectedItems) ? data.selectedItems : [],
            designPreferences:
              data.designPreferences && typeof data.designPreferences === 'object'
                ? (data.designPreferences as DesignPreferences)
                : undefined,
            ownerNote: data.ownerNote ? String(data.ownerNote) : undefined,
          };
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setInquiries(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'inquiries');
    }
  }, [isOwner]);

  useEffect(() => {
    if (authReady && isOwner) {
      void refreshInquiries();
    }
  }, [authReady, isOwner, refreshInquiries]);

  const signInWithGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      if (res.user.email?.toLowerCase() === OWNER_EMAIL && res.user.emailVerified) {
        showToast(`Welcome back, ${STORE_CONTACT.ownerName}`, 'success');
      } else {
        showToast(`Signed in as ${res.user.email ?? 'user'}`);
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Sign-in cancelled.'
          : 'Unable to complete Google sign-in. Please allow popups and try again.';
      showToast(msg, 'error');
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    setIsOwner(false);
    setInquiries([]);
    showToast('Signed out');
  };

  const addToQuoteBrief = (
    product: Product,
    variantName: string,
    specChoice: string,
    estimatedUnits: string,
    customizationNote?: string,
  ) => {
    const key = `${product.id}__${variantName}__${specChoice}`;
    setQuoteBrief((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? {
                ...i,
                estimatedUnits,
                customizationNote: customizationNote?.trim() || i.customizationNote,
              }
            : i,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          variantName,
          specChoice,
          estimatedUnits,
          customizationNote: customizationNote?.trim() || undefined,
        },
      ];
    });
    showToast(`Added ${product.name} to your Quote Brief`, 'success');
  };

  const removeFromQuoteBrief = (key: string) => {
    setQuoteBrief((prev) => prev.filter((i) => i.key !== key));
  };

  const clearQuoteBrief = () => {
    setQuoteBrief([]);
  };

  const toggleSaved = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setSavedIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from saved silhouettes`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} for reference`, 'success');
      return [...prev, productId];
    });
  };

  const submitInquiry = async (input: SubmitInquiryInput): Promise<QuoteInquiry> => {
    const id = generateInquiryId();
    const today = new Date().toISOString().slice(0, 10);
    const itemsSnapshot = quoteBrief.map((i) => ({
      ...i,
      customizationNote: i.customizationNote?.slice(0, 200),
    }));

    const cleanRecord: QuoteInquiry = {
      id,
      createdAt: today,
      status: 'new',
      serviceType: input.serviceType,
      categories: input.categories.slice(0, 3),
      quantityTier: input.quantityTier.trim().slice(0, 60),
      brandingNeeds: input.brandingNeeds.slice(0, 10),
      timeline: input.timeline.trim().slice(0, 60),
      contactName: input.contactName.trim().slice(0, 100),
      companyName: input.companyName?.trim().slice(0, 120) || undefined,
      email: input.email.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 30),
      countryCity: input.countryCity.trim().slice(0, 100),
      brief: input.brief.trim().slice(0, 1600),
      selectedItems: itemsSnapshot.slice(0, 20),
      designPreferences: input.designPreferences ?? designPreferences ?? undefined,
    };

    const payload: Record<string, unknown> = {
      id: cleanRecord.id,
      createdAtStr: today,
      status: 'new',
      serviceType: cleanRecord.serviceType,
      categories: cleanRecord.categories,
      quantityTier: cleanRecord.quantityTier,
      brandingNeeds: cleanRecord.brandingNeeds,
      timeline: cleanRecord.timeline,
      contactName: cleanRecord.contactName,
      email: cleanRecord.email,
      phone: cleanRecord.phone,
      countryCity: cleanRecord.countryCity,
      brief: cleanRecord.brief,
      selectedItems: cleanRecord.selectedItems.map((i) => {
        const obj: Record<string, string> = {
          key: i.key,
          productId: i.productId,
          name: i.name,
          category: i.category,
          image: i.image,
          variantName: i.variantName,
          specChoice: i.specChoice,
          estimatedUnits: i.estimatedUnits,
        };
        if (i.customizationNote) obj.customizationNote = i.customizationNote;
        return obj;
      }),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (cleanRecord.companyName) payload.companyName = cleanRecord.companyName;
    if (cleanRecord.designPreferences) {
      const dp = cleanRecord.designPreferences;
      const sanitizedPrefs: Record<string, unknown> = {
        dressType: dp.dressType.trim().slice(0, 80),
        fabricChoice: dp.fabricChoice.trim().slice(0, 80),
        colorPalette: dp.colorPalette.trim().slice(0, 80),
        selectedColors: dp.selectedColors.slice(0, 6).map((c) => c.trim().slice(0, 40)),
        embellishments: dp.embellishments.slice(0, 10).map((e) => e.trim().slice(0, 80)),
        size: dp.size.trim().slice(0, 60),
        fit: dp.fit.trim().slice(0, 60),
        occasion: dp.occasion.trim().slice(0, 80),
      };
      if (dp.customColorHex?.trim()) sanitizedPrefs.customColorHex = dp.customColorHex.trim().slice(0, 20);
      if (dp.embellishmentNote?.trim()) sanitizedPrefs.embellishmentNote = dp.embellishmentNote.trim().slice(0, 300);
      if (dp.measurementNote?.trim()) sanitizedPrefs.measurementNote = dp.measurementNote.trim().slice(0, 300);
      payload.designPreferences = sanitizedPrefs;
    }

    try {
      await setDoc(doc(db, 'inquiries', id), payload);
      if (isOwner) {
        setInquiries((prev) => [cleanRecord, ...prev]);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `inquiries/${id}`);
    }

    setQuoteBrief([]);
    setDesignPreferences(null);
    showToast(`Inquiry ${id} received — tailored quote underway`, 'success');
    return cleanRecord;
  };

  // Owner Controls
  const seedPortfolioToCloud = async () => {
    if (!isOwner) return;
    try {
      const batch = writeBatch(db);
      for (const product of PRODUCTS) {
        const payload: Record<string, unknown> = {
          id: product.id,
          name: product.name,
          category: product.category,
          subtitle: product.subtitle,
          description: product.description,
          material: product.material,
          moqLabel: product.moqLabel,
          leadTime: product.leadTime,
          image: product.image,
          featured: product.featured,
          variants: product.variants,
          sizes: product.sizes,
          sizeLabel: product.sizeLabel,
          specs: product.specs,
          customOptions: product.customOptions,
          updatedAt: serverTimestamp(),
        };
        if (product.shortTag) payload.shortTag = product.shortTag;
        batch.set(doc(db, 'products', product.id), payload);
      }
      batch.set(doc(db, 'storeSettings', 'storefront'), {
        ...DEFAULT_SETTINGS,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setCloudProductsCount(PRODUCTS.length);
      setProducts(PRODUCTS);
      showToast('Published all 8 OEM/ODM silhouettes & settings to cloud', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'products');
    }
  };

  const saveProductToCloud = async (product: Product) => {
    if (!isOwner) return;
    const safeId = sanitizeId(product.id || product.name);
    if (!safeId || safeId.length < 2) {
      showToast('Invalid silhouette ID or name', 'error');
      return;
    }
    const payload: Record<string, unknown> = {
      id: safeId,
      name: product.name.trim().slice(0, 120),
      category: product.category,
      subtitle: product.subtitle.trim().slice(0, 160),
      description: product.description.trim().slice(0, 1200),
      material: product.material.trim().slice(0, 100),
      moqLabel: product.moqLabel.trim().slice(0, 60),
      leadTime: product.leadTime.trim().slice(0, 60),
      image: product.image.trim().slice(0, 500),
      featured: Boolean(product.featured),
      variants: product.variants.slice(0, 8),
      sizes: product.sizes.slice(0, 12),
      sizeLabel: product.sizeLabel.trim().slice(0, 40),
      specs: product.specs.slice(0, 12),
      customOptions: product.customOptions.slice(0, 10),
      updatedAt: serverTimestamp(),
    };
    if (product.shortTag?.trim()) {
      payload.shortTag = product.shortTag.trim().slice(0, 40);
    }

    try {
      await setDoc(doc(db, 'products', safeId), payload);
      const saved: Product = {
        ...product,
        id: safeId,
        shortTag: payload.shortTag as string | undefined,
      };
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === safeId);
        return exists ? prev.map((p) => (p.id === safeId ? saved : p)) : [saved, ...prev];
      });
      setCloudProductsCount((c) => Math.max(c, products.length));
      showToast(`Saved ${saved.name}`, 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `products/${safeId}`);
    }
  };

  const deleteProductFromCloud = async (productId: string) => {
    if (!isOwner) return;
    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Silhouette removed from portfolio');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
    }
  };

  const updateInquiryInCloud = async (
    inquiryId: string,
    status: InquiryStatus,
    ownerNote: string,
  ) => {
    if (!isOwner) return;
    try {
      const target = inquiries.find((i) => i.id === inquiryId);
      if (!target) return;
      const cleanNote = ownerNote.trim().slice(0, 500);
      const batch = writeBatch(db);
      const updateFields: Record<string, unknown> = {
        status,
        updatedAt: serverTimestamp(),
      };
      if (cleanNote) updateFields.ownerNote = cleanNote;
      batch.update(doc(db, 'inquiries', inquiryId), updateFields);
      await batch.commit();
      setInquiries((prev) =>
        prev.map((i) =>
          i.id === inquiryId ? { ...i, status, ownerNote: cleanNote || i.ownerNote } : i,
        ),
      );
      showToast(`Updated ${inquiryId} to ${status}`, 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
    }
  };

  const deleteInquiryFromCloud = async (inquiryId: string) => {
    if (!isOwner) return;
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId));
      setInquiries((prev) => prev.filter((i) => i.id !== inquiryId));
      showToast(`Deleted inquiry ${inquiryId}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `inquiries/${inquiryId}`);
    }
  };

  const saveStoreSettingsToCloud = async (next: StoreSettings) => {
    if (!isOwner) return;
    const clean: StoreSettings = {
      announcementEnabled: Boolean(next.announcementEnabled),
      announcementText: next.announcementText.trim().slice(0, 180),
      whatsappDisplay: next.whatsappDisplay.trim().slice(0, 30),
      whatsappRaw: next.whatsappRaw.replace(/\D/g, '').slice(0, 20),
      hours: next.hours.trim().slice(0, 80),
      sampleTurnaround: next.sampleTurnaround.trim().slice(0, 80),
    };
    try {
      await setDoc(doc(db, 'storeSettings', 'storefront'), {
        ...clean,
        updatedAt: serverTimestamp(),
      });
      setStoreSettings(clean);
      setAnnouncementDismissed(false);
      showToast('Atelier settings saved live', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'storeSettings/storefront');
    }
  };

  const submitReview = async (input: SubmitReviewInput): Promise<PerformanceReview> => {
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    const id = `REV-${Date.now().toString(36).toUpperCase()}-${rand}`.slice(0, 60);
    const today = new Date().toISOString().slice(0, 10);
    const safeRating = Math.min(5, Math.max(1, Math.round(input.rating)));
    const cleanReview: PerformanceReview = {
      id,
      author: input.author.trim().slice(0, 80),
      company: input.company?.trim().slice(0, 100) || undefined,
      location: input.location.trim().slice(0, 80),
      category: input.category,
      rating: safeRating,
      headline: input.headline.trim().slice(0, 120),
      comment: input.comment.trim().slice(0, 900),
      metricTag: input.metricTag?.trim().slice(0, 60) || undefined,
      createdAt: today,
      verified: false,
      isLive: true,
    };

    const payload: Record<string, unknown> = {
      id: cleanReview.id,
      author: cleanReview.author,
      location: cleanReview.location,
      category: cleanReview.category,
      rating: cleanReview.rating,
      headline: cleanReview.headline,
      comment: cleanReview.comment,
      createdAtStr: today,
      verified: false,
      createdAt: serverTimestamp(),
    };
    if (cleanReview.company) payload.company = cleanReview.company;
    if (cleanReview.metricTag) payload.metricTag = cleanReview.metricTag;

    try {
      await setDoc(doc(db, 'reviews', id), payload);
      setLiveReviews((prev) => [cleanReview, ...prev]);
      showToast('Thank you — your review is now live', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reviews/${id}`);
    }
    return cleanReview;
  };

  const toggleVerifyReviewInCloud = async (reviewId: string, verified: boolean) => {
    if (!isOwner) return;
    try {
      await updateDoc(doc(db, 'reviews', reviewId), { verified });
      setLiveReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, verified } : r)),
      );
      showToast(verified ? 'Review marked verified' : 'Verification removed', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reviews/${reviewId}`);
    }
  };

  const deleteReviewFromCloud = async (reviewId: string) => {
    if (!isOwner) return;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      setLiveReviews((prev) => prev.filter((r) => r.id !== reviewId));
      showToast('Review deleted');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${reviewId}`);
    }
  };

  const scrollToInquiry = (presetCategory?: ProductCategory) => {
    if (presetCategory) setInquiryPresetCategory(presetCategory);
    setSelectedProductId(null);
    setIsQuoteDrawerOpen(false);
    setIsSavedDrawerOpen(false);
    setIsSearchOpen(false);
    document.getElementById('custom-inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const value: StoreContextValue = {
    products,
    cloudProductsCount,
    quoteBrief,
    savedIds,
    inquiries,
    liveReviews,
    designPreferences,
    storeSettings,
    activeCategory,
    searchQuery,
    selectedProductId,
    isQuoteDrawerOpen,
    isSavedDrawerOpen,
    isSearchOpen,
    isSizeGuideOpen,
    sizeGuideTab,
    isOwnerModalOpen,
    announcementVisible: storeSettings.announcementEnabled && !announcementDismissed,
    toasts,
    authReady,
    user,
    isOwner,
    signInWithGoogle,
    signOutUser,
    setActiveCategory,
    setSearchQuery,
    openProduct: (id) => {
      setIsSearchOpen(false);
      setIsSavedDrawerOpen(false);
      setSelectedProductId(id);
    },
    closeProduct: () => setSelectedProductId(null),
    openQuoteDrawer: () => {
      setIsSavedDrawerOpen(false);
      setIsSearchOpen(false);
      setIsQuoteDrawerOpen(true);
    },
    closeQuoteDrawer: () => setIsQuoteDrawerOpen(false),
    openSavedDrawer: () => {
      setIsQuoteDrawerOpen(false);
      setIsSearchOpen(false);
      setIsSavedDrawerOpen(true);
    },
    closeSavedDrawer: () => setIsSavedDrawerOpen(false),
    openSearch: () => {
      setIsQuoteDrawerOpen(false);
      setIsSavedDrawerOpen(false);
      setIsSearchOpen(true);
    },
    closeSearch: () => setIsSearchOpen(false),
    openSizeGuide: (tab = 'shoes') => {
      setSizeGuideTab(tab);
      setIsSearchOpen(false);
      setIsSizeGuideOpen(true);
    },
    closeSizeGuide: () => setIsSizeGuideOpen(false),
    setSizeGuideTab,
    openOwnerModal: () => {
      setIsQuoteDrawerOpen(false);
      setIsSavedDrawerOpen(false);
      setIsSearchOpen(false);
      setIsOwnerModalOpen(true);
    },
    closeOwnerModal: () => setIsOwnerModalOpen(false),
    dismissAnnouncement: () => setAnnouncementDismissed(true),
    scrollToInquiry,
    inquiryPresetCategory,
    clearInquiryPreset: () => setInquiryPresetCategory(null),
    addToQuoteBrief,
    removeFromQuoteBrief,
    clearQuoteBrief,
    setAttachedDesignPreferences: setDesignPreferences,
    toggleSaved,
    submitInquiry,
    refreshInquiries,
    seedPortfolioToCloud,
    saveProductToCloud,
    deleteProductFromCloud,
    updateInquiryInCloud,
    deleteInquiryFromCloud,
    saveStoreSettingsToCloud,
    submitReview,
    toggleVerifyReviewInCloud,
    deleteReviewFromCloud,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
