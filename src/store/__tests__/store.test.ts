import { describe, expect, it } from "vitest";
import { makeStore } from "@/store/store";
import {
  addToCart,
  clearCart,
  removeFromCart,
  updateQuantity,
} from "@/store/slices/cartSlice";
import {
  removeFavorite,
  toggleFavorite,
} from "@/store/slices/favoritesSlice";
import {
  resetFilters,
  setInStockOnly,
  setPriceRange,
  setSearchQuery,
  setSortBy,
  toggleCategory,
  toggleMaterial,
} from "@/store/slices/filtersSlice";
import { setTheme, toggleTheme } from "@/store/slices/themeSlice";
import {
  selectCartSubtotalInr,
  selectCartTotalCount,
  selectFavoriteProducts,
  selectFilteredProducts,
} from "@/store/selectors";

describe("Redux Store Architecture & State Mutations", () => {
  it("mutates cart state predictably via standard dispatch actions", () => {
    const store = makeStore();

    store.dispatch(addToCart("kh-aud-01")); // ₹20,825
    store.dispatch(addToCart("kh-aud-01")); // qty -> 2
    store.dispatch(addToCart("kh-lgt-01")); // ₹25,075, qty -> 1

    expect(selectCartTotalCount(store.getState())).toBe(3);
    expect(selectCartSubtotalInr(store.getState())).toBe(20825 * 2 + 25075);

    store.dispatch(updateQuantity({ productId: "kh-aud-01", quantity: 4 }));
    expect(selectCartTotalCount(store.getState())).toBe(5);

    store.dispatch(removeFromCart("kh-lgt-01"));
    expect(selectCartTotalCount(store.getState())).toBe(4);
    expect(selectCartSubtotalInr(store.getState())).toBe(20825 * 4);

    store.dispatch(updateQuantity({ productId: "kh-aud-01", quantity: 0 }));
    expect(selectCartTotalCount(store.getState())).toBe(0);

    store.dispatch(addToCart("kh-inp-01"));
    store.dispatch(clearCart());
    expect(store.getState().cart.items).toHaveLength(0);
  });

  it("mutates favorites state via standard dispatch actions", () => {
    const store = makeStore();

    store.dispatch(toggleFavorite("kh-msr-01"));
    store.dispatch(toggleFavorite("kh-org-01"));
    expect(selectFavoriteProducts(store.getState()).map((p) => p.id)).toEqual([
      "kh-msr-01",
      "kh-org-01",
    ]);

    store.dispatch(toggleFavorite("kh-msr-01"));
    expect(store.getState().favorites.ids).toEqual(["kh-org-01"]);

    store.dispatch(removeFavorite("kh-org-01"));
    expect(store.getState().favorites.ids).toEqual([]);
  });

  it("filters and sorts products from global filter state", () => {
    const store = makeStore();

    store.dispatch(toggleCategory("Audio"));
    store.dispatch(toggleMaterial("Anodized Aluminum"));
    store.dispatch(setPriceRange({ min: 8500, max: 25500 }));
    store.dispatch(setInStockOnly(true));
    store.dispatch(setSortBy("price_asc"));

    const results = selectFilteredProducts(store.getState());
    expect(results.length).toBeGreaterThan(0);
    for (let i = 0; i < results.length; i++) {
      const p = results[i];
      expect(p.category).toBe("Audio");
      expect(p.material).toBe("Anodized Aluminum");
      expect(p.priceInr).toBeGreaterThanOrEqual(8500);
      expect(p.priceInr).toBeLessThanOrEqual(25500);
      expect(p.inStock).toBe(true);
      if (i > 0) {
        expect(p.priceInr).toBeGreaterThanOrEqual(results[i - 1].priceInr);
      }
    }

    store.dispatch(setSearchQuery("KH-AUD-03"));
    const narrowed = selectFilteredProducts(store.getState());
    expect(narrowed.map((p) => p.sku)).toEqual(["KH-AUD-03"]);

    store.dispatch(resetFilters());
    expect(selectFilteredProducts(store.getState()).length).toBe(36);
  });

  it("preserves memoized selector reference across unrelated cart and theme updates", () => {
    const store = makeStore();
    store.dispatch(toggleCategory("Lighting"));

    const firstRef = selectFilteredProducts(store.getState());
    store.dispatch(addToCart("kh-lgt-01"));
    store.dispatch(toggleTheme());
    const secondRef = selectFilteredProducts(store.getState());

    expect(secondRef).toBe(firstRef);
  });

  it("controls theme mode cleanly from global Redux state", () => {
    const store = makeStore();
    expect(store.getState().theme.mode).toBe("light");

    store.dispatch(toggleTheme());
    expect(store.getState().theme.mode).toBe("dark");

    store.dispatch(setTheme("light"));
    expect(store.getState().theme.mode).toBe("light");
  });
});
