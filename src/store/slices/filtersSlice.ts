import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  MaterialFinish,
  ProductCategory,
  SortOption,
} from "@/types/catalog";

export const PRICE_BOUND_MIN = 0;
export const PRICE_BOUND_MAX = 56000;

export interface FiltersState {
  searchQuery: string;
  categories: ProductCategory[];
  materials: MaterialFinish[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: SortOption;
}

const initialState: FiltersState = {
  searchQuery: "",
  categories: [],
  materials: [],
  minPrice: PRICE_BOUND_MIN,
  maxPrice: PRICE_BOUND_MAX,
  inStockOnly: false,
  sortBy: "sku",
};

function toggleArrayItem<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((entry) => entry !== value)
    : [...list, value];
}

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleCategory(state, action: PayloadAction<ProductCategory>) {
      state.categories = toggleArrayItem(state.categories, action.payload);
    },
    toggleMaterial(state, action: PayloadAction<MaterialFinish>) {
      state.materials = toggleArrayItem(state.materials, action.payload);
    },
    setMinPrice(state, action: PayloadAction<number>) {
      const clamped = Math.max(
        PRICE_BOUND_MIN,
        Math.min(action.payload, state.maxPrice)
      );
      state.minPrice = clamped;
    },
    setMaxPrice(state, action: PayloadAction<number>) {
      const clamped = Math.min(
        PRICE_BOUND_MAX,
        Math.max(action.payload, state.minPrice)
      );
      state.maxPrice = clamped;
    },
    setPriceRange(
      state,
      action: PayloadAction<{ min: number; max: number }>
    ) {
      const min = Math.max(PRICE_BOUND_MIN, action.payload.min);
      const max = Math.min(PRICE_BOUND_MAX, action.payload.max);
      state.minPrice = Math.min(min, max);
      state.maxPrice = Math.max(min, max);
    },
    setInStockOnly(state, action: PayloadAction<boolean>) {
      state.inStockOnly = action.payload;
    },
    setSortBy(state, action: PayloadAction<SortOption>) {
      state.sortBy = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const {
  setSearchQuery,
  toggleCategory,
  toggleMaterial,
  setMinPrice,
  setMaxPrice,
  setPriceRange,
  setInStockOnly,
  setSortBy,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
