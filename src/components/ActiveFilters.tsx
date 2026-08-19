import React from 'react';
import { FilterState } from '../types/shopify';
import { useCurrency } from '../context/CurrencyContext';
import { X, ArrowUpDown, SlidersHorizontal } from 'lucide-react';

interface ActiveFiltersProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalProducts: number;
  onToggleMobileFilters?: () => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalProducts,
  onToggleMobileFilters,
}) => {
  const { formatPrice } = useCurrency();

  const removeColor = (color: string) => {
    onFilterChange({ colors: filters.colors.filter((c) => c !== color) });
  };

  const removeSize = (size: string) => {
    onFilterChange({ sizes: filters.sizes.filter((s) => s !== size) });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.priceRange[1] < 1000 ||
    filters.availability !== 'all' ||
    filters.colors.length > 0 ||
    filters.sizes.length > 0;

  return (
    <div
      id="active-filters-bar"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-slate-800"
    >
      {/* Left: Product count & active filter chips */}
      <div className="flex flex-wrap items-center gap-2">
        {onToggleMobileFilters && (
          <button
            id="btn-mobile-filter-drawer-open"
            onClick={onToggleMobileFilters}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold shadow-xs cursor-pointer mr-2"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
        )}

        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">
          {totalProducts} Items Available
        </span>

        {/* Category Chip */}
        {filters.category !== 'all' && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
            <span>Category: {filters.category}</span>
            <button
              onClick={() => onFilterChange({ category: 'all' })}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        )}

        {/* Search Query Chip */}
        {filters.searchQuery && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
            <span>Search: &ldquo;{filters.searchQuery}&rdquo;</span>
            <button
              onClick={() => onFilterChange({ searchQuery: '' })}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        )}

        {/* Max Price Chip */}
        {filters.priceRange[1] < 1000 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
            <span>Under {formatPrice(filters.priceRange[1])}</span>
            <button
              onClick={() => onFilterChange({ priceRange: [0, 1000] })}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        )}

        {/* Availability Chip */}
        {filters.availability !== 'all' && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700">
            <span>{filters.availability === 'in-stock' ? 'In Stock' : 'On Sale'}</span>
            <button
              onClick={() => onFilterChange({ availability: 'all' })}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        )}

        {/* Color Chips */}
        {filters.colors.map((c) => (
          <span
            key={c}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700"
          >
            <span>Color: {c}</span>
            <button
              onClick={() => removeColor(c)}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {/* Size Chips */}
        {filters.sizes.map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700"
          >
            <span>Size: {s}</span>
            <button
              onClick={() => removeSize(s)}
              className="hover:text-red-500 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {/* Clear All */}
        {hasActiveFilters && (
          <button
            id="btn-clear-all-filter-chips"
            onClick={onResetFilters}
            className="text-xs font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Right: Sort Dropdown in Professional Polish layout */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
          Sort by:
        </span>
        <select
          id="select-product-sort"
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
          className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-1.5 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-hidden cursor-pointer"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest Arrivals</option>
        </select>
      </div>
    </div>
  );
};
