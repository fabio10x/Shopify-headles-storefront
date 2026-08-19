import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Search,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { useShopifyCart } from '../context/ShopifyCartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import { Collection } from '../types/shopify';

interface HeaderProps {
  collections: Collection[];
  activeCategory: string;
  onSelectCategory: (handle: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenWishlistModal: () => void;
  onToggleFilterSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  collections,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenWishlistModal,
  onToggleFilterSidebar,
}) => {
  const { openCart, totalQuantity } = useShopifyCart();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-storefront-header"
      className={`sticky top-0 z-30 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-xs border-b border-slate-100 dark:border-slate-800'
          : 'bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Mobile Menu & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -ml-2 text-slate-700 dark:text-slate-300 lg:hidden hover:text-black dark:hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Brand Logo */}
            <a
              id="link-brand-home"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-tighter text-slate-900 dark:text-white">
                AURA STOREFRONT
              </span>
            </a>
          </div>

          {/* Desktop Category Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-full border border-slate-200/60 dark:border-slate-800">
              {collections.map((col) => {
                const isActive = activeCategory === col.handle;
                return (
                  <button
                    key={col.id}
                    id={`nav-collection-${col.handle}`}
                    onClick={() => onSelectCategory(col.handle)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 dark:bg-slate-800 dark:text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {col.title}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Search bar & Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex items-center">
              <div
                className={`flex items-center bg-slate-100 dark:bg-slate-900 rounded-full transition-all duration-300 border border-transparent focus-within:border-slate-300 dark:focus-within:border-slate-700 ${
                  isSearchExpanded ? 'w-48 sm:w-60 px-3' : 'w-9 sm:w-48 px-2.5 sm:px-3'
                }`}
              >
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  id="input-header-search"
                  type="text"
                  placeholder="Search the store..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={() => setIsSearchExpanded(true)}
                  onBlur={() => !searchQuery && setIsSearchExpanded(false)}
                  className="w-full bg-transparent border-none py-1.5 pl-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden"
                />
                {searchQuery && (
                  <button
                    id="btn-clear-header-search"
                    onClick={() => onSearchChange('')}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Filter Trigger */}
            {onToggleFilterSidebar && (
              <button
                id="btn-mobile-filter-trigger"
                onClick={onToggleFilterSidebar}
                className="lg:hidden p-2 text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer"
                aria-label="Filter Products"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            )}

            {/* Wishlist Button */}
            <button
              id="btn-header-wishlist"
              onClick={onOpenWishlistModal}
              className="relative p-2 text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Wishlist items"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span
                  id="badge-wishlist-count"
                  className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Theme Switcher */}
            <button
              id="btn-theme-toggle"
              onClick={toggleTheme}
              className="p-2 text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Cart / Bag Button */}
            <button
              id="btn-header-cart-drawer-toggle"
              onClick={openCart}
              className="relative flex items-center gap-2 pl-3.5 pr-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 transition-transform active:scale-95 shadow-sm cursor-pointer ml-1"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline tracking-tight">Bag</span>
              <span
                id="badge-cart-items-count"
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  totalQuantity > 0
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-700 text-slate-300 dark:bg-slate-200 dark:text-slate-800'
                }`}
              >
                {totalQuantity}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden py-4 border-t border-slate-100 dark:border-slate-800"
          >
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-2 px-2">
              Collections
            </p>
            <div className="grid grid-cols-2 gap-2">
              {collections.map((col) => (
                <button
                  key={col.id}
                  id={`btn-mobile-cat-${col.handle}`}
                  onClick={() => {
                    onSelectCategory(col.handle);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-colors text-left cursor-pointer ${
                    activeCategory === col.handle
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{col.title}</span>
                  <span className="text-[10px] opacity-60">({col.productsCount})</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
