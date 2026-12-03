"use client";

import React, { useCallback, useEffect } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectCartDetailedItems,
  selectCartSubtotalInr,
  selectCartTotalCount,
} from "@/store/selectors";
import { formatInr } from "@/lib/currency";
import {
  clearCart,
  removeFromCart,
  setCartOpen,
  updateQuantity,
} from "@/store/slices/cartSlice";

export const CartDrawer = React.memo(function CartDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.cart.isOpen);
  const items = useAppSelector(selectCartDetailedItems);
  const totalCount = useAppSelector(selectCartTotalCount);
  const subtotalInr = useAppSelector(selectCartSubtotalInr);

  const handleClose = useCallback(() => {
    dispatch(setCartOpen(false));
  }, [dispatch]);

  const handleClear = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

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
      aria-label="Shopping Cart"
      data-testid="cart-drawer"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div>
            <h2 className="font-mono-tech text-xs font-semibold tracking-wider uppercase">
              Cart Manifest
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {totalCount} unit{totalCount === 1 ? "" : "s"} selected
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center">
              <p className="text-xs font-medium text-[var(--text-primary)]">
                Your cart is empty.
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Select hardware units from the catalog to build an order sheet.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {items.map(({ product, quantity, lineTotalInr }) => (
                <li
                  key={product.id}
                  data-testid={`cart-item-${product.id}`}
                  className="py-4 first:pt-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                        {product.sku}
                      </p>
                      <h3 className="text-sm font-medium">{product.name}</h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {product.material}
                      </p>
                    </div>
                    <span className="font-mono-tech text-sm font-semibold">
                      {formatInr(lineTotalInr)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              productId: product.id,
                              quantity: quantity - 1,
                            })
                          )
                        }
                        aria-label={`Decrease quantity of ${product.name}`}
                        data-testid={`cart-dec-${product.id}`}
                        className="flex h-7 w-7 items-center justify-center border-r border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span
                        data-testid={`cart-qty-${product.id}`}
                        className="font-mono-tech flex h-7 min-w-[32px] items-center justify-center px-2 text-xs"
                      >
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              productId: product.id,
                              quantity: quantity + 1,
                            })
                          )
                        }
                        aria-label={`Increase quantity of ${product.name}`}
                        data-testid={`cart-inc-${product.id}`}
                        className="flex h-7 w-7 items-center justify-center border-l border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(product.id))}
                      aria-label={`Remove ${product.name} from cart`}
                      data-testid={`cart-remove-${product.id}`}
                      className="inline-flex items-center gap-1 rounded-[2px] border border-transparent px-2 py-1 text-xs text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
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

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="text-[var(--text-secondary)]">
              Hardware Subtotal
            </span>
            <span
              data-testid="cart-subtotal"
              className="font-mono-tech text-base font-semibold text-[var(--text-primary)]"
            >
              {formatInr(subtotalInr)}
            </span>
          </div>
          <p className="mb-4 text-[11px] text-[var(--text-secondary)]">
            Shipping and applicable taxes are calculated at purchase order
            confirmation.
          </p>

          <div className="flex gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                data-testid="cart-clear-button"
                className="rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-medium hover:border-[var(--border-strong)]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handleClose}
              className="flex-1 rounded-[2px] border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-medium text-[var(--accent-contrast)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue Reviewing Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
