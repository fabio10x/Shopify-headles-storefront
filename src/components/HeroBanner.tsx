import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Zap, RefreshCw } from 'lucide-react';

interface HeroBannerProps {
  onExploreClick: () => void;
  onFilterBadgeClick: (badge: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onFilterBadgeClick,
}) => {
  return (
    <section
      id="hero-storefront-banner"
      className="relative overflow-hidden bg-slate-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-6 border border-slate-800 shadow-2xl shrink-0"
    >
      {/* Dynamic Professional Polish ambient atmospheric blurs */}
      <div className="absolute right-[-40px] top-[-40px] w-96 h-96 bg-blue-600/25 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute left-[15%] bottom-[-25%] w-80 h-80 bg-indigo-500/15 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute right-[30%] bottom-[-10%] w-48 h-48 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none" />

      {/* Subtle architectural grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl px-6 sm:px-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-center">
        {/* Eyebrow Tag */}
        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-400 uppercase mb-3 block font-mono">
          Next.js Headless Engine · Shopify GraphQL API
        </span>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-[1.1]">
          Precision Performance.<br className="hidden sm:inline" />Zero Compromise.
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-normal leading-relaxed mb-6">
          Architectural apparel and technical industrial goods engineered for tactile permanence. Sub-second variant switches, instantaneous attribute filtering, and native Shopify checkout.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            id="btn-hero-explore"
            onClick={onExploreClick}
            className="px-6 py-2.5 bg-white text-slate-900 hover:bg-slate-100 rounded-full text-xs font-bold transition-all shadow-md active:scale-98 cursor-pointer flex items-center gap-2"
          >
            <span>Shop New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            id="btn-hero-filter-bestseller"
            onClick={() => onFilterBadgeClick('bestseller')}
            className="px-6 py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-full text-xs font-bold backdrop-blur-md transition-all cursor-pointer flex items-center gap-2"
          >
            <span>View Bestsellers</span>
            <span className="w-2 h-2 rounded-full bg-blue-400" />
          </button>
        </div>

        {/* Value Props Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-slate-800/90 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Instant GraphQL Variant Swatches</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Direct Shopify Storefront Checkout</span>
          </div>
          <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
            <RefreshCw className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Complimentary 30-Day Global Returns</span>
          </div>
        </div>
      </div>
    </section>
  );
};
