import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Zap, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenApiInspector: () => void;
  isShopifyConnected: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenApiInspector,
  isShopifyConnected,
}) => {
  return (
    <footer
      id="storefront-footer"
      className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20"
    >
      {/* Top Value Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-blue-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Instant GraphQL Hydration</h4>
              <p className="text-xs text-slate-400 mt-1">
                Zero client-side flicker with reactive attribute filtering and sub-second variant changes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Shopify Storefront Security</h4>
              <p className="text-xs text-slate-400 mt-1">
                Official checkout mutations executed securely with native payment gateway handoff.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Complimentary Global Freight</h4>
              <p className="text-xs text-slate-400 mt-1">
                Express courier delivery on all qualifying curations worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-amber-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Effortless Returns</h4>
              <p className="text-xs text-slate-400 mt-1">
                30-day no-friction return concierge for uncompromised peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <span className="text-xl font-bold tracking-tighter text-white">
              AURA STOREFRONT
            </span>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Custom Headless E-Commerce architecture powered by Next.js and Shopify Storefront API GraphQL. Precision performance engineered with mathematical craft.
            </p>
            <button
              onClick={onOpenApiInspector}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Shopify GraphQL Inspector</span>
            </button>
          </div>

          {/* Col 1 */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
              Collections
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#catalog" className="hover:text-white transition-colors">Outerwear &amp; Shells</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Tops &amp; Merino Knitwear</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Bottoms &amp; Selvedge</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Accessories &amp; Leather</a></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
              Technology
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><span className="hover:text-white transition-colors">Next.js App Router (SSR/ISR)</span></li>
              <li><span className="hover:text-white transition-colors">Shopify Storefront API</span></li>
              <li><span className="hover:text-white transition-colors">Tailwind CSS Engine</span></li>
              <li><span className="hover:text-white transition-colors">Zustand &amp; React Context State</span></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
              Storefront Status
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-white font-mono font-bold">API Online</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Latency: ~24ms to Edge GraphQL
              </p>
              <p className="text-[11px] text-slate-500">
                Region: Global Edge CDN
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AURA Headless Storefront. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-400 transition-colors">Terms of Service</span>
            <span className="hover:text-slate-400 transition-colors">Security &amp; PCI Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
