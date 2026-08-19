import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCurrency } from '../context/CurrencyContext';
import { useShopifyCart } from '../context/ShopifyCartContext';
import { Product } from '../types/shopify';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { formatPrice } = useCurrency();
  const { addItem, openCart } = useShopifyCart();

  if (!isOpen) return null;

  const handleMoveToCart = (product: Product) => {
    const defaultVariant = product.variants.edges[0]?.node;
    if (defaultVariant) {
      addItem(product, defaultVariant, 1);
      removeFromWishlist(product.id);
      onClose();
      openCart();
    }
  };

  return (
    <AnimatePresence>
      <div
        id="wishlist-modal-wrapper"
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl max-h-[85vh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 z-10 my-auto overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                Saved Items ({wishlist.length})
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {wishlist.length > 0 && (
                <button
                  onClick={clearWishlist}
                  className="text-xs font-bold text-slate-400 hover:text-red-500 uppercase tracking-tight cursor-pointer"
                >
                  Clear All
                </button>
              )}
              <button
                id="btn-close-wishlist-modal"
                onClick={onClose}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {wishlist.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                  <Heart className="w-6 h-6 stroke-1" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Your wishlist is empty
                </h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Tap the heart icon on any curated piece to save it for later consideration.
                </p>
              </div>
            ) : (
              wishlist.map((product) => {
                const img = product.images.edges[0]?.node?.url;
                const price = parseFloat(product.priceRange.minVariantPrice.amount);

                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
                  >
                    <div
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="flex items-center gap-3 cursor-pointer min-w-0"
                    >
                      <img
                        src={img}
                        alt={product.title}
                        className="w-14 h-14 object-cover rounded-xl shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="truncate">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {product.title}
                        </h4>
                        <p className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold">
                          {formatPrice(price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-slate-800 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
