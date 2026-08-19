import React, { useState } from 'react';
import { Product } from '../types/shopify';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { useShopifyCart } from '../context/ShopifyCartContext';
import { Heart, Eye, ShoppingBag, Check, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickView,
}) => {
  const { formatPrice } = useCurrency();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem } = useShopifyCart();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isQuickAdding, setIsQuickAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const images = product.images.edges.map((e) => e.node);
  const mainImage = images[activeImageIndex] || images[0];

  const inWishlist = isInWishlist(product.id);
  const firstVariant = product.variants.edges[0]?.node;

  const minPrice = parseFloat(product.priceRange.minVariantPrice.amount);
  const comparePrice = product.compareAtPriceRange
    ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount)
    : null;
  const isOnSale = comparePrice && comparePrice > minPrice;

  // Extract color option values if present
  const colorOption = product.options.find((o) =>
    ['Color', 'Colour', 'Frame Finish', 'Glaze Tone', 'Strap Material'].includes(o.name)
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!firstVariant) return;

    setIsQuickAdding(true);
    setTimeout(() => {
      addItem(product, firstVariant, 1);
      setIsQuickAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }, 250);
  };

  return (
    <div
      id={`product-card-${product.handle}`}
      className="group cursor-pointer flex flex-col transition-all duration-300"
      onClick={() => onSelectProduct(product)}
    >
      {/* Media Container */}
      <div className="relative aspect-4/5 w-full bg-slate-50 dark:bg-slate-900 rounded-2xl mb-3 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xs group-hover:shadow-lg transition-all duration-300">
        {/* Main Image */}
        <img
          src={mainImage?.url}
          alt={mainImage?.altText || product.title}
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-all duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Professional Polish Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && (
            <span
              className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-tighter shadow-sm ${
                product.badge === 'SALE'
                  ? 'bg-rose-600 text-white'
                  : product.badge === 'POPULAR'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200/60 dark:border-slate-700'
              }`}
            >
              {product.badge}
            </span>
          )}
          {isOnSale && product.badge !== 'SALE' && (
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter bg-blue-600 text-white shadow-sm">
              SAVE {Math.round(((comparePrice - minPrice) / comparePrice) * 100)}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`btn-wishlist-toggle-${product.id.split('/').pop()}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-transform duration-200 active:scale-90 z-10 cursor-pointer shadow-xs ${
            inWishlist
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-white/90 dark:bg-slate-900/90 text-slate-600 dark:text-slate-300 hover:text-rose-500'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-3.5 h-3.5 ${inWishlist ? 'fill-current' : ''}`}
          />
        </button>

        {/* Quick View and Quick Add Floating Actions */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            id={`btn-quick-view-${product.handle}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold backdrop-blur-md border border-slate-200/80 dark:border-slate-700 shadow-md hover:bg-white dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>Quick View</span>
          </button>

          <button
            id={`btn-quick-add-${product.handle}`}
            onClick={handleQuickAdd}
            disabled={isQuickAdding || !product.availableForSale}
            className={`p-2 rounded-xl text-xs font-bold backdrop-blur-md shadow-md transition-all flex items-center justify-center cursor-pointer ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800'
            }`}
            title="Quick add to bag"
          >
            {justAdded ? (
              <Check className="w-4 h-4" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Info Details in Professional Polish Layout */}
      <div className="flex justify-between items-start px-1 shrink-0">
        <div className="flex flex-col gap-0.5 min-w-0 pr-2">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
            {product.title}
          </h3>
          <p className="text-[11px] text-slate-400 font-medium uppercase tracking-tight truncate">
            {product.vendor} / {product.productType}
          </p>

          {/* Color swatches preview */}
          {colorOption && colorOption.values.length > 1 && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[10px] text-slate-400 font-mono">
                {colorOption.values.length} options
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end shrink-0">
          <span className="font-bold text-sm text-slate-900 dark:text-white font-mono">
            {formatPrice(minPrice)}
          </span>
          {isOnSale && comparePrice && (
            <span className="text-[11px] text-slate-400 line-through font-mono">
              {formatPrice(comparePrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
