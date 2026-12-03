import { createSelector } from "@reduxjs/toolkit";
import { CATALOG_PRODUCTS } from "@/data/products";
import type { RootState } from "./store";
import {
  PRICE_BOUND_MAX,
  PRICE_BOUND_MIN,
} from "./slices/filtersSlice";
import type { Product } from "@/types/catalog";

const selectProducts: (state: RootState) => Product[] = () => CATALOG_PRODUCTS;
const selectFilters = (state: RootState) => state.filters;
const selectCartItems = (state: RootState) => state.cart.items;
const selectFavoriteIds = (state: RootState) => state.favorites.ids;

export const selectProductMap = createSelector(
  [selectProducts],
  (products): Record<string, Product> => {
    const map: Record<string, Product> = {};
    for (const product of products) {
      map[product.id] = product;
    }
    return map;
  }
);

export const selectFilteredProducts = createSelector(
  [selectProducts, selectFilters],
  (products, filters): Product[] => {
    const query = filters.searchQuery.trim().toLowerCase();
    const hasCategoryFilter = filters.categories.length > 0;
    const hasMaterialFilter = filters.materials.length > 0;

    const filtered = products.filter((product) => {
      if (hasCategoryFilter && !filters.categories.includes(product.category)) {
        return false;
      }
      if (hasMaterialFilter && !filters.materials.includes(product.material)) {
        return false;
      }
      if (
        product.priceInr < filters.minPrice ||
        product.priceInr > filters.maxPrice
      ) {
        return false;
      }
      if (filters.inStockOnly && !product.inStock) {
        return false;
      }
      if (query.length > 0) {
        const haystack =
          `${product.sku} ${product.name} ${product.category} ${product.material} ${product.summary}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case "price_asc":
        sorted.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price_desc":
        sorted.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case "weight_asc":
        sorted.sort((a, b) => a.weightGrams - b.weightGrams);
        break;
      case "sku":
      default:
        sorted.sort((a, b) => a.sku.localeCompare(b.sku));
        break;
    }

    return sorted;
  }
);

export const selectActiveFilterCount = createSelector(
  [selectFilters],
  (filters): number => {
    let count = 0;
    if (filters.searchQuery.trim().length > 0) count += 1;
    count += filters.categories.length;
    count += filters.materials.length;
    if (filters.minPrice > PRICE_BOUND_MIN) count += 1;
    if (filters.maxPrice < PRICE_BOUND_MAX) count += 1;
    if (filters.inStockOnly) count += 1;
    return count;
  }
);

export const selectCartDetailedItems = createSelector(
  [selectCartItems, selectProductMap],
  (items, productMap) =>
    items
      .map((item) => {
        const product = productMap[item.productId];
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          lineTotalInr: product.priceInr * item.quantity,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
);

export const selectCartTotalCount = createSelector(
  [selectCartItems],
  (items): number => items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartSubtotalInr = createSelector(
  [selectCartDetailedItems],
  (detailedItems): number =>
    detailedItems.reduce((sum, item) => sum + item.lineTotalInr, 0)
);

export const selectFavoriteProducts = createSelector(
  [selectFavoriteIds, selectProductMap],
  (ids, productMap): Product[] =>
    ids
      .map((id) => productMap[id])
      .filter((product): product is Product => Boolean(product))
);

export const selectCategoryCounts = createSelector(
  [selectProducts],
  (products): Record<string, number> => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }
);
