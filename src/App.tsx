import React, { useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { WishlistProvider } from './context/WishlistContext';
import { ShopifyCartProvider } from './context/ShopifyCartContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { FilterSidebar } from './components/FilterSidebar';
import { ActiveFilters } from './components/ActiveFilters';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { ApiInspectorModal } from './components/ApiInspectorModal';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import { MOCK_PRODUCTS, MOCK_COLLECTIONS } from './data/mockCatalog';
import { Product, Collection, FilterState } from './types/shopify';
import { RotateCcw, FilterX } from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  category: 'all',
  priceRange: [0, 1000],
  availability: 'all',
  colors: [],
  sizes: [],
  sortBy: 'featured',
};

function StorefrontApp() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [collections, setCollections] = useState<Collection[]>(MOCK_COLLECTIONS);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isApiInspectorOpen, setIsApiInspectorOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{
    isOpen: boolean;
    url: string;
    isLive: boolean;
  }>({
    isOpen: false,
    url: '',
    isLive: false,
  });
  const [isShopifyConnected, setIsShopifyConnected] = useState(false);

  // Fetch live or initial catalog
  const loadCatalog = async () => {
    try {
      const [prodRes, colRes, statusRes] = await Promise.all([
        fetch('/api/shopify/products').then((r) => r.json()).catch(() => null),
        fetch('/api/shopify/collections').then((r) => r.json()).catch(() => null),
        fetch('/api/shopify/status').then((r) => r.json()).catch(() => null),
      ]);

      if (prodRes?.products) setProducts(prodRes.products);
      if (colRes?.collections) setCollections(colRes.collections);
      if (statusRes?.isCustomConfigured) setIsShopifyConnected(true);
    } catch (err) {
      console.warn('[Catalog fallback to built-in dataset]:', err);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  // Filter & Sort Products in Real Time without page reload
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter
    if (filters.category !== 'all') {
      result = result.filter((p) => p.category === filters.category);
    }

    // 2. Search Query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 3. Max Price Range
    if (filters.priceRange[1] < 1000) {
      result = result.filter(
        (p) =>
          parseFloat(p.priceRange.minVariantPrice.amount) <= filters.priceRange[1]
      );
    }

    // 4. Availability
    if (filters.availability === 'in-stock') {
      result = result.filter((p) => p.availableForSale);
    } else if (filters.availability === 'sale') {
      result = result.filter((p) => {
        const comparePrice = p.compareAtPriceRange
          ? parseFloat(p.compareAtPriceRange.minVariantPrice.amount)
          : null;
        const currentPrice = parseFloat(p.priceRange.minVariantPrice.amount);
        return comparePrice && comparePrice > currentPrice;
      });
    }

    // 5. Color options filter
    if (filters.colors.length > 0) {
      result = result.filter((p) => {
        const colorOpt = p.options.find((o) =>
          ['Color', 'Colour', 'Frame Finish', 'Glaze Tone', 'Strap Material'].includes(o.name)
        );
        if (!colorOpt) return false;
        return colorOpt.values.some((val) => filters.colors.includes(val));
      });
    }

    // 6. Size options filter
    if (filters.sizes.length > 0) {
      result = result.filter((p) => {
        const sizeOpt = p.options.find((o) => o.name === 'Size');
        if (!sizeOpt) return false;
        return sizeOpt.values.some((val) => filters.sizes.includes(val));
      });
    }

    // 7. Sorting
    if (filters.sortBy === 'price-asc') {
      result.sort(
        (a, b) =>
          parseFloat(a.priceRange.minVariantPrice.amount) -
          parseFloat(b.priceRange.minVariantPrice.amount)
      );
    } else if (filters.sortBy === 'price-desc') {
      result.sort(
        (a, b) =>
          parseFloat(b.priceRange.minVariantPrice.amount) -
          parseFloat(a.priceRange.minVariantPrice.amount)
      );
    } else if (filters.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'newest') {
      result.sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0));
    }

    return result;
  }, [products, filters]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleOpenCheckoutModal = (url: string, isLive: boolean) => {
    setCheckoutData({
      isOpen: true,
      url,
      isLive,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar
        onOpenApiInspector={() => setIsApiInspectorOpen(true)}
        isShopifyConnected={isShopifyConnected}
      />

      {/* 2. Sticky Header */}
      <Header
        collections={collections}
        activeCategory={filters.category}
        onSelectCategory={(cat) => handleFilterChange({ category: cat })}
        searchQuery={filters.searchQuery}
        onSearchChange={(q) => handleFilterChange({ searchQuery: q })}
        onOpenWishlistModal={() => setIsWishlistOpen(true)}
        onToggleFilterSidebar={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
      />

      {/* 3. Main Hero Banner in Professional Polish */}
      <main className="flex-1">
        <HeroBanner
          onExploreClick={() => {
            const catalogEl = document.getElementById('catalog-section');
            if (catalogEl) {
              catalogEl.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onFilterBadgeClick={(badge) => {
            handleFilterChange({ searchQuery: badge });
            const catalogEl = document.getElementById('catalog-section');
            if (catalogEl) {
              catalogEl.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />

        {/* 4. Catalog & Grid Section */}
        <section
          id="catalog-section"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
        >
          {/* Active Filters Bar & Sorter */}
          <ActiveFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            totalProducts={filteredProducts.length}
            onToggleMobileFilters={() => setIsMobileFiltersOpen(true)}
          />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            {/* Desktop Filter Sidebar */}
            <div className="hidden lg:block">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                collections={collections}
                totalMatches={filteredProducts.length}
              />
            </div>

            {/* Products Grid */}
            <div className="flex-1 w-full">
              {filteredProducts.length === 0 ? (
                <div
                  id="empty-catalog-state"
                  className="py-20 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center flex flex-col items-center justify-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-xs text-slate-400">
                    <FilterX className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                      No matching products found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-sm">
                      We couldn&apos;t find any items matching your selected criteria. Try resetting your filters or modifying search terms.
                    </p>
                  </div>
                  <button
                    id="btn-empty-catalog-reset"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold shadow-md hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Filters</span>
                  </button>
                </div>
              ) : (
                <div
                  id="products-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelectProduct={(p) => setSelectedProduct(p)}
                      onQuickView={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 5. Mobile Filter Sidebar Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 max-w-full flex pr-10">
            <div className="w-screen max-w-xs bg-white dark:bg-slate-900 p-6 overflow-y-auto shadow-2xl border-r border-slate-100 dark:border-slate-800 flex flex-col justify-between">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                collections={collections}
                totalMatches={filteredProducts.length}
              />
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="mt-6 w-full py-3 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold cursor-pointer"
              >
                View {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Product Detail Page (PDP) Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onSelectRelatedProduct={(p) => setSelectedProduct(p)}
        allProducts={products}
      />

      {/* 7. Slide-out Cart Drawer */}
      <CartDrawer
        allProducts={products}
        onOpenCheckoutModal={handleOpenCheckoutModal}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* 8. Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutData.isOpen}
        onClose={() => setCheckoutData({ isOpen: false, url: '', isLive: false })}
        checkoutUrl={checkoutData.url}
        isLive={checkoutData.isLive}
      />

      {/* 9. Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* 10. Storefront API Inspector Modal */}
      <ApiInspectorModal
        isOpen={isApiInspectorOpen}
        onClose={() => setIsApiInspectorOpen(false)}
        isShopifyConnected={isShopifyConnected}
      />

      {/* 11. Animated Toast Alerts */}
      <ToastContainer />

      {/* 12. Footer */}
      <Footer
        onOpenApiInspector={() => setIsApiInspectorOpen(true)}
        isShopifyConnected={isShopifyConnected}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <WishlistProvider>
          <ShopifyCartProvider>
            <StorefrontApp />
          </ShopifyCartProvider>
        </WishlistProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}
