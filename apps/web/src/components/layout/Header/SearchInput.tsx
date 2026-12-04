"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import useDebounce from "@/hook/useDebounce";
import { useSearchProducts } from "@/hook/useSearchProducts";
import { SearchResultItem } from "./SearchResultItem";

type SearchInputProps = {
  shouldAutoFocus?: boolean;
};

function SearchInput({ shouldAutoFocus = false }: SearchInputProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState("");

  const debouncedQuery = useDebounce(value, 500, 2);
  const { data, isLoading, isError } = useSearchProducts(debouncedQuery);

  const isSearching =
    isLoading || (value.trim().length >= 2 && value !== debouncedQuery);

  useEffect(() => {
    if (!shouldAutoFocus) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 0);

    return () => clearTimeout(timer);
  }, [shouldAutoFocus]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setIsOpen(true);
    setValue(e.target.value);
  }, []);

  const handleBlur = () => {
    // small delay so a click on a result registers before the dropdown closes
    setTimeout(() => setIsOpen(false), 150);
  };

  const handleClear = () => {
    setValue("");
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(value.trim())}`);
    }
  };

  return (
    <label
      htmlFor="searchInput"
      onClick={() => setIsOpen(true)}
      onBlur={handleBlur}
      className="relative flex w-full rounded-full bg-grey-100 p-3 transition-all max-xl:shadow-md"
    >
      <svg
        className="ml-2 size-5 shrink-0 opacity-40"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
      <input
        ref={inputRef}
        id="searchInput"
        value={value}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSubmit(e);
          }
        }}
        className="ml-4 w-full bg-transparent pr-2 outline-none text-sm [&::-webkit-search-cancel-button]:appearance-none"
        maxLength={60}
        placeholder="Search for products..."
        type="text"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="my-auto mr-2 opacity-40 hover:opacity-70"
          aria-label="Clear search"
        >
          <svg
            className="size-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M6 18L18 6M6 6l12 12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
            />
          </svg>
        </button>
      )}

      <div
        onMouseDown={(e) => e.stopPropagation()}
        className={`${isOpen && value.length >= 2 ? "scale-y-100" : "scale-y-0 pointer-events-none"} ${
          isSearching || isError || (data && data.length >= 0)
            ? "border p-3 pr-0"
            : "border-0 p-0"
        } absolute left-0 top-14 z-40 m-0 flex max-h-96 w-full origin-top flex-col items-center justify-center overflow-hidden rounded-20 bg-grey-100 shadow-md transition-all`}
      >
        {isSearching ? (
          <div className="flex items-center justify-center gap-2 py-9 text-sm text-black/60">
            <span className="size-5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
            <span>Searching…</span>
          </div>
        ) : isError || data?.length === 0 ? (
          <span className="py-9 font-semibold">No products found</span>
        ) : (
          <div className="w-full overflow-y-auto *:border-b *:border-b-gray-300 last:*:border-b-0">
            {data?.map((product) => (
              <SearchResultItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </label>
  );
}

export default memo(SearchInput);
