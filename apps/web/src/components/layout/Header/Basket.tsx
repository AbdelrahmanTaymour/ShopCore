"use client";

import { memo } from "react";
import Link from "next/link";
import { useAppSelector } from "@/hook/useAppRedux";

function Basket() {
  const totalQuantity = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <Link href="/cart" title="Your Cart" className="relative">
      <svg className="size-5 xl:size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
        />
      </svg>
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}

export default memo(Basket);
