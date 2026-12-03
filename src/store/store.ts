import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import favoritesReducer from "./slices/favoritesSlice";
import filtersReducer from "./slices/filtersSlice";
import themeReducer from "./slices/themeSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      cart: cartReducer,
      favorites: favoritesReducer,
      filters: filtersReducer,
      theme: themeReducer,
    },
  });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
