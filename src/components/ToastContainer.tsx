import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Sparkles, CheckCircle2, Info, X } from 'lucide-react';
import { useShopifyCart } from '../context/ShopifyCartContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, openCart } = useShopifyCart();

  return (
    <div
      id="toast-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 p-3.5 rounded-xl bg-neutral-900/95 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-xl backdrop-blur-md border border-neutral-800 dark:border-neutral-200"
          >
            {toast.image ? (
              <img
                src={toast.image}
                alt="Toast preview"
                className="w-10 h-10 object-cover rounded-lg shrink-0 border border-neutral-700 dark:border-neutral-300"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-white/10 dark:bg-black/10 flex items-center justify-center shrink-0">
                {toast.type === 'promo' ? (
                  <Sparkles className="w-4 h-4 text-amber-400" />
                ) : toast.type === 'cart' ? (
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                ) : toast.type === 'info' ? (
                  <Info className="w-4 h-4 text-sky-400" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                )}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-medium leading-snug break-words">
                {toast.message}
              </p>
              {toast.type === 'cart' && (
                <button
                  id={`btn-toast-view-cart-${toast.id}`}
                  onClick={openCart}
                  className="text-xs font-semibold underline mt-0.5 text-neutral-300 hover:text-white dark:text-neutral-600 dark:hover:text-black cursor-pointer"
                >
                  View in bag →
                </button>
              )}
            </div>

            <button
              id={`btn-toast-close-${toast.id}`}
              onClick={() => removeToast(toast.id)}
              className="p-1 text-neutral-400 hover:text-white dark:text-neutral-500 dark:hover:text-black transition-colors cursor-pointer shrink-0"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
