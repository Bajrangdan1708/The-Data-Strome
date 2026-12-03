"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import { Bookmark, Moon, ShoppingBag, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectCartSubtotalInr,
  selectCartTotalCount,
} from "@/store/selectors";
import { formatInr } from "@/lib/currency";
import { setCartOpen } from "@/store/slices/cartSlice";
import { setFavoritesOpen } from "@/store/slices/favoritesSlice";
import { toggleTheme } from "@/store/slices/themeSlice";
import { siteConfig } from "@/config/site";

export const Header = React.memo(function Header() {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const cartCount = useAppSelector(selectCartTotalCount);
  const cartSubtotal = useAppSelector(selectCartSubtotalInr);
  const favoritesCount = useAppSelector((state) => state.favorites.ids.length);

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const handleOpenFavorites = useCallback(() => {
    dispatch(setFavoritesOpen(true));
  }, [dispatch]);

  const handleOpenCart = useCallback(() => {
    dispatch(setCartOpen(true));
  }, [dispatch]);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <rect width="32" height="32" fill="#141413" />
              <rect
                x="4"
                y="4"
                width="24"
                height="24"
                stroke="#F0EFEA"
                strokeWidth="2"
              />
              <path
                d="M10 9V23M10 16L19 9M14 13L21 23"
                stroke="#F0EFEA"
                strokeWidth="2.2"
                strokeLinecap="square"
              />
              <rect x="20" y="9" width="4" height="4" fill="#D96236" />
            </svg>
            <div className="leading-tight">
              <span className="font-mono-tech block text-xs font-semibold tracking-widest uppercase">
                {siteConfig.shortName}
              </span>
              <span className="block text-[11px] text-[var(--text-secondary)]">
                {siteConfig.domain}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 border-l border-[var(--border-subtle)] pl-6 text-xs font-medium tracking-wide text-[var(--text-secondary)] uppercase md:flex"
          >
            <Link
              href="/"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Hardware Catalog
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Terms
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={
              themeMode === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            data-testid="theme-toggle-button"
            className="flex h-9 items-center gap-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            {themeMode === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleOpenFavorites}
            aria-label={`Saved items (${favoritesCount})`}
            data-testid="favorites-drawer-button"
            className="flex h-9 items-center gap-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Saved</span>
            <span className="font-mono-tech inline-flex min-w-[20px] items-center justify-center rounded-[2px] bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px]">
              {favoritesCount}
            </span>
          </button>

          <button
            type="button"
            onClick={handleOpenCart}
            aria-label={`Open cart (${cartCount} items)`}
            data-testid="cart-drawer-button"
            className="flex h-9 items-center gap-2 rounded-[2px] border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-3 text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Cart</span>
            <span
              data-testid="header-cart-count"
              className="font-mono-tech inline-flex min-w-[20px] items-center justify-center rounded-[2px] bg-black/20 px-1.5 py-0.5 text-[11px]"
            >
              {cartCount}
            </span>
            {cartSubtotal > 0 && (
              <span className="font-mono-tech hidden border-l border-white/30 pl-2 text-[11px] sm:inline">
                {formatInr(cartSubtotal)}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
});
