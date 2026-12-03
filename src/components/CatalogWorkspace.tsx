"use client";

import React, { useCallback, useMemo, useState } from "react";
import { X } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/data/products";
import { formatInr } from "@/lib/currency";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectActiveFilterCount,
  selectFilteredProducts,
} from "@/store/selectors";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import {
  PRICE_BOUND_MAX,
  PRICE_BOUND_MIN,
  resetFilters,
  setInStockOnly,
  setPriceRange,
  setSearchQuery,
  setSortBy,
  toggleCategory,
  toggleMaterial,
} from "@/store/slices/filtersSlice";
import type { Product, SortOption } from "@/types/catalog";
import { CartDrawer } from "./CartDrawer";
import { FavoritesDrawer } from "./FavoritesDrawer";
import { FilterSidebar } from "./FilterSidebar";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";

export function CatalogWorkspace() {
  const dispatch = useAppDispatch();
  const filteredProducts = useAppSelector(selectFilteredProducts);
  const filters = useAppSelector((state) => state.filters);
  const activeFilterCount = useAppSelector(selectActiveFilterCount);
  const cartItems = useAppSelector((state) => state.cart.items);
  const favoriteIds = useAppSelector((state) => state.favorites.ids);

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(
    null
  );

  // Memoized O(1) lookup maps prevent scanning arrays inside each card render
  const cartQuantityById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.productId] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const handleAddToCart = useCallback(
    (productId: string) => {
      dispatch(addToCart(productId));
    },
    [dispatch]
  );

  const handleToggleFavorite = useCallback(
    (productId: string) => {
      dispatch(toggleFavorite(productId));
    },
    [dispatch]
  );

  const handleInspect = useCallback((product: Product) => {
    setInspectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setInspectedProduct(null);
  }, []);

  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      dispatch(setSortBy(e.target.value as SortOption));
    },
    [dispatch]
  );

  const handleResetAll = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-6 sm:px-6">
        {/* Concrete architectural catalog header (no vague hero claims or gradients) */}
        <section className="mb-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
                Specification Catalog / Rev 2026.4
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                Workstation Hardware &amp; Studio Instruments
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
                Milled aluminum enclosures, calibrated measurement gauges, and
                desktop input hardware with published mass, dimensions, and
                dispatch lead times.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-6 border-t border-[var(--border-subtle)] pt-3 md:border-t-0 md:pt-0">
              <div>
                <span className="font-mono-tech block text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                  Catalog SKUs
                </span>
                <span className="font-mono-tech text-lg font-semibold">
                  {CATALOG_PRODUCTS.length}
                </span>
              </div>
              <div className="border-l border-[var(--border-subtle)] pl-6">
                <span className="font-mono-tech block text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                  Matching Filter
                </span>
                <span
                  data-testid="filtered-count"
                  className="font-mono-tech text-lg font-semibold"
                >
                  {filteredProducts.length}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Two-column workspace: Sidebar Filters + Main Product Grid */}
        <div className="flex flex-col gap-6 lg:flex-row">
          <FilterSidebar />

          <section aria-label="Product catalog grid" className="min-w-0 flex-1">
            {/* Toolbar: Active filter tags + Sort selector */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                  Showing {filteredProducts.length} of{" "}
                  {CATALOG_PRODUCTS.length} items
                </span>

                {filters.categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => dispatch(toggleCategory(cat))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] hover:border-[var(--border-strong)]"
                  >
                    <span>Category: {cat}</span>
                    <X className="h-3 w-3" />
                  </button>
                ))}

                {filters.materials.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => dispatch(toggleMaterial(mat))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] hover:border-[var(--border-strong)]"
                  >
                    <span>Material: {mat}</span>
                    <X className="h-3 w-3" />
                  </button>
                ))}

                {(filters.minPrice > PRICE_BOUND_MIN ||
                  filters.maxPrice < PRICE_BOUND_MAX) && (
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        setPriceRange({
                          min: PRICE_BOUND_MIN,
                          max: PRICE_BOUND_MAX,
                        })
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] hover:border-[var(--border-strong)]"
                  >
                    <span>
                      {formatInr(filters.minPrice)} to{" "}
                      {formatInr(filters.maxPrice)}
                    </span>
                    <X className="h-3 w-3" />
                  </button>
                )}

                {filters.inStockOnly && (
                  <button
                    type="button"
                    onClick={() => dispatch(setInStockOnly(false))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] hover:border-[var(--border-strong)]"
                  >
                    <span>Ready to ship</span>
                    <X className="h-3 w-3" />
                  </button>
                )}

                {filters.searchQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => dispatch(setSearchQuery(""))}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] hover:border-[var(--border-strong)]"
                  >
                    <span>Query: &quot;{filters.searchQuery.trim()}&quot;</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="catalog-sort"
                  className="font-mono-tech text-[11px] text-[var(--text-secondary)] uppercase"
                >
                  Sort
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sortBy}
                  onChange={handleSortChange}
                  data-testid="sort-select"
                  className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  <option value="sku">SKU (Default)</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="weight_asc">Mass: Lightest First</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div
                data-testid="empty-filter-state"
                className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center"
              >
                <p className="text-sm font-semibold">
                  No catalog items match the active filter parameters.
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Clear one or more category, material, or price constraints to
                  view matching SKUs.
                </p>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="mt-4 rounded-[2px] border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-contrast)]"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favoriteSet.has(product.id)}
                    cartQuantity={cartQuantityById[product.id] ?? 0}
                    onAddToCart={handleAddToCart}
                    onToggleFavorite={handleToggleFavorite}
                    onInspect={handleInspect}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
      <CartDrawer />
      <FavoritesDrawer />
      <ProductDetailModal
        product={inspectedProduct}
        isFavorite={inspectedProduct ? favoriteSet.has(inspectedProduct.id) : false}
        cartQuantity={
          inspectedProduct ? (cartQuantityById[inspectedProduct.id] ?? 0) : 0
        }
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
