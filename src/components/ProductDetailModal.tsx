import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  ShoppingBag,
  Heart,
  Share2,
  Maximize2,
  Ruler,
} from 'lucide-react';
import { Product } from '../types/shopify';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { useShopifyCart } from '../context/ShopifyCartContext';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectRelatedProduct: (product: Product) => void;
  allProducts: Product[];
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onSelectRelatedProduct,
  allProducts,
}) => {
  if (!product) return null;

  const { formatPrice } = useCurrency();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem, openCart } = useShopifyCart();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string>('description');
  const [isAdding, setIsAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const images = product.images.edges.map((e) => e.node);
  const inWishlist = isInWishlist(product.id);

  useEffect(() => {
    if (product && product.options.length > 0) {
      const initial: Record<string, string> = {};
      product.options.forEach((opt) => {
        initial[opt.name] = opt.values[0];
      });
      setSelectedOptions(initial);
      setActiveImageIndex(0);
      setQuantity(1);
      setAddedSuccess(false);
    }
  }, [product]);

  const matchingVariant = product.variants.edges.find((vEdge) => {
    const v = vEdge.node;
    return v.selectedOptions.every(
      (sOpt) => selectedOptions[sOpt.name] === sOpt.value
    );
  })?.node || product.variants.edges[0]?.node;

  const currentPrice = matchingVariant
    ? parseFloat(matchingVariant.price.amount)
    : parseFloat(product.priceRange.minVariantPrice.amount);

  const comparePrice = matchingVariant?.compareAtPrice
    ? parseFloat(matchingVariant.compareAtPrice.amount)
    : product.compareAtPriceRange
    ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount)
    : null;

  const isOnSale = comparePrice && comparePrice > currentPrice;
  const isAvailable = matchingVariant ? matchingVariant.availableForSale : product.availableForSale;
  const stockQty = matchingVariant?.quantityAvailable || product.totalInventory;

  const handleOptionSelect = (optionName: string, value: string) => {
    setSelectedOptions((prev) => {
      const next = { ...prev, [optionName]: value };
      const nextVariant = product.variants.edges.find((vEdge) =>
        vEdge.node.selectedOptions.every((sOpt) => next[sOpt.name] === sOpt.value)
      )?.node;

      if (nextVariant?.image?.url) {
        const foundIdx = images.findIndex((img) => img.url === nextVariant.image?.url);
        if (foundIdx >= 0) setActiveImageIndex(foundIdx);
      }
      return next;
    });
  };

  const handleAddToCart = () => {
    if (!matchingVariant) return;

    setIsAdding(true);
    setTimeout(() => {
      addItem(product, matchingVariant, quantity);
      setIsAdding(false);
      setAddedSuccess(true);
      setTimeout(() => {
        setAddedSuccess(false);
        openCart();
      }, 600);
    }, 300);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="product-detail-modal-wrapper"
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-4 md:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 z-10 my-auto"
          >
            {/* Close Button */}
            <button
              id="btn-close-pdp-modal"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shadow-xs"
              aria-label="Close product view"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8">
              {/* Left: Images (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="relative aspect-4/5 w-full bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden group shadow-inner border border-slate-100 dark:border-slate-800">
                  <img
                    src={images[activeImageIndex]?.url || images[0]?.url}
                    alt={images[activeImageIndex]?.altText || product.title}
                    className="w-full h-full object-cover object-center cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
                    onClick={() => setIsLightboxOpen(true)}
                    referrerPolicy="no-referrer"
                  />

                  <button
                    onClick={() => setIsLightboxOpen(true)}
                    className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-md text-xs font-mono flex items-center gap-1.5 transition-all opacity-0 group-hover:opacity-100 cursor-pointer shadow-md"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Zoom</span>
                  </button>

                  {product.badge && (
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-tighter bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm">
                      {product.badge}
                    </span>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={img.id}
                        id={`btn-thumbnail-${idx}`}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-24 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                          activeImageIndex === idx
                            ? 'border-blue-600 shadow-sm scale-102'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.altText || `Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Buy Box (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  {/* Eyebrow */}
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                    <span className="uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                      {product.vendor} / {product.productType}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        id="btn-pdp-wishlist-toggle"
                        onClick={() => toggleWishlist(product)}
                        className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer ${
                          inWishlist ? 'text-rose-500' : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Save to wishlist"
                      >
                        <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        id="btn-pdp-share"
                        onClick={handleShare}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        title="Share link"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-snug mb-3">
                    {product.title}
                  </h1>

                  {/* Rating & SKU */}
                  <div className="flex items-center gap-3 text-xs mb-4">
                    <div className="flex items-center gap-1 text-amber-500 font-semibold">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(product.rating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-slate-900 dark:text-white font-mono ml-1">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="text-slate-400">
                        ({product.reviewsCount} verified)
                      </span>
                    </div>
                    <span className="text-slate-300 dark:text-slate-700">|</span>
                    <span className="font-mono text-slate-400 text-[11px]">
                      SKU: {matchingVariant?.sku || 'AUR-NEX-01'}
                    </span>
                  </div>

                  {/* Live Price Box */}
                  <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 mb-6">
                    <span className="font-mono text-2xl font-black text-slate-900 dark:text-white">
                      {formatPrice(currentPrice)}
                    </span>
                    {isOnSale && comparePrice && (
                      <span className="font-mono text-sm text-slate-400 line-through">
                        {formatPrice(comparePrice)}
                      </span>
                    )}
                    {isOnSale && comparePrice && (
                      <span className="ml-auto px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-600 text-white">
                        SAVE {formatPrice(comparePrice - currentPrice)}
                      </span>
                    )}
                  </div>

                  {/* Options */}
                  <div className="space-y-4 mb-6">
                    {product.options.map((option) => (
                      <div key={option.id} className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <label className="font-bold text-slate-800 dark:text-slate-200">
                            {option.name}:{' '}
                            <span className="font-normal font-mono text-slate-500 dark:text-slate-400">
                              {selectedOptions[option.name]}
                            </span>
                          </label>

                          {option.name === 'Size' && (
                            <button
                              id="btn-open-size-guide"
                              onClick={() => setIsSizeGuideOpen(true)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white underline cursor-pointer"
                            >
                              <Ruler className="w-3.5 h-3.5" />
                              <span>Sizing Guide</span>
                            </button>
                          )}
                        </div>

                        {/* Option Chips */}
                        <div className="flex flex-wrap gap-2">
                          {option.values.map((val) => {
                            const isSelected = selectedOptions[option.name] === val;
                            return (
                              <button
                                key={val}
                                id={`btn-opt-${option.name.toLowerCase()}-${val.toLowerCase().replace(/\s+/g, '-')}`}
                                onClick={() => handleOptionSelect(option.name, val)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                                }`}
                              >
                                {val}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {/* Quantity & CTA */}
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-xs">
                        <label className="font-bold text-slate-800 dark:text-slate-200">
                          Quantity:
                        </label>
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isAvailable ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          <span className="text-slate-500 dark:text-slate-400">
                            {isAvailable ? `In Stock (${stockQty} ready)` : 'Sold Out'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-1">
                          <button
                            id="btn-qty-minus"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            disabled={quantity <= 1}
                            className="p-2 text-slate-500 hover:text-black dark:hover:text-white disabled:opacity-40 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono font-bold text-sm text-slate-900 dark:text-white">
                            {quantity}
                          </span>
                          <button
                            id="btn-qty-plus"
                            onClick={() => setQuantity((q) => Math.min(stockQty || 10, q + 1))}
                            disabled={quantity >= (stockQty || 10)}
                            className="p-2 text-slate-500 hover:text-black dark:hover:text-white disabled:opacity-40 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          id="btn-add-to-cart-pdp"
                          onClick={handleAddToCart}
                          disabled={isAdding || !isAvailable}
                          className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all transform active:scale-98 shadow-md cursor-pointer ${
                            addedSuccess
                              ? 'bg-emerald-600 text-white'
                              : isAvailable
                              ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {addedSuccess ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to Bag!</span>
                            </>
                          ) : isAdding ? (
                            <>
                              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Updating Bag...</span>
                            </>
                          ) : isAvailable ? (
                            <>
                              <ShoppingBag className="w-4 h-4" />
                              <span>Add to Bag · {formatPrice(currentPrice * quantity)}</span>
                            </>
                          ) : (
                            <span>Sold Out</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Value Highlights */}
                  <div className="grid grid-cols-2 gap-3 py-4 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Complimentary Global Shipping $150+</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RotateCcw className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>30-Day Effortless Returns</span>
                    </div>
                  </div>

                  {/* Accordions */}
                  <div className="mt-5 space-y-2">
                    {[
                      {
                        id: 'description',
                        title: 'Technical Overview & Craftsmanship',
                        content: product.description,
                      },
                      {
                        id: 'materials',
                        title: 'Materials & Sustainability',
                        content: product.materials || 'Ethically sourced with low-impact performance fabrics.',
                      },
                      {
                        id: 'care',
                        title: 'Care & Maintenance Manual',
                        content: product.care || 'Gentle wash cold, hang dry away from direct heat.',
                      },
                    ].map((tab) => (
                      <div
                        key={tab.id}
                        className="rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden"
                      >
                        <button
                          onClick={() =>
                            setActiveAccordion(activeAccordion === tab.id ? '' : tab.id)
                          }
                          className="w-full flex items-center justify-between p-3 text-xs font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left cursor-pointer"
                        >
                          <span>{tab.title}</span>
                          <span className="text-slate-400 font-mono">
                            {activeAccordion === tab.id ? '−' : '+'}
                          </span>
                        </button>
                        {activeAccordion === tab.id && (
                          <div className="p-3 pt-0 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                            <p>{tab.content}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-3">
                      Complete The Look
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {relatedProducts.map((rel) => (
                        <div
                          key={rel.id}
                          onClick={() => onSelectRelatedProduct(rel)}
                          className="group cursor-pointer flex flex-col gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 transition-all"
                        >
                          <div className="aspect-square rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700">
                            <img
                              src={rel.images.edges[0]?.node?.url}
                              alt={rel.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                            {rel.title}
                          </p>
                          <p className="text-[10px] font-mono text-slate-400">
                            {formatPrice(rel.priceRange.minVariantPrice.amount)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Sizing Guide */}
          {isSizeGuideOpen && (
            <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
              <div className="relative max-w-md w-full bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl">
                <button
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2 mb-4">
                  <Ruler className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Sizing Guide Chart
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  All garment dimensions recorded flat in inches.
                </p>

                <div className="overflow-x-auto text-xs font-mono">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400">
                        <th className="py-2">Size</th>
                        <th className="py-2">Chest</th>
                        <th className="py-2">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      <tr>
                        <td className="py-2 font-bold text-slate-900 dark:text-white">S</td>
                        <td className="py-2">40.5&quot;</td>
                        <td className="py-2">27.5&quot;</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-bold text-slate-900 dark:text-white">M</td>
                        <td className="py-2">42.5&quot;</td>
                        <td className="py-2">28.3&quot;</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-bold text-slate-900 dark:text-white">L</td>
                        <td className="py-2">44.5&quot;</td>
                        <td className="py-2">29.1&quot;</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-bold text-slate-900 dark:text-white">XL</td>
                        <td className="py-2">47.0&quot;</td>
                        <td className="py-2">30.0&quot;</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <button
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="mt-6 w-full py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs cursor-pointer"
                >
                  Close Guide
                </button>
              </div>
            </div>
          )}

          {/* Lightbox */}
          {isLightboxOpen && (
            <div
              onClick={() => setIsLightboxOpen(false)}
              className="fixed inset-0 z-70 bg-slate-950/95 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={images[activeImageIndex]?.url || images[0]?.url}
                alt="Enlarged view"
                className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
