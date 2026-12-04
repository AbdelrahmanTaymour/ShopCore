"use client";

import Link from "next/link";

type MobileNavMenuProps = {
  open: boolean;
  onClose: () => void;
};

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?dressStyle=Formal", label: "On Sale" },
  { href: "/shop", label: "New Arrivals" },
  { href: "/shop", label: "Brands" },
];

export function MobileNavMenu({ open, onClose }: MobileNavMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-50 bg-white transition-transform duration-300 lg:hidden ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between h-24 px-4 border-b border-black/10">
        <span className="font-integralCF font-black text-3xl uppercase tracking-tight">
          SHOP
        </span>
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="text-black hover:opacity-75"
          type="button"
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

      <nav className="flex flex-col px-6 py-8 text-xl font-medium divide-y divide-black/10">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="py-4 hover:text-black/70"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
