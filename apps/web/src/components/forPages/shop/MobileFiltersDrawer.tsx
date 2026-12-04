"use client";

import { useEffect, useState } from "react";
import { useFilterFields } from "@/hook/useFilterFields";
import { FiltersFields } from "./FiltersFields";

function FilterIcon() {
  return (
    <svg
      className="w-5 h-5 text-black"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <line x1="4" x2="4" y1="21" y2="14" />
      <line x1="4" x2="4" y1="10" y2="3" />
      <line x1="12" x2="12" y1="21" y2="12" />
      <line x1="12" x2="12" y1="8" y2="3" />
      <line x1="20" x2="20" y1="21" y2="16" />
      <line x1="20" x2="20" y1="12" y2="3" />
      <line x1="1" x2="7" y1="14" y2="14" />
      <line x1="9" x2="15" y1="8" y2="8" />
      <line x1="17" x2="23" y1="16" y2="16" />
    </svg>
  );
}

export function MobileFiltersDrawer() {
  const [open, setOpen] = useState(false);
  const fields = useFilterFields(() => setOpen(false));

  // Lock page scroll while the full-screen drawer is open.
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open filters"
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-grey-100 hover:bg-black/10 shrink-0"
      >
        <FilterIcon />
      </button>

      {/* Always mounted (like MobileNavMenu) so the slide transition plays on
          both open and close, instead of only appearing/disappearing instantly. */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-50 bg-white flex flex-col lg:hidden transition-transform duration-300 ${
          open ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-black/10 shrink-0">
          <h2 className="text-2xl font-bold tracking-tight text-black">
            Filters
          </h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="text-black/60 hover:text-black"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M6 18L18 6M6 6l12 12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4">
          <FiltersFields fields={fields} />
        </div>
      </div>
    </>
  );
}
