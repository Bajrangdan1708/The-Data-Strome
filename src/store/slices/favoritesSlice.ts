import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface FavoritesState {
  ids: string[];
  isOpen: boolean;
}

const initialState: FavoritesState = {
  ids: [],
  isOpen: false,
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const exists = state.ids.includes(action.payload);
      if (exists) {
        state.ids = state.ids.filter((id) => id !== action.payload);
      } else {
        state.ids.push(action.payload);
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
    clearFavorites(state) {
      state.ids = [];
    },
    setFavoritesOpen(state, action: PayloadAction<boolean>) {
      state.isOpen = action.payload;
    },
  },
});

export const {
  toggleFavorite,
  removeFavorite,
  clearFavorites,
  setFavoritesOpen,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
