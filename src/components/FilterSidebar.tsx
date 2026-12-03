"use client";

import React, { useCallback } from "react";
import { RotateCcw, Search } from "lucide-react";
import { MATERIAL_FINISHES, PRODUCT_CATEGORIES } from "@/data/products";
import { formatInr } from "@/lib/currency";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectActiveFilterCount,
  selectCategoryCounts,
} from "@/store/selectors";
import {
  PRICE_BOUND_MAX,
  PRICE_BOUND_MIN,
  resetFilters,
  setInStockOnly,
  setMaxPrice,
  setMinPrice,
  setSearchQuery,
  toggleCategory,
  toggleMaterial,
} from "@/store/slices/filtersSlice";
import type { MaterialFinish, ProductCategory } from "@/types/catalog";

export const FilterSidebar = React.memo(function FilterSidebar() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const activeFilterCount = useAppSelector(selectActiveFilterCount);
  const categoryCounts = useAppSelector(selectCategoryCounts);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setSearchQuery(e.target.value));
    },
    [dispatch]
  );

  const handleCategoryToggle = useCallback(
    (category: ProductCategory) => {
      dispatch(toggleCategory(category));
    },
    [dispatch]
  );

  const handleMaterialToggle = useCallback(
    (material: MaterialFinish) => {
      dispatch(toggleMaterial(material));
    },
    [dispatch]
  );

  const handleMinPriceChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number(e.target.value);
      if (!Number.isNaN(value)) {
        dispatch(setMinPrice(value));
      }
    },
    [dispatch]
  );

  const handleMaxPriceChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number(e.target.value);
      if (!Number.isNaN(value)) {
        dispatch(setMaxPrice(value));
      }
    },
    [dispatch]
  );

  const handleInStockChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setInStockOnly(e.target.checked));
    },
    [dispatch]
  );

  const handleReset = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return (
    <aside
      aria-label="Catalog filters"
      className="w-full shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:sticky lg:top-20 lg:w-72 lg:self-start"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div>
          <h2 className="font-mono-tech text-xs font-semibold tracking-wider uppercase">
            Filter Parameters
          </h2>
          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
            {activeFilterCount === 0
              ? "All catalog specifications"
              : `${activeFilterCount} active constraint${activeFilterCount === 1 ? "" : "s"}`}
          </p>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={handleReset}
            data-testid="reset-filters-button"
            className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-5">
        <label
          htmlFor="catalog-search"
          className="font-mono-tech mb-1.5 block text-[11px] font-medium tracking-wider text-[var(--text-secondary)] uppercase"
        >
          Search SKU / Keyword
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[var(--text-secondary)]" />
          <input
            id="catalog-search"
            type="search"
            value={filters.searchQuery}
            onChange={handleSearchChange}
            placeholder="KH-AUD-01, brass, caliper..."
            data-testid="filter-search-input"
            className="w-full rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 pr-2.5 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <fieldset className="mb-5 border-t border-[var(--border-subtle)] pt-4">
        <legend className="font-mono-tech mb-2 text-[11px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
          Category
        </legend>
        <div className="space-y-1.5">
          {PRODUCT_CATEGORIES.map((category) => {
            const checked = filters.categories.includes(category);
            return (
              <label
                key={category}
                className="flex cursor-pointer items-center justify-between py-0.5 text-xs hover:text-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCategoryToggle(category)}
                    data-testid={`filter-category-${category}`}
                    className="h-3.5 w-3.5 rounded-[1px] accent-[var(--accent-primary)]"
                  />
                  <span>{category}</span>
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                  {categoryCounts[category] ?? 0}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="mb-5 border-t border-[var(--border-subtle)] pt-4">
        <legend className="font-mono-tech mb-2 text-[11px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
          Price Range (INR)
        </legend>

        <div className="mb-3 grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="price-min"
              className="block text-[11px] text-[var(--text-secondary)]"
            >
              Min
            </label>
            <input
              id="price-min"
              type="number"
              min={PRICE_BOUND_MIN}
              max={filters.maxPrice}
              value={filters.minPrice}
              onChange={handleMinPriceChange}
              data-testid="filter-price-min"
              className="font-mono-tech mt-0.5 w-full rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="price-max"
              className="block text-[11px] text-[var(--text-secondary)]"
            >
              Max
            </label>
            <input
              id="price-max"
              type="number"
              min={filters.minPrice}
              max={PRICE_BOUND_MAX}
              value={filters.maxPrice}
              onChange={handleMaxPriceChange}
              data-testid="filter-price-max"
              className="font-mono-tech mt-0.5 w-full rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
        </div>

        <label htmlFor="price-max-slider" className="sr-only">
          Maximum price slider
        </label>
        <input
          id="price-max-slider"
          type="range"
          min={PRICE_BOUND_MIN}
          max={PRICE_BOUND_MAX}
          step={500}
          value={filters.maxPrice}
          onChange={handleMaxPriceChange}
          className="spec-range w-full"
        />
        <div className="font-mono-tech mt-1 flex justify-between text-[10px] text-[var(--text-secondary)]">
          <span>{formatInr(PRICE_BOUND_MIN)}</span>
          <span>Up to {formatInr(filters.maxPrice)}</span>
          <span>{formatInr(PRICE_BOUND_MAX)}</span>
        </div>
      </fieldset>

      {/* Material Finish */}
      <fieldset className="mb-5 border-t border-[var(--border-subtle)] pt-4">
        <legend className="font-mono-tech mb-2 text-[11px] font-medium tracking-wider text-[var(--text-secondary)] uppercase">
          Material Finish
        </legend>
        <div className="space-y-1.5">
          {MATERIAL_FINISHES.map((material) => {
            const checked = filters.materials.includes(material);
            return (
              <label
                key={material}
                className="flex cursor-pointer items-center gap-2 py-0.5 text-xs hover:text-[var(--accent-primary)]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleMaterialToggle(material)}
                  data-testid={`filter-material-${material}`}
                  className="h-3.5 w-3.5 rounded-[1px] accent-[var(--accent-primary)]"
                />
                <span>{material}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Availability */}
      <div className="border-t border-[var(--border-subtle)] pt-4">
        <label className="flex cursor-pointer items-center justify-between text-xs">
          <span className="font-medium">Ready to ship only</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={handleInStockChange}
            data-testid="filter-instock-checkbox"
            className="h-4 w-4 rounded-[1px] accent-[var(--accent-primary)]"
          />
        </label>
      </div>
    </aside>
  );
});
