"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateTheme, type ThemeMode } from "@/store/slices/themeSlice";

const STORAGE_KEY = "kestrel-theme";

export function ThemeSync() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const hydrated = useAppSelector((state) => state.theme.hydrated);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        dispatch(hydrateTheme(saved));
        return;
      }
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      const initial: ThemeMode = prefersDark ? "dark" : "light";
      dispatch(hydrateTheme(initial));
    } catch {
      dispatch(hydrateTheme("light"));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }, [mode, hydrated]);

  return null;
}
