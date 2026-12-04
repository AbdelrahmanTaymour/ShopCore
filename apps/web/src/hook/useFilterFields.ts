"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export const CATEGORIES = ["shoe", "t-shirt", "trousers", "jacket"];
export const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];
export const COLORS = [
  { label: "Black", value: "#000000" },
  { label: "White", value: "#FFFFFF" },
  { label: "Navy", value: "#1E3A8A" },
  { label: "Olive", value: "#4F583E" },
  { label: "Maroon", value: "#B22222" },
  { label: "Dark Blue", value: "#31344F" },
];
export const SIZES = [
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "Small",
  "Medium",
  "Large",
  "X-Large",
];
export const MIN_PRICE_BOUND = 0;
export const MAX_PRICE_BOUND = 300;

function toggleInArray(arr: string[], value: string): string[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

export function useFilterFields(onApplied?: () => void) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [dressStyle, setDressStyle] = useState(
    searchParams.get("dressStyle") ?? "",
  );
  const [minPrice, setMinPrice] = useState(
    Number(searchParams.get("minPrice") ?? MIN_PRICE_BOUND),
  );
  const [maxPrice, setMaxPrice] = useState(
    Number(searchParams.get("maxPrice") ?? MAX_PRICE_BOUND),
  );
  const [colors, setColors] = useState<string[]>(searchParams.getAll("colors"));
  const [sizes, setSizes] = useState<string[]>(searchParams.getAll("sizes"));

  function toggleCategory(c: string) {
    setCategory((prev) => (prev === c ? "" : c));
  }
  function toggleDressStyle(d: string) {
    setDressStyle((prev) => (prev === d ? "" : d));
  }
  function toggleColor(c: string) {
    setColors((prev) => toggleInArray(prev, c));
  }
  function toggleSize(s: string) {
    setSizes((prev) => toggleInArray(prev, s));
  }

  function applyFilters() {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (dressStyle) params.set("dressStyle", dressStyle);
    if (minPrice > MIN_PRICE_BOUND) params.set("minPrice", String(minPrice));
    if (maxPrice < MAX_PRICE_BOUND) params.set("maxPrice", String(maxPrice));
    colors.forEach((c) => params.append("colors", c));
    sizes.forEach((s) => params.append("sizes", s));

    const sort = searchParams.get("sort");
    if (sort) params.set("sort", sort);
    params.set("page", "1");

    router.push(`/shop?${params.toString()}`);
    onApplied?.();
  }

  function clearFilters() {
    setCategory("");
    setDressStyle("");
    setMinPrice(MIN_PRICE_BOUND);
    setMaxPrice(MAX_PRICE_BOUND);
    setColors([]);
    setSizes([]);
    router.push("/shop");
    onApplied?.();
  }

  return {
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
  };
}

export type FilterFields = ReturnType<typeof useFilterFields>;
