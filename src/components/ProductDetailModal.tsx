"use client";

import React, { useEffect } from "react";
import { Bookmark, Plus, X } from "lucide-react";
import type { Product } from "@/types/catalog";
import { formatInr } from "@/lib/currency";
import { ProductIllustration } from "./ProductIllustration";

interface ProductDetailModalProps {
  product: Product | null;
  isFavorite: boolean;
  cartQuantity: number;
  onClose: () => void;
  onAddToCart: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
}

export const ProductDetailModal = React.memo(function ProductDetailModal({
  product,
  isFavorite,
  cartQuantity,
  onClose,
  onAddToCart,
  onToggleFavorite,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Specification sheet for ${product.name}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div>
            <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
              {product.sku} / {product.category}
            </span>
            <h2 className="text-base font-semibold">{product.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-2">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <ProductIllustration
              type={product.illustration}
              swatchHex={product.swatchHex}
              sku={product.sku}
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-xs text-[var(--text-secondary)]">
                  {product.material}
                </span>
                <span className="font-mono-tech text-lg font-semibold">
                  {formatInr(product.priceInr)}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {product.summary}
              </p>

              <dl className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)] text-xs">
                <div className="flex justify-between py-1.5">
                  <dt className="text-[var(--text-secondary)]">Dimensions</dt>
                  <dd className="font-mono-tech">{product.dimensionsMm} mm</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="text-[var(--text-secondary)]">Mass</dt>
                  <dd className="font-mono-tech">{product.weightGrams} g</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="text-[var(--text-secondary)]">Dispatch</dt>
                  <dd className="font-mono-tech">
                    {product.inStock
                      ? `In Stock (${product.leadTimeDays} business days)`
                      : `Backorder (${product.leadTimeDays} business days)`}
                  </dd>
                </div>
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-1.5">
                    <dt className="text-[var(--text-secondary)]">
                      {spec.label}
                    </dt>
                    <dd className="font-mono-tech">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onAddToCart(product.id)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
                {cartQuantity > 0
                  ? `Add Another (${cartQuantity} in cart)`
                  : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-pressed={isFavorite}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs font-medium hover:border-[var(--border-strong)]"
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  fill={isFavorite ? "currentColor" : "none"}
                />
                {isFavorite ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
