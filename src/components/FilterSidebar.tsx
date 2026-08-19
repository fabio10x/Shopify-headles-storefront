import React from 'react';
import { FilterState, Collection } from '../types/shopify';
import { useCurrency } from '../context/CurrencyContext';
import { SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  collections: Collection[];
  totalMatches: number;
}

const AVAILABLE_COLORS = [
  { name: 'Graphite', hex: '#334155' },
  { name: 'Oatmeal', hex: '#d1c7b7' },
  { name: 'Deep Forest', hex: '#1e3a8a' },
  { name: 'Vapor Gray', hex: '#94a3b8' },
  { name: 'Basalt Black', hex: '#0f172a' },
  { name: 'Chalk White', hex: '#f8fafc' },
  { name: 'Cognac', hex: '#b45309' },
  { name: 'Electric Blue', hex: '#2563eb' },
];

const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL', 'EU 41', 'EU 42', 'EU 43'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  collections,
  totalMatches,
}) => {
  const { formatPrice } = useCurrency();

  const handleColorToggle = (colorName: string) => {
    const next = filters.colors.includes(colorName)
      ? filters.colors.filter((c) => c !== colorName)
      : [...filters.colors, colorName];
    onFilterChange({ colors: next });
  };

  const handleSizeToggle = (size: string) => {
    const next = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ sizes: next });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.priceRange[1] < 1000 ||
    filters.availability !== 'all' ||
    filters.colors.length > 0 ||
    filters.sizes.length > 0;

  return (
    <aside
      id="filter-sidebar"
      className="w-full lg:w-64 shrink-0 flex flex-col gap-6 text-sm bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-6 rounded-2xl shadow-xs"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider font-mono">
          <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
          <span>Filters ({totalMatches})</span>
        </div>

        {hasActiveFilters && (
          <button
            id="btn-reset-filters"
            onClick={onResetFilters}
            className="flex items-center gap-1 text-[11px] font-bold text-red-500 hover:text-red-600 uppercase tracking-tight cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-2.5">
          Collection
        </p>
        <div className="flex flex-col gap-1">
          {collections.map((col) => {
            const isSelected = filters.category === col.handle;
            return (
              <button
                key={col.id}
                id={`filter-category-${col.handle}`}
                onClick={() => onFilterChange({ category: col.handle })}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{col.title}</span>
                <span className="text-[10px] opacity-60 font-mono">
                  {col.productsCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price Range Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
            Price Ceiling
          </p>
          <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
            {formatPrice(filters.priceRange[1])}
          </span>
        </div>
        <input
          id="input-filter-max-price"
          type="range"
          min="50"
          max="1000"
          step="25"
          value={filters.priceRange[1]}
          onChange={(e) =>
            onFilterChange({
              priceRange: [filters.priceRange[0], parseFloat(e.target.value)],
            })
          }
          className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-100 dark:bg-slate-800 rounded-full appearance-none"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
          <span>{formatPrice(50)}</span>
          <span>{formatPrice(1000)}+</span>
        </div>
      </div>

      {/* Availability Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-2.5">
          Availability
        </p>
        <div className="space-y-2">
          {[
            { id: 'all', label: 'All Catalog' },
            { id: 'in-stock', label: 'In Stock' },
            { id: 'sale', label: 'On Sale / Markdown' },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-semibold cursor-pointer hover:text-slate-950 dark:hover:text-white"
            >
              <input
                type="radio"
                name="filter-availability"
                id={`radio-avail-${item.id}`}
                checked={filters.availability === item.id}
                onChange={() =>
                  onFilterChange({ availability: item.id as any })
                }
                className="w-4 h-4 text-blue-600 border-slate-300 dark:border-slate-700 dark:bg-slate-800 focus:ring-0 accent-blue-600"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-2.5">
          Color Palette
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {AVAILABLE_COLORS.map((color) => {
            const isSelected = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                id={`filter-color-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleColorToggle(color.name)}
                title={color.name}
                className={`relative flex flex-col items-center gap-1 p-1.5 rounded-xl border text-[9px] text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 font-bold'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/10 shadow-xs flex items-center justify-center"
                  style={{ backgroundColor: color.hex }}
                >
                  {isSelected && (
                    <Check
                      className={`w-2.5 h-2.5 ${
                        color.name === 'Chalk White' || color.name === 'Oatmeal'
                          ? 'text-slate-900'
                          : 'text-white'
                      }`}
                    />
                  )}
                </span>
                <span className="truncate w-full text-slate-600 dark:text-slate-300">
                  {color.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizes Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-2.5">
          Sizes
        </p>
        <div className="flex flex-wrap gap-1.5">
          {AVAILABLE_SIZES.map((size) => {
            const isSelected = filters.sizes.includes(size);
            return (
              <button
                key={size}
                id={`filter-size-${size.replace(/\s+/g, '-')}`}
                onClick={() => handleSizeToggle(size)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
