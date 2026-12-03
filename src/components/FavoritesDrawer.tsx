"use client";

import React, { useCallback, useEffect } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectFavoriteProducts } from "@/store/selectors";
import { formatInr } from "@/lib/currency";
import { addToCart, setCartOpen } from "@/store/slices/cartSlice";
import {
  clearFavorites,
  removeFavorite,
  setFavoritesOpen,
} from "@/store/slices/favoritesSlice";

export const FavoritesDrawer = React.memo(function FavoritesDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.favorites.isOpen);
  const favorites = useAppSelector(selectFavoriteProducts);

  const handleClose = useCallback(() => {
    dispatch(setFavoritesOpen(false));
  }, [dispatch]);

  const handleMoveToCart = useCallback(
    (productId: string) => {
      dispatch(addToCart(productId));
      dispatch(setFavoritesOpen(false));
      dispatch(setCartOpen(true));
    },
    [dispatch]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Hardware List"
      data-testid="favorites-drawer"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div>
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider uppercase">
              Saved Hardware
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {favorites.length} bookmarked item
              {favorites.length === 1 ? "" : "s"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close saved items drawer"
            className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {favorites.length === 0 ? (
            <div className="border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center">
              <p className="text-xs font-medium text-[var(--text-primary)]">
                No saved hardware yet.
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Use the bookmark button on any product card to save SKUs for
                comparison.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {favorites.map((product) => (
                <li
                  key={product.id}
                  data-testid={`favorite-item-${product.id}`}
                  className="py-4 first:pt-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                        {product.sku}
                      </p>
                      <h3 className="text-sm font-medium">{product.name}</h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {product.category} / {product.material}
                      </p>
                    </div>
                    <span className="font-mono-tech text-sm font-semibold">
                      {formatInr(product.priceInr)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(product.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--text-primary)] bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-surface)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFavorite(product.id))}
                      aria-label={`Remove ${product.name} from saved items`}
                      className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {favorites.length > 0 && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4">
            <button
              type="button"
              onClick={() => dispatch(clearFavorites())}
              className="w-full rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--border-strong)]"
            >
              Clear Saved List
            </button>
          </div>
        )}
      </div>
    </div>
  );
});
