import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

export interface ThemeState {
  mode: ThemeMode;
  hydrated: boolean;
}

const initialState: ThemeState = {
  mode: "light",
  hydrated: false,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      state.hydrated = true;
    },
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.hydrated = true;
    },
    hydrateTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      state.hydrated = true;
    },
  },
});

export const { setTheme, toggleTheme, hydrateTheme } = themeSlice.actions;

export default themeSlice.reducer;
