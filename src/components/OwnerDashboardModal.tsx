import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  CloudUpload,
  ExternalLink,
  Layers,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  PackageCheck,
  Pencil,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { OWNER_EMAIL } from '../lib/firebase';
import { useStore } from '../context/StoreContext';
import type {
  InquiryStatus,
  Product,
  ProductCategory,
  QuoteInquiry,
  StoreSettings,
} from '../types/store';
import { formatShortDate } from '../utils/format';
import { SmartImage } from './SmartImage';

type OwnerTab = 'overview' | 'inquiries' | 'portfolio' | 'reviews' | 'settings';

const STATUS_OPTIONS: InquiryStatus[] = [
  'new',
  'sampling',
  'quoted',
  'production',
  'closed',
];

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'bg-[#8C6D46]/12 text-[#6B5030] border-[#8C6D46]/30',
  sampling: 'bg-[#F2F0EC] text-[#161513] border-[#D4CEC4]',
  quoted: 'bg-[#E9EFEA] text-[#28422E] border-[#C5D5C8]',
  production: 'bg-[#161513] text-[#FAF9F7] border-[#161513]',
  closed: 'bg-[#F2F0EC] text-[#625E56] border-[#E2DDD5]',
};

const STUDIO_IMAGES = [
  { label: 'Court Sneaker', path: '/src/assets/images/shoe_essential_court_1798516837283.jpg' },
  { label: 'Suede Runner', path: '/src/assets/images/shoe_horizon_runner_1798516837038.jpg' },
  { label: 'Chelsea Boot', path: '/src/assets/images/shoe_atelier_chelsea_1798516836841.jpg' },
  { label: 'Dress Watch', path: '/src/assets/images/watch_meridian_leather_1798516838323.jpg' },
  { label: 'Field Watch', path: '/src/assets/images/watch_classic_field_1798516837731.jpg' },
  { label: 'Chronograph', path: '/src/assets/images/watch_sovereign_chronograph_1798516838566.jpg' },
  { label: 'Wallet & Card', path: '/src/assets/images/leather_folio_cardholder_1798522586614.jpg' },
  { label: 'Belt & Roll', path: '/src/assets/images/leather_belt_watchroll_1798522586625.jpg' },
];

function createEmptyProduct(): Product {
  return {
    id: '',
    name: '',
    category: 'shoes',
    shortTag: 'OEM Base',
    subtitle: '',
    description: '',
    material: '',
    moqLabel: 'MOQ 30 pairs',
    leadTime: '3–5 weeks bulk',
    image: STUDIO_IMAGES[0].path,
    featured: true,
    variants: [{ name: 'Obsidian', hex: '#232220' }],
    sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    sizeLabel: 'Size Run',
    specs: [
      { label: 'Service Model', value: 'OEM / ODM Private Label' },
      { label: 'Branding', value: 'Custom logo deboss & packaging' },
    ],
    customOptions: [
      'Blind-debossed or foil brand mark',
      'Custom Pantone material selection',
    ],
  };
}

