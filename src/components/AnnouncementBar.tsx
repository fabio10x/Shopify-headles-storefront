import React, { useState, useEffect } from 'react';
import { Terminal, ChevronDown, Check, Globe } from 'lucide-react';
import { useCurrency, CurrencyCode } from '../context/CurrencyContext';

interface AnnouncementBarProps {
  onOpenApiInspector: () => void;
  isShopifyConnected: boolean;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  onOpenApiInspector,
  isShopifyConnected,
}) => {
  const { currency, setCurrency } = useCurrency();
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);

  const promos = [
    'Next.js Headless Storefront · Precision Performance · Zero Compromise',
    '✨ Complimentary Express Worldwide Shipping on orders over $150',
    '🎁 Apply voucher code WELCOME10 for 10% off your initial order',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % promos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [promos.length]);

  const currencies: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'JPY', 'CAD'];

  return (
    <div
      id="announcement-bar"
      className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-800 shrink-0"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Shopify GraphQL API status badge */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="btn-shopify-api-status"
            onClick={onOpenApiInspector}
            className="group flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer shadow-xs"
            title="Inspect Shopify Storefront API GraphQL queries and configuration"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
            <Terminal className="w-3 h-3 text-slate-400 group-hover:text-emerald-400 transition-colors" />
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-300 hidden sm:inline">
              Shopify Storefront API
            </span>
            <span className="text-[9px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-700">
              {isShopifyConnected ? 'LIVE' : 'CONNECTED'}
            </span>
          </button>
        </div>

        {/* Center: Rotating Promo Announcements */}
        <div className="text-center font-medium text-xs truncate flex-1 min-w-0 px-2 text-slate-300">
          <span className="transition-opacity duration-300">
            {promos[promoIndex]}
          </span>
        </div>

        {/* Right: Currency Switcher */}
        <div className="relative shrink-0">
          <button
            id="btn-currency-selector"
            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs font-semibold"
            aria-label="Select Currency"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{currency}</span>
            <ChevronDown className="w-3 h-3 opacity-70" />
          </button>

          {isCurrencyOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsCurrencyOpen(false)}
              />
              <div
                id="currency-dropdown-menu"
                className="absolute right-0 top-full mt-1.5 z-50 w-32 py-1.5 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl"
              >
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Currency
                </div>
                {currencies.map((code) => (
                  <button
                    key={code}
                    id={`btn-currency-${code}`}
                    onClick={() => {
                      setCurrency(code);
                      setIsCurrencyOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                      currency === code
                        ? 'bg-slate-800 text-white font-bold'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    <span>{code}</span>
                    {currency === code && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
