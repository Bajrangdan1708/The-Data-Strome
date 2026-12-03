"use client";

import React from "react";
import { Bookmark, Check, Plus } from "lucide-react";
import type { Product } from "@/types/catalog";
import { formatInr } from "@/lib/currency";
import { ProductIllustration } from "./ProductIllustration";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  cartQuantity: number;
  onAddToCart: (productId: string) => void;
  onToggleFavorite: (productId: string) => void;
  onInspect: (product: Product) => void;
}

export const ProductCard = React.memo(function ProductCard({
  product,
  isFavorite,
  cartQuantity,
  onAddToCart,
  onToggleFavorite,
  onInspect,
}: ProductCardProps) {
  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)]"
    >
      {/* Top schematic viewport */}
      <div className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
        <div className="flex items-center justify-between px-1 pb-1">
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-secondary)]">
            {product.sku}
          </span>
          <span
            className={`font-mono-tech rounded-[2px] border px-1.5 py-0.5 text-[10px] font-medium uppercase ${
              product.inStock
                ? "border-[var(--accent-secondary)] text-[var(--accent-secondary)]"
                : "border-[var(--border-strong)] text-[var(--text-secondary)]"
            }`}
          >
            {product.inStock
              ? `In Stock (${product.leadTimeDays}d)`
              : `Backorder (${product.leadTimeDays}d)`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`View technical sheet for ${product.name}`}
          className="block w-full text-left text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          <ProductIllustration
            type={product.illustration}
            swatchHex={product.swatchHex}
            sku={product.sku}
          />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
              {product.category} / {product.material}
            </p>
            <h3 className="mt-0.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="text-left hover:text-[var(--accent-primary)]"
              >
                {product.name}
              </button>
            </h3>
          </div>
          <span className="font-mono-tech shrink-0 text-sm font-semibold text-[var(--text-primary)]">
            {formatInr(product.priceInr)}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {product.summary}
        </p>

        {/* Technical specs table */}
        <dl className="mt-3 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)] text-[11px]">
          <div className="flex justify-between py-1">
            <dt className="text-[var(--text-secondary)]">Dimensions</dt>
            <dd className="font-mono-tech">{product.dimensionsMm} mm</dd>
          </div>
          <div className="flex justify-between py-1">
            <dt className="text-[var(--text-secondary)]">Mass</dt>
            <dd className="font-mono-tech">{product.weightGrams} g</dd>
          </div>
          {product.specs[0] && (
            <div className="flex justify-between py-1">
              <dt className="text-[var(--text-secondary)]">
                {product.specs[0].label}
              </dt>
              <dd className="font-mono-tech">{product.specs[0].value}</dd>
            </div>
          )}
        </dl>

        {/* Actions (sharp rectangular buttons, no pill radius) */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            data-testid={`add-to-cart-${product.id}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--text-primary)] bg-[var(--text-primary)] px-3 py-2 text-xs font-medium text-[var(--bg-surface)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-contrast)]"
          >
            {cartQuantity > 0 ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Add Another ({cartQuantity} in cart)</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${product.name} from saved items`
                : `Save ${product.name}`
            }
            data-testid={`toggle-favorite-${product.id}`}
            className={`flex h-[34px] w-[38px] items-center justify-center rounded-[2px] border transition-colors ${
              isFavorite
                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-contrast)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>
    </article>
  );
});
