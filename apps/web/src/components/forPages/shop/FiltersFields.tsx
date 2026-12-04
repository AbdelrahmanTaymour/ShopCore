"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import {
  CATEGORIES,
  COLORS,
  DRESS_STYLES,
  MAX_PRICE_BOUND,
  MIN_PRICE_BOUND,
  SIZES,
} from "@/hook/useFilterFields";
import type { FilterFields } from "@/hook/useFilterFields";

function ChevronRight() {
  return (
    <svg
      className="w-4 h-4 text-black/40"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M9 5l7 7-7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
}

function ChevronUpDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-4 h-4 text-black transition-transform ${open ? "" : "rotate-180"}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 15l7-7 7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
}

function CollapsibleSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 border-b border-black/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full mb-4"
      >
        <span className="font-bold text-base text-black">{title}</span>
        <ChevronUpDown open={open} />
      </button>
      {open && children}
    </div>
  );
}

export function FiltersFields({ fields }: { fields: FilterFields }) {
  const {
    category,
    dressStyle,
    minPrice,
    maxPrice,
    colors,
    sizes,
    setMinPrice,
    setMaxPrice,
    toggleCategory,
    toggleDressStyle,
    toggleColor,
    toggleSize,
    applyFilters,
    clearFilters,
  } = fields;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-1">
        {/* Categories */}
        <div className="py-5 space-y-4 text-sm">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => toggleCategory(c)}
              className={`flex items-center justify-between w-full capitalize ${
                category === c ? "text-black font-semibold" : "text-black/70"
              }`}
            >
              <span>{c}</span>
              <ChevronRight />
            </button>
          ))}
        </div>
        <div className="border-b border-black/10" />

        {/* Price */}
        <CollapsibleSection title="Price">
          <div className="px-1 pt-1 pb-2">
            <div className="relative h-6 flex items-center">
              <div className="absolute inset-x-0 h-1.5 bg-grey-100 rounded-full" />
              <div
                className="absolute h-1.5 bg-black rounded-full"
                style={{
                  left: `${(minPrice / MAX_PRICE_BOUND) * 100}%`,
                  right: `${100 - (maxPrice / MAX_PRICE_BOUND) * 100}%`,
                }}
              />
              <input
                type="range"
                min={MIN_PRICE_BOUND}
                max={MAX_PRICE_BOUND}
                value={minPrice}
                onChange={(e) =>
                  setMinPrice(Math.min(Number(e.target.value), maxPrice - 1))
                }
                aria-label="Minimum price"
                className="absolute w-full appearance-none bg-transparent pointer-events-none range-thumb"
              />
              <input
                type="range"
                min={MIN_PRICE_BOUND}
                max={MAX_PRICE_BOUND}
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Math.max(Number(e.target.value), minPrice + 1))
                }
                aria-label="Maximum price"
                className="absolute w-full appearance-none bg-transparent pointer-events-none range-thumb"
              />
            </div>
            <div className="flex justify-between items-center text-xs font-semibold text-black px-0.5 mt-2">
              <span>${minPrice}</span>
              <span>${maxPrice}</span>
            </div>
          </div>
        </CollapsibleSection>

        {/* Colors */}
        <CollapsibleSection title="Colors">
          <div className="grid grid-cols-5 gap-3.5">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-label={c.label}
                onClick={() => toggleColor(c.value)}
                style={{ backgroundColor: c.value }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white border border-black/10 hover:opacity-85 ${
                  colors.includes(c.value)
                    ? "ring-2 ring-offset-1 ring-black"
                    : ""
                }`}
              >
                {colors.includes(c.value) && (
                  <span
                    className={
                      c.value === "#FFFFFF" ? "text-black text-xs" : "text-xs"
                    }
                  >
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </CollapsibleSection>

        {/* Sizes */}
        <CollapsibleSection title="Size">
          <div className="flex flex-wrap gap-2 text-xs">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleSize(s)}
                className={`px-4 py-2.5 rounded-full transition-colors ${
                  sizes.includes(s)
                    ? "bg-black text-white font-medium"
                    : "bg-grey-100 text-black/60 hover:bg-black/10"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </CollapsibleSection>

        {/* Dress Style */}
        <div className="py-5 space-y-4 text-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-base text-black">Dress Style</span>
          </div>
          {DRESS_STYLES.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDressStyle(d)}
              className={`flex items-center justify-between w-full ${
                dressStyle === d ? "text-black font-semibold" : "text-black/70"
              }`}
            >
              <span>{d}</span>
              <ChevronRight />
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 pb-1 space-y-2.5">
        <Button
          bgColor="dark"
          className="w-full px-0 py-3.5 text-sm"
          onClick={applyFilters}
        >
          Apply Filter
        </Button>
        <button
          type="button"
          onClick={clearFilters}
          className="w-full text-center text-sm text-black/60 hover:text-black py-1"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}
