import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Tag,
  FileText,
  Lock,
} from 'lucide-react';
import { useShopifyCart } from '../context/ShopifyCartContext';
import { useCurrency } from '../context/CurrencyContext';
import { Product } from '../types/shopify';

interface CartDrawerProps {
  allProducts: Product[];
  onOpenCheckoutModal: (checkoutUrl: string, isLive: boolean) => void;
  onSelectProduct: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  allProducts,
  onOpenCheckoutModal,
  onSelectProduct,
}) => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    discountAmount,
    shippingAmount,
    taxAmount,
    total,
    totalQuantity,
    discountCode,
    applyDiscount,
    removeDiscount,
    orderNote,
    setOrderNote,
    remainingForFreeShipping,
    freeShippingProgress,
    hasFreeShipping,
    createCheckout,
    isCheckingOut,
  } = useShopifyCart();

  const { formatPrice } = useCurrency();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isNoteOpen, setIsNoteOpen] = useState(Boolean(orderNote));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const res = applyDiscount(promoInput);
    if (!res.success) {
      setPromoError(res.message);
    } else {
      setPromoInput('');
    }
  };

  const handleProceedToCheckout = async () => {
    const result = await createCheckout();
    if (result.error) {
      alert(result.error);
      return;
    }

    if (result.checkoutUrl) {
      onOpenCheckoutModal(result.checkoutUrl, result.isLive);
    }
  };

  const cartProductIds = items.map((i) => i.product.id);
  const upsellProducts = allProducts.filter((p) => !cartProductIds.includes(p.id)).slice(0, 2);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          id="cart-drawer-container"
          className="fixed inset-0 z-50 overflow-hidden"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            {/* Slide-out Panel in Professional Polish theme */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 shadow-2xl flex flex-col justify-between"
            >
              {/* Top Drawer Header & Shipping Tracker */}
              <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.02)] shrink-0">
                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                      Shopping Bag
                    </h2>
                    <span className="text-[11px] bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-2.5 py-0.5 rounded-full font-bold uppercase">
                      {totalQuantity} {totalQuantity === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {items.length > 0 && (
                      <button
                        id="btn-clear-entire-cart"
                        onClick={clearCart}
                        className="text-[11px] font-bold text-slate-400 hover:text-red-500 uppercase tracking-tight cursor-pointer mr-1"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      id="btn-close-cart-drawer"
                      onClick={closeCart}
                      className="p-1.5 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      aria-label="Close cart drawer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Professional Polish Free Shipping Progress Bar */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Shipping Status</span>
                    <span className="font-mono text-slate-900 dark:text-slate-200">
                      {hasFreeShipping ? '100%' : `${freeShippingProgress}%`}
                    </span>
                  </div>

                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${freeShippingProgress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {hasFreeShipping
                      ? '🎉 You have unlocked complimentary global shipping!'
                      : `Add ${formatPrice(remainingForFreeShipping)} for free global shipping`}
                  </p>
                </div>
              </div>

              {/* Middle: Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                {items.length === 0 ? (
                  <div
                    id="empty-cart-state"
                    className="py-16 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                      <ShoppingBag className="w-8 h-8 stroke-1" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-base text-slate-900 dark:text-white">
                        Your bag is currently empty
                      </h3>
                      <p className="text-xs text-slate-400 max-w-xs">
                        Discover technical apparel and performance gear engineered for zero compromise.
                      </p>
                    </div>
                    <button
                      id="btn-empty-cart-explore"
                      onClick={closeCart}
                      className="px-6 py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold shadow-md hover:bg-slate-800 cursor-pointer"
                    >
                      Shop New Arrivals
                    </button>
                  </div>
                ) : (
                  items.map((item) => {
                    const itemImage =
                      item.variant.image?.url ||
                      item.product.images.edges[0]?.node?.url;
                    const unitPrice = parseFloat(item.variant.price.amount);
                    const lineTotal = unitPrice * item.quantity;

                    return (
                      <motion.div
                        layout
                        key={item.lineId}
                        id={`cart-item-${item.lineId}`}
                        className="flex gap-4 group"
                      >
                        {/* Thumbnail */}
                        <div
                          onClick={() => {
                            closeCart();
                            onSelectProduct(item.product);
                          }}
                          className="w-20 h-20 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shrink-0 flex items-center justify-center overflow-hidden cursor-pointer"
                        >
                          <img
                            src={itemImage}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 py-0.5 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <h4
                              onClick={() => {
                                closeCart();
                                onSelectProduct(item.product);
                              }}
                              className="text-[13px] font-bold text-slate-900 dark:text-white leading-tight truncate hover:underline cursor-pointer pr-2"
                            >
                              {item.product.title}
                            </h4>
                            <span className="text-[13px] font-bold font-mono text-slate-900 dark:text-white shrink-0">
                              {formatPrice(lineTotal)}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-400 font-medium mb-3 truncate">
                            {item.variant.title !== 'Default Title'
                              ? `Size/Variant: ${item.variant.title}`
                              : item.product.productType}
                          </p>

                          <div className="flex items-center justify-between">
                            {/* Stepper */}
                            <div className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 gap-3">
                              <button
                                onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                                className="text-xs text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer px-1"
                                aria-label="Decrease quantity"
                              >
                                &minus;
                              </button>
                              <span className="text-xs font-bold w-4 text-center font-mono text-slate-900 dark:text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                                className="text-xs text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer px-1"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              id={`btn-cart-remove-${item.lineId}`}
                              onClick={() => removeItem(item.lineId)}
                              className="text-[11px] text-red-500 font-bold uppercase tracking-tighter hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}

                {/* Frequently added recommendations */}
                {items.length > 0 && upsellProducts.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-3">
                      Frequently Added Together
                    </p>
                    <div className="space-y-2">
                      {upsellProducts.map((upsell) => (
                        <div
                          key={upsell.id}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 gap-3"
                        >
                          <img
                            src={upsell.images.edges[0]?.node?.url}
                            alt={upsell.title}
                            className="w-10 h-10 object-cover rounded-lg"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {upsell.title}
                            </p>
                            <p className="text-[11px] font-mono text-slate-400">
                              {formatPrice(upsell.priceRange.minVariantPrice.amount)}
                            </p>
                          </div>
                          <button
                            onClick={() => onSelectProduct(upsell)}
                            className="px-3 py-1 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-bold hover:bg-slate-800 cursor-pointer shrink-0"
                          >
                            View
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom: Cart Summary & Checkout in Professional Polish layout */}
              {items.length > 0 && (
                <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-[0_-8px_20px_-10px_rgba(0,0,0,0.05)] space-y-5 shrink-0">
                  {/* Promo Input */}
                  <div>
                    {discountCode ? (
                      <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs">
                        <div className="flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5" />
                          <span className="font-mono font-bold">{discountCode}</span>
                          <span>applied</span>
                        </div>
                        <button
                          onClick={removeDiscount}
                          className="font-bold underline hover:text-blue-900 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <input
                          id="input-cart-discount-code"
                          type="text"
                          placeholder="Promo code (e.g. WELCOME10)"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="flex-1 bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-slate-300 dark:focus:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white uppercase placeholder:normal-case placeholder:text-slate-400 focus:outline-hidden"
                        />
                        <button
                          id="btn-apply-discount-code"
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 cursor-pointer"
                        >
                          Apply
                        </button>
                      </form>
                    )}
                    {promoError && (
                      <p className="text-[11px] text-red-500 mt-1">{promoError}</p>
                    )}
                  </div>

                  {/* Order Note */}
                  <div>
                    <button
                      onClick={() => setIsNoteOpen(!isNoteOpen)}
                      className="text-xs font-semibold text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{orderNote ? 'Edit Special Instructions' : '+ Add gift note or delivery instructions'}</span>
                    </button>
                    {isNoteOpen && (
                      <textarea
                        id="input-cart-order-note"
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Instructions for the fulfillment atelier..."
                        rows={2}
                        className="w-full mt-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden"
                      />
                    )}
                  </div>

                  {/* Calculations breakdown */}
                  <div className="flex flex-col gap-2.5">
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <span>Subtotal</span>
                      <span className="text-slate-900 dark:text-white font-mono">{formatPrice(subtotal)}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-xs font-medium text-blue-600 dark:text-blue-400">
                        <span>Savings ({discountCode})</span>
                        <span className="font-mono">−{formatPrice(discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <span>Estimated Shipping</span>
                      <span className="font-mono text-slate-900 dark:text-white">
                        {shippingAmount === 0 ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">FREE</span>
                        ) : (
                          formatPrice(shippingAmount)
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <span>Estimated Tax</span>
                      <span className="text-slate-900 dark:text-white font-mono">{formatPrice(taxAmount)}</span>
                    </div>

                    <div className="flex justify-between font-bold text-base mt-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-slate-900 dark:text-white">Total Amount</span>
                      <span className="text-blue-600 dark:text-blue-400 font-mono text-lg">{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Professional Polish Checkout Button */}
                  <button
                    id="btn-checkout-cta"
                    onClick={handleProceedToCheckout}
                    disabled={isCheckingOut || items.length === 0}
                    className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 rounded-2xl text-[13px] font-black uppercase tracking-widest shadow-lg shadow-slate-200 dark:shadow-none active:scale-[0.98] transition-transform cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isCheckingOut ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white dark:border-slate-900/30 dark:border-t-slate-900 rounded-full animate-spin" />
                        <span>Generating Checkout...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Initiate Secure Checkout</span>
                      </>
                    )}
                  </button>

                  {/* Storefront status badge */}
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.7)]" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      Shopify Storefront API Connected
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
