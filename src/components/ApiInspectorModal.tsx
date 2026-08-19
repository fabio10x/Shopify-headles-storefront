import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Terminal,
  Database,
  CheckCircle,
  Copy,
  Check,
  Code,
  Zap,
} from 'lucide-react';

interface ApiInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  isShopifyConnected: boolean;
}

export const ApiInspectorModal: React.FC<ApiInspectorModalProps> = ({
  isOpen,
  onClose,
  isShopifyConnected,
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'cart' | 'env'>('products');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sampleProductsQuery = `query GetCatalogProducts($first: Int = 20) {
  products(first: $first) {
    edges {
      node {
        id
        title
        handle
        description
        vendor
        productType
        tags
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 5) {
          edges {
            node {
              id
              url
              altText
            }
          }
        }
        variants(first: 20) {
          edges {
            node {
              id
              title
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  }
}`;

  const sampleCartMutation = `mutation CartCreate($input: CartInput!) {
  cartCreate(input: $input) {
    cart {
      id
      checkoutUrl
      cost {
        totalAmount {
          amount
          currencyCode
        }
        subtotalAmount {
          amount
          currencyCode
        }
      }
      lines(first: 10) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
              }
            }
          }
        }
      }
    }
    userErrors {
      code
      field
      message
    }
  }
}`;

  const activeCode =
    activeTab === 'products'
      ? sampleProductsQuery
      : activeTab === 'cart'
      ? sampleCartMutation
      : `# Environment Variable Configuration in .env
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=shpat_xxxxxxxxxxxxxxxxxxxxxx
SHOPIFY_API_VERSION=2024-01`;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div
        id="api-inspector-modal-wrapper"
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
          className="relative w-full max-w-3xl bg-slate-900 text-slate-100 rounded-3xl shadow-2xl border border-slate-800 p-6 sm:p-8 z-10 my-auto overflow-hidden font-sans"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">
                  Shopify Storefront API Inspector
                </h3>
                <p className="text-xs text-slate-400">
                  Direct Next.js / React GraphQL proxy architecture
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Connection Status Banner */}
          <div className="my-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
              <span className="font-bold text-white">Engine Mode:</span>
              <span className="text-emerald-400 font-mono font-bold">
                {isShopifyConnected ? 'LIVE STOREFRONT API' : 'HIGH-PERFORMANCE MOCK FALLBACK'}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              GraphQL endpoint: /api/shopify
            </span>
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-1 p-1 bg-slate-950 rounded-full border border-slate-800">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'products'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Products Query
              </button>
              <button
                onClick={() => setActiveTab('cart')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'cart'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Cart Mutation
              </button>
              <button
                onClick={() => setActiveTab('env')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'env'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Credentials
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Code Viewer */}
          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 max-h-72 overflow-y-auto font-mono text-xs text-blue-300 leading-relaxed">
            <pre>{activeCode}</pre>
          </div>

          {/* Footer Note */}
          <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>To connect your live Shopify Store, provide your credentials in the environment.</span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 cursor-pointer"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
