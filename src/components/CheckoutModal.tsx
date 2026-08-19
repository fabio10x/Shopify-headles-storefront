import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  ShieldCheck,
  Lock,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Copy,
  Check,
} from 'lucide-react';
import { useShopifyCart } from '../context/ShopifyCartContext';
import { useCurrency } from '../context/CurrencyContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutUrl: string;
  isLive: boolean;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  checkoutUrl,
  isLive,
}) => {
  const { total, items, clearCart } = useShopifyCart();
  const { formatPrice } = useCurrency();
  const [copied, setCopied] = useState(false);
  const [isSimulatingSuccess, setIsSimulatingSuccess] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(checkoutUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSimulatePayment = () => {
    setIsSimulatingSuccess(true);
    setTimeout(() => {
      setIsSimulatingSuccess(false);
      setSimulationComplete(true);
      clearCart();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="shopify-checkout-gateway-modal"
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Window in Professional Polish theme */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 p-6 sm:p-8 z-10 my-auto"
        >
          <button
            id="btn-close-checkout-modal"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!simulationComplete ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Shopify Checkout Gateway
                  </h3>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLive ? 'bg-emerald-500 animate-pulse' : 'bg-blue-500'
                      }`}
                    />
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {isLive ? 'Live Shopify Storefront API' : 'Sandbox Gateway Mode'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Breakdown Box */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>Cart Items ({items.length})</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">
                    {formatPrice(total)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Encryption</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">
                    TLS 1.3 / PCI-DSS L1
                  </span>
                </div>
              </div>

              {/* Notice */}
              <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p>
                  Checkout sessions are generated directly via the official{' '}
                  <code className="text-slate-900 dark:text-white font-mono font-bold">
                    cartCreate
                  </code>{' '}
                  Shopify GraphQL mutation.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <a
                  id="link-official-shopify-checkout"
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-slate-200 dark:shadow-none transition-transform active:scale-98 cursor-pointer"
                >
                  <span>Open Official Shopify Checkout</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="btn-copy-checkout-url"
                    onClick={handleCopyLink}
                    className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Webhook URL</span>
                      </>
                    )}
                  </button>

                  <button
                    id="btn-simulate-instant-order"
                    onClick={handleSimulatePayment}
                    disabled={isSimulatingSuccess}
                    className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {isSimulatingSuccess ? (
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <CreditCard className="w-3.5 h-3.5" />
                    )}
                    <span>Simulate Payment</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Simulation Success State */
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-xl text-slate-900 dark:text-white">
                  Order Successfully Simulated!
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Receipt #AUR-{(Math.random() * 900000 + 100000).toFixed(0)}
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Thank you for testing the headless Shopify Storefront API checkout bridge.
              </p>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 cursor-pointer"
              >
                Return to Store
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
