import { useEffect } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CatalogSection } from './components/CatalogSection';
import { CustomInquirySection } from './components/CustomInquirySection';
import { DesignPreferencesSection } from './components/DesignPreferencesSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OwnerDashboardModal } from './components/OwnerDashboardModal';
import { ProcessSection } from './components/ProcessSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteBriefDrawer } from './components/QuoteBriefDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchOverlay } from './components/SearchOverlay';
import { SizeGuideModal } from './components/SizeGuideModal';
import { ToastContainer } from './components/ToastContainer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider, useStore } from './context/StoreContext';

function LandingContent() {
  const {
    closeProduct,
    closeQuoteDrawer,
    closeSavedDrawer,
    closeSearch,
    closeSizeGuide,
    closeOwnerModal,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProduct();
        closeQuoteDrawer();
        closeSavedDrawer();
        closeSearch();
        closeSizeGuide();
        closeOwnerModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    closeProduct,
    closeQuoteDrawer,
    closeSavedDrawer,
    closeSearch,
    closeSizeGuide,
    closeOwnerModal,
  ]);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#161513] flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CapabilitiesSection />
        <CatalogSection />
        <ProcessSection />
        <ReviewsSection />
        <DesignPreferencesSection />
        <CustomInquirySection />
      </main>
      <Footer />

      <SearchOverlay />
      <ProductDetailModal />
      <SizeGuideModal />
      <WishlistDrawer />
      <QuoteBriefDrawer />
      <OwnerDashboardModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <LandingContent />
      </StoreProvider>
    </ErrorBoundary>
  );
}