function InquiryRow({
  inquiry,
  onSave,
  onDelete,
}: {
  inquiry: QuoteInquiry;
  onSave: (id: string, status: InquiryStatus, note: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [status, setStatus] = useState<InquiryStatus>(inquiry.status);
  const [note, setNote] = useState(inquiry.ownerNote ?? '');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setStatus(inquiry.status);
    setNote(inquiry.ownerNote ?? '');
  }, [inquiry.status, inquiry.ownerNote]);

  const dirty = status !== inquiry.status || note.trim() !== (inquiry.ownerNote ?? '').trim();
  const cleanPhone = inquiry.phone.replace(/\D/g, '');
  const waNumber = cleanPhone.startsWith('0')
    ? `92${cleanPhone.slice(1)}`
    : cleanPhone || '923408958010';
  const waMessage = encodeURIComponent(
    `Assalam-o-Alaikum ${inquiry.contactName}, this is Sip Sup Atelier regarding your custom quote brief ${inquiry.id} (${inquiry.serviceType.toUpperCase()} · ${inquiry.quantityTier}).`,
  );
  const mailSubject = encodeURIComponent(`Sip Sup Tailored Quote — ${inquiry.id}`);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(inquiry.id, status, note);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(inquiry.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="border border-[#E2DDD5] bg-white p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-medium tracking-wider text-[#161513] tabular-nums">
              {inquiry.id}
            </span>
            <span
              className={`border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${STATUS_STYLES[inquiry.status]}`}
            >
              {inquiry.status}
            </span>
            <span className="border border-[#E2DDD5] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#625E56]">
              {inquiry.serviceType}
            </span>
            <span className="text-xs text-[#625E56]">
              {inquiry.createdAt ? formatShortDate(inquiry.createdAt) : 'Recent'}
            </span>
          </div>
          <h4 className="mt-2 font-serif text-xl font-medium text-[#161513]">
            {inquiry.contactName}
            {inquiry.companyName ? (
              <span className="text-[#625E56] font-normal"> · {inquiry.companyName}</span>
            ) : null}
          </h4>
          <p className="text-xs text-[#625E56] mt-0.5">
            {inquiry.email} · {inquiry.phone} · {inquiry.countryCity}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`https://wa.me/${waNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#161513] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#161513] hover:bg-[#161513] hover:text-[#FAF9F7] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
          <a
            href={`mailto:${inquiry.email}?subject=${mailSubject}`}
            className="inline-flex items-center gap-1.5 border border-[#E2DDD5] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#161513] hover:border-[#161513] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 border-y border-[#F2F0EC] py-3 text-xs">
        <div>
          <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56]">Categories</p>
          <p className="mt-1 font-medium text-[#161513] capitalize">
            {inquiry.categories.join(', ')}
          </p>
        </div>
        <div>
          <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56]">Estimated Volume</p>
          <p className="mt-1 font-medium text-[#161513]">{inquiry.quantityTier || '—'}</p>
        </div>
        <div>
          <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56]">Target Timeline</p>
          <p className="mt-1 font-medium text-[#161513]">{inquiry.timeline || '—'}</p>
        </div>
      </div>

      {inquiry.brandingNeeds.length > 0 && (
        <div>
          <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56] mb-1.5">
            Branding &amp; Finish Requests
          </p>
          <div className="flex flex-wrap gap-1.5">
            {inquiry.brandingNeeds.map((need) => (
              <span
                key={need}
                className="border border-[#E2DDD5] bg-[#FAF9F7] px-2 py-0.5 text-[11px] text-[#161513]"
              >
                {need}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56] mb-1">
          Project Brief
        </p>
        <p className="text-sm leading-relaxed text-[#161513] whitespace-pre-line">
          {inquiry.brief}
        </p>
      </div>

      {inquiry.designPreferences && (
        <div className="border border-[#8C6D46]/30 bg-[#FAF9F7] p-3.5 space-y-2 text-xs">
          <p className="uppercase tracking-[0.14em] text-[10px] font-semibold text-[#8C6D46]">
            Design, Fabric &amp; Customer Preferences
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 text-[#625E56]">
            <p>
              <span className="text-[#161513] font-medium">Dress Type:</span>{' '}
              {inquiry.designPreferences.dressType}
            </p>
            <p>
              <span className="text-[#161513] font-medium">Fabric:</span>{' '}
              {inquiry.designPreferences.fabricChoice}
            </p>
            <p>
              <span className="text-[#161513] font-medium">Occasion:</span>{' '}
              {inquiry.designPreferences.occasion}
            </p>
            <p>
              <span className="text-[#161513] font-medium">Palette:</span>{' '}
              {inquiry.designPreferences.colorPalette}
            </p>
            <p>
              <span className="text-[#161513] font-medium">Colors:</span>{' '}
              {inquiry.designPreferences.selectedColors?.join(', ')}
              {inquiry.designPreferences.customColorHex
                ? ` (${inquiry.designPreferences.customColorHex})`
                : ''}
            </p>
            <p>
              <span className="text-[#161513] font-medium">Size / Fit:</span>{' '}
              {inquiry.designPreferences.size} · {inquiry.designPreferences.fit}
            </p>
          </div>
          {inquiry.designPreferences.embellishments?.length > 0 && (
            <p className="text-[#625E56]">
              <span className="text-[#161513] font-medium">Embellishments:</span>{' '}
              {inquiry.designPreferences.embellishments.join(', ')}
            </p>
          )}
          {(inquiry.designPreferences.embellishmentNote ||
            inquiry.designPreferences.measurementNote) && (
            <p className="text-[#8C6D46]">
              {[
                inquiry.designPreferences.embellishmentNote,
                inquiry.designPreferences.measurementNote,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </div>
      )}

      {inquiry.selectedItems.length > 0 && (
        <div className="space-y-2">
          <p className="uppercase tracking-[0.12em] text-[10px] text-[#625E56]">
            Attached Reference Silhouettes ({inquiry.selectedItems.length})
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {inquiry.selectedItems.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-3 border border-[#E2DDD5] bg-[#FAF9F7] p-2"
              >
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  category={item.category}
                  watermarkSize="sm"
                  className="w-14 h-12 shrink-0 object-cover"
                />
                <div className="min-w-0 text-xs">
                  <p className="font-medium text-[#161513] truncate">{item.name}</p>
                  <p className="text-[#625E56] truncate">
                    {item.variantName} · {item.specChoice} · {item.estimatedUnits}
                  </p>
                  {item.customizationNote && (
                    <p className="text-[#8C6D46] truncate mt-0.5">{item.customizationNote}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-[#F2F0EC] flex flex-col lg:flex-row gap-3 lg:items-end">
        <div className="w-full lg:w-44 shrink-0">
          <label className="block uppercase tracking-[0.12em] text-[10px] text-[#625E56] mb-1">
            Stage
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as InquiryStatus)}
            className="w-full border border-[#D4CEC4] bg-[#FAF9F7] px-2.5 py-2 text-xs uppercase tracking-[0.1em] text-[#161513] focus:outline-none focus:border-[#161513]"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block uppercase tracking-[0.12em] text-[10px] text-[#625E56] mb-1">
            Internal Quote Note
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Sample costing, fabric swatch status, quoted MOQ tier..."
            className="w-full border border-[#D4CEC4] bg-[#FAF9F7] px-3 py-2 text-xs text-[#161513] placeholder:text-[#9C958A] focus:outline-none focus:border-[#161513]"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={saving || !dirty}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-1.5 bg-[#161513] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F7] hover:bg-[#2F2C27] disabled:opacity-40 transition-colors cursor-pointer"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            Save
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={() => void handleDelete()}
            title="Delete inquiry"
            className="inline-flex items-center justify-center border border-[#E2DDD5] p-2 text-[#625E56] hover:border-red-700 hover:text-red-700 disabled:opacity-40 transition-colors cursor-pointer"
          >
            {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function OwnerDashboardModal() {
  const {
    isOwnerModalOpen,
    closeOwnerModal,
    authReady,
    user,
    isOwner,
    signInWithGoogle,
    signOutUser,
    products,
    cloudProductsCount,
    inquiries,
    liveReviews,
    storeSettings,
    refreshInquiries,
    seedPortfolioToCloud,
    saveProductToCloud,
    deleteProductFromCloud,
    updateInquiryInCloud,
    deleteInquiryFromCloud,
    saveStoreSettingsToCloud,
    toggleVerifyReviewInCloud,
    deleteReviewFromCloud,
  } = useStore();

  const [activeTab, setActiveTab] = useState<OwnerTab>('overview');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | InquiryStatus>('all');
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | ProductCategory>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [sizesText, setSizesText] = useState('');
  const [variantsText, setVariantsText] = useState('');
  const [specsText, setSpecsText] = useState('');
  const [customOptionsText, setCustomOptionsText] = useState('');
  const [savingProduct, setSavingProduct] = useState(false);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState<StoreSettings>(storeSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setSettingsDraft(storeSettings);
  }, [storeSettings]);

  if (!isOwnerModalOpen) return null;

  const filteredInquiries =
    inquiryFilter === 'all'
      ? inquiries
      : inquiries.filter((i) => i.status === inquiryFilter);

  const filteredProducts =
    portfolioFilter === 'all'
      ? products
      : products.filter((p) => p.category === portfolioFilter);

  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const activeCount = inquiries.filter(
    (i) => i.status === 'sampling' || i.status === 'quoted' || i.status === 'production',
  ).length;

  const openEditor = (product?: Product) => {
    const target = product ? { ...product } : createEmptyProduct();
    setEditingProduct(target);
    setSizesText(target.sizes.join(', '));
    setVariantsText(target.variants.map((v) => `${v.name}:${v.hex}`).join('\n'));
    setSpecsText(target.specs.map((s) => `${s.label}: ${s.value}`).join('\n'));
    setCustomOptionsText(target.customOptions.join('\n'));
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedPortfolioToCloud();
    } finally {
      setSeeding(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshInquiries();
    } finally {
      setRefreshing(false);
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const sizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const variants = variantsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, hex] = line.split(':');
        return {
          name: (name ?? '').trim() || 'Standard',
          hex: (hex ?? '').trim().startsWith('#') ? (hex ?? '').trim() : '#232220',
        };
      });

    const specs = specsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Detail', value: line };
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim(),
        };
      });

    const customOptions = customOptionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    setSavingProduct(true);
    try {
      await saveProductToCloud({
        ...editingProduct,
        sizes: sizes.length > 0 ? sizes : ['Standard'],
        variants: variants.length > 0 ? variants : [{ name: 'Obsidian', hex: '#232220' }],
        specs,
        customOptions,
      });
      setEditingProduct(null);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await saveStoreSettingsToCloud(settingsDraft);
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/65 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sip Sup Owner Control Panel"
    >
      <div className="absolute inset-0" onClick={closeOwnerModal} />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-[#FAF9F7] border border-[#E2DDD5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2DDD5] bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#161513] text-[#161513]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C6D46]">
                Private Atelier Console
              </p>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#161513] leading-none">
                Owner Control Panel
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center gap-1.5 border border-[#E2DDD5] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#625E56] hover:border-[#161513] hover:text-[#161513] transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={closeOwnerModal}
              aria-label="Close owner console"
              className="p-2 text-[#625E56] hover:text-[#161513] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!authReady ? (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-[#625E56]">
            <Loader2 className="h-6 w-6 animate-spin text-[#8C6D46]" />
            <p className="text-xs uppercase tracking-[0.16em]">Verifying atelier session…</p>
          </div>
        ) : !user ? (
          <div className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center border border-[#D4CEC4] bg-white text-[#8C6D46] mb-5">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-3xl font-medium text-[#161513]">
              Owner Sign-In
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#625E56]">
              Sign in with the authorized Sip Sup Google account to review incoming OEM/ODM
              quote inquiries, publish bespoke silhouettes, and manage atelier contact details.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="mt-7 inline-flex items-center gap-2.5 bg-[#161513] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF9F7] hover:bg-[#2F2C27] transition-colors cursor-pointer"
            >
              Continue with Google
            </button>
            <p className="mt-4 text-[11px] text-[#625E56]">
              Authorized: <span className="font-medium text-[#161513]">{OWNER_EMAIL}</span>
            </p>
          </div>
        ) : !isOwner ? (
          <div className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
            <h3 className="font-serif text-3xl font-medium text-[#161513]">
              Access Restricted
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#625E56]">
              Signed in as <span className="font-medium text-[#161513]">{user.email}</span>.
              Only the verified atelier owner account ({OWNER_EMAIL}) can manage inquiries and
              portfolio listings.
            </p>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="mt-7 border border-[#161513] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#161513] hover:bg-[#161513] hover:text-[#FAF9F7] transition-colors cursor-pointer"
            >
              Sign Out &amp; Switch Account
            </button>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto border-b border-[#E2DDD5] bg-white px-5 sm:px-7">
              {(
                [
                  { id: 'overview', label: 'Overview', icon: PackageCheck },
                  { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Mail },
                  { id: 'portfolio', label: `Portfolio (${products.length})`, icon: Layers },
                  { id: 'reviews', label: `Reviews (${911 + liveReviews.length})`, icon: Star },
                  { id: 'settings', label: 'Settings', icon: Settings },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#161513] text-[#161513]'
                        : 'border-transparent text-[#625E56] hover:text-[#161513]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {cloudProductsCount === 0 && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#8C6D46]/40 bg-[#F2EFE8] p-5">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C6D46]">
                          Cloud Sync Recommended
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-medium text-[#161513]">
                          Publish Initial OEM/ODM Portfolio
                        </h3>
                        <p className="mt-1 text-xs text-[#625E56] max-w-xl">
                          Seed all 8 bespoke silhouettes (footwear, watches, and leather goods)
                          plus atelier settings into your live database so you can edit or expand
                          them anytime.
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={seeding}
                        onClick={() => void handleSeed()}
                        className="inline-flex shrink-0 items-center gap-2 bg-[#161513] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF9F7] hover:bg-[#2F2C27] disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        {seeding ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <CloudUpload className="h-3.5 w-3.5" />
                        )}
                        Publish Initial Portfolio
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="border border-[#E2DDD5] bg-white p-5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#625E56]">
                        Total Inquiries
                      </p>
                      <p className="mt-2 font-serif text-4xl font-medium text-[#161513] tabular-nums">
                        {inquiries.length}
                      </p>
                    </div>
                    <div className="border border-[#E2DDD5] bg-white p-5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C6D46]">
                        New Briefs
                      </p>
                      <p className="mt-2 font-serif text-4xl font-medium text-[#161513] tabular-nums">
                        {newCount}
                      </p>
                    </div>
                    <div className="border border-[#E2DDD5] bg-white p-5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#625E56]">
                        Sampling / Quoted
                      </p>
                      <p className="mt-2 font-serif text-4xl font-medium text-[#161513] tabular-nums">
                        {activeCount}
                      </p>
                    </div>
                    <div className="border border-[#E2DDD5] bg-white p-5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#625E56]">
                        Portfolio Platforms
                      </p>
                      <p className="mt-2 font-serif text-4xl font-medium text-[#161513] tabular-nums">
                        {products.length}
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#E2DDD5] bg-white">
                    <div className="flex items-center justify-between border-b border-[#F2F0EC] px-5 py-3.5">
                      <h3 className="font-serif text-xl font-medium text-[#161513]">
                        Recent Quote Briefs
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('inquiries')}
                        className="text-[11px] uppercase tracking-[0.16em] text-[#8C6D46] hover:text-[#161513] transition-colors cursor-pointer"
                      >
                        View All
                      </button>
                    </div>
                    {inquiries.length === 0 ? (
                      <p className="px-5 py-10 text-center text-sm text-[#625E56]">
                        No custom quote inquiries received yet. Briefs submitted on the landing
                        page will appear here immediately.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#F2F0EC]">
                        {inquiries.slice(0, 4).map((inq) => (
                          <div
                            key={inq.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5 text-sm"
                          >
                            <div>
                              <span className="font-mono text-xs text-[#625E56] mr-2">
                                {inq.id}
                              </span>
                              <span className="font-medium text-[#161513]">
                                {inq.contactName}
                              </span>
                              {inq.companyName && (
                                <span className="text-[#625E56]"> · {inq.companyName}</span>
                              )}
                              <p className="text-xs text-[#625E56] mt-0.5 capitalize">
                                {inq.serviceType} · {inq.categories.join(', ')} ·{' '}
                                {inq.quantityTier}
                              </p>
                            </div>
                            <span
                              className={`self-start sm:self-center border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${STATUS_STYLES[inq.status]}`}
                            >
                              {inq.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'inquiries' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(['all', ...STATUS_OPTIONS] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setInquiryFilter(status)}
                          className={`border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                            inquiryFilter === status
                              ? 'border-[#161513] bg-[#161513] text-[#FAF9F7]'
                              : 'border-[#E2DDD5] bg-white text-[#625E56] hover:border-[#161513] hover:text-[#161513]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={refreshing}
                      onClick={() => void handleRefresh()}
                      className="inline-flex self-start items-center gap-1.5 border border-[#E2DDD5] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#161513] hover:border-[#161513] transition-colors cursor-pointer"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                      Refresh
                    </button>
                  </div>

                  {filteredInquiries.length === 0 ? (
                    <div className="border border-[#E2DDD5] bg-white py-16 text-center text-sm text-[#625E56]">
                      No inquiries match this filter.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredInquiries.map((inquiry) => (
                        <InquiryRow
                          key={inquiry.id}
                          inquiry={inquiry}
                          onSave={updateInquiryInCloud}
                          onDelete={deleteInquiryFromCloud}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(['all', 'shoes', 'watches', 'leather'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setPortfolioFilter(cat)}
                          className={`border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                            portfolioFilter === cat
                              ? 'border-[#161513] bg-[#161513] text-[#FAF9F7]'
                              : 'border-[#E2DDD5] bg-white text-[#625E56] hover:border-[#161513] hover:text-[#161513]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={seeding}
                        onClick={() => void handleSeed()}
                        className="inline-flex items-center gap-1.5 border border-[#E2DDD5] bg-white px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-[#161513] hover:border-[#161513] disabled:opacity-50 transition-colors cursor-pointer"
                      >
                        {seeding ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <CloudUpload className="h-3.5 w-3.5" />
                        )}
                        Sync Default 8
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditor()}
                        className="inline-flex items-center gap-1.5 bg-[#161513] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF9F7] hover:bg-[#2F2C27] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Silhouette
                      </button>
                    </div>
                  </div>

                  {editingProduct && (
                    <form
                      onSubmit={(e) => void handleSaveProduct(e)}
                      className="border border-[#161513] bg-white p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-[#F2F0EC] pb-3">
                        <h3 className="font-serif text-xl font-medium text-[#161513]">
                          {editingProduct.id ? 'Edit Silhouette' : 'New OEM/ODM Silhouette'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="text-xs uppercase tracking-[0.14em] text-[#625E56] hover:text-[#161513] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Name *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.name}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, name: e.target.value })
                            }
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Category *
                          </label>
                          <select
                            value={editingProduct.category}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                category: e.target.value as ProductCategory,
                              })
                            }
                            className="w-full border border-[#D4CEC4] bg-white px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          >
                            <option value="shoes">Footwear</option>
                            <option value="watches">Watches</option>
                            <option value="leather">Leather Accessories</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Short Badge Tag
                          </label>
                          <input
                            type="text"
                            value={editingProduct.shortTag ?? ''}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, shortTag: e.target.value })
                            }
                            placeholder="OEM Base / Private Label"
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            MOQ Label *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.moqLabel}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, moqLabel: e.target.value })
                            }
                            placeholder="MOQ 30 pairs"
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Bulk Lead Time *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.leadTime}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, leadTime: e.target.value })
                            }
                            placeholder="4–6 weeks bulk"
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Primary Material *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.material}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, material: e.target.value })
                            }
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Subtitle *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.subtitle}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, subtitle: e.target.value })
                            }
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Image Path / URL *
                          </label>
                          <input
                            required
                            type="text"
                            value={editingProduct.image}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, image: e.target.value })
                            }
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-xs text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {STUDIO_IMAGES.map((img) => (
                              <button
                                key={img.path}
                                type="button"
                                onClick={() =>
                                  setEditingProduct({ ...editingProduct, image: img.path })
                                }
                                className={`border px-1.5 py-0.5 text-[10px] cursor-pointer ${
                                  editingProduct.image === img.path
                                    ? 'border-[#161513] bg-[#161513] text-[#FAF9F7]'
                                    : 'border-[#E2DDD5] text-[#625E56] hover:border-[#161513]'
                                }`}
                              >
                                {img.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                          Description *
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={editingProduct.description}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              description: e.target.value,
                            })
                          }
                          className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Spec Choice Label
                          </label>
                          <input
                            type="text"
                            value={editingProduct.sizeLabel}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, sizeLabel: e.target.value })
                            }
                            placeholder="Size Run / Case Size / Format"
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Options (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={sizesText}
                            onChange={(e) => setSizesText(e.target.value)}
                            placeholder="EU 40, EU 41, EU 42"
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Finishes (one per line: Name:#hex)
                          </label>
                          <textarea
                            rows={3}
                            value={variantsText}
                            onChange={(e) => setVariantsText(e.target.value)}
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-xs font-mono text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Specs (one per line: Label: Value)
                          </label>
                          <textarea
                            rows={3}
                            value={specsText}
                            onChange={(e) => setSpecsText(e.target.value)}
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-xs text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-[#625E56] mb-1">
                            Custom Options (one per line)
                          </label>
                          <textarea
                            rows={3}
                            value={customOptionsText}
                            onChange={(e) => setCustomOptionsText(e.target.value)}
                            className="w-full border border-[#D4CEC4] px-3 py-2 text-xs text-[#161513] focus:outline-none focus:border-[#161513]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <label className="inline-flex items-center gap-2 text-xs text-[#161513] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingProduct.featured}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                featured: e.target.checked,
                              })
                            }
                          />
                          Featured in portfolio showcase
                        </label>
                        <button
                          type="submit"
                          disabled={savingProduct}
                          className="inline-flex items-center gap-2 bg-[#161513] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF9F7] hover:bg-[#2F2C27] disabled:opacity-50 cursor-pointer"
                        >
                          {savingProduct && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                          Save Silhouette
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex gap-3.5 border border-[#E2DDD5] bg-white p-3.5"
                      >
                        <SmartImage
                          src={product.image}
                          alt={product.name}
                          category={product.category}
                          watermarkSize="sm"
                          className="h-20 w-24 shrink-0 object-cover"
                        />
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] uppercase tracking-[0.14em] text-[#8C6D46]">
                                {product.category}
                              </span>
                              <span className="text-[10px] uppercase tracking-[0.12em] text-[#625E56]">
                                {product.moqLabel}
                              </span>
                            </div>
                            <h4 className="mt-0.5 font-serif text-lg font-medium text-[#161513] truncate">
                              {product.name}
                            </h4>
                            <p className="text-xs text-[#625E56] truncate">{product.leadTime}</p>
                          </div>

                          <div className="mt-2 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openEditor(product)}
                              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#161513] hover:text-[#8C6D46] cursor-pointer"
                            >
                              <Pencil className="h-3 w-3" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteProductFromCloud(product.id)}
                              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#625E56] hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-5">
                  <div className="border border-[#E2DDD5] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8C6D46]">
                        Client Feedback Moderation
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#161513]">
                        {(911 + liveReviews.length).toLocaleString()} Total Reviews
                      </h3>
                      <p className="text-xs text-[#625E56] mt-0.5">
                        911 archived partner reviews plus{' '}
                        <span className="font-medium text-[#161513]">{liveReviews.length}</span>{' '}
                        live submissions from visitors.
                      </p>
                    </div>
                  </div>

                  {liveReviews.length === 0 ? (
                    <div className="border border-[#E2DDD5] bg-white py-14 px-6 text-center text-sm text-[#625E56]">
                      No new visitor-submitted reviews awaiting moderation yet. Live comments posted
                      in the Reviews section will appear here immediately.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {liveReviews.map((review) => (
                        <div
                          key={review.id}
                          className="border border-[#E2DDD5] bg-white p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-medium text-[#8C6D46]">
                                {'★'.repeat(review.rating)}
                              </span>
                              <span className="uppercase tracking-[0.12em] text-[10px] text-[#625E56]">
                                {review.category}
                              </span>
                              {review.verified && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#28422E]">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Verified
                                </span>
                              )}
                              <span className="text-[#625E56]">{review.createdAt}</span>
                            </div>
                            <h4 className="font-serif text-lg font-medium text-[#161513]">
                              “{review.headline}”
                            </h4>
                            <p className="text-sm text-[#625E56] leading-relaxed">
                              {review.comment}
                            </p>
                            <p className="text-xs text-[#161513]">
                              {review.author}
                              {review.company ? ` · ${review.company}` : ''} — {review.location}
                            </p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                void toggleVerifyReviewInCloud(review.id, !review.verified)
                              }
                              className="border border-[#161513] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#161513] hover:bg-[#161513] hover:text-[#FAF9F7] transition-colors cursor-pointer"
                            >
                              {review.verified ? 'Unverify' : 'Mark Verified'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteReviewFromCloud(review.id)}
                              className="inline-flex items-center gap-1 border border-[#E2DDD5] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#625E56] hover:border-red-700 hover:text-red-700 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <form
                  onSubmit={(e) => void handleSaveSettings(e)}
                  className="max-w-2xl space-y-5 border border-[#E2DDD5] bg-white p-6"
                >
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#161513]">
                      Atelier Settings
                    </h3>
                    <p className="mt-1 text-xs text-[#625E56]">
                      Changes apply immediately across the public landing page and WhatsApp links.
                    </p>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm text-[#161513] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settingsDraft.announcementEnabled}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          announcementEnabled: e.target.checked,
                        })
                      }
                    />
                    Show top announcement banner
                  </label>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] text-[#625E56] mb-1.5">
                      Announcement Text
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.announcementText}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          announcementText: e.target.value,
                        })
                      }
                      className="w-full border border-[#D4CEC4] px-3 py-2.5 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#625E56] mb-1.5">
                        WhatsApp Display Number
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.whatsappDisplay}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            whatsappDisplay: e.target.value,
                          })
                        }
                        className="w-full border border-[#D4CEC4] px-3 py-2.5 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#625E56] mb-1.5">
                        WhatsApp International Digits
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.whatsappRaw}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            whatsappRaw: e.target.value,
                          })
                        }
                        placeholder="923408958010"
                        className="w-full border border-[#D4CEC4] px-3 py-2.5 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#625E56] mb-1.5">
                        Atelier Hours
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.hours}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, hours: e.target.value })
                        }
                        className="w-full border border-[#D4CEC4] px-3 py-2.5 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#625E56] mb-1.5">
                        Sample Turnaround Copy
                      </label>
                      <input
                        type="text"
                        value={settingsDraft.sampleTurnaround}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            sampleTurnaround: e.target.value,
                          })
                        }
                        placeholder="10–18 days for prototypes"
                        className="w-full border border-[#D4CEC4] px-3 py-2.5 text-sm text-[#161513] focus:outline-none focus:border-[#161513]"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="inline-flex items-center gap-2 bg-[#161513] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF9F7] hover:bg-[#2F2C27] disabled:opacity-50 cursor-pointer"
                    >
                      {savingSettings && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      Save Atelier Settings
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
