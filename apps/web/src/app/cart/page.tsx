"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAppSelector } from "@/hook/useAppRedux";
import { BigHeading } from "@/components/common/BigHeading";
import { CartItemsList } from "@/components/forPages/cart/CartItemsList";
import { OrderSummary } from "@/components/forPages/cart/OrderSummary";
import { EmptyCart } from "@/components/forPages/cart/EmptyCart";
import { CartSkeleton } from "@/components/forPages/cart/CartSkeleton";

export default function CartPage() {
  const items = useAppSelector((state) => state.cart.items);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <nav aria-label="Breadcrumb" className="py-5 sm:py-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-black/60">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-black">
            Cart
          </li>
        </ol>
      </nav>

      <BigHeading
        title="Your Cart"
        tag="h1"
        className="text-3xl sm:text-[40px] leading-tight mb-6 sm:mb-8"
      />

      {!mounted ? (
        <CartSkeleton />
      ) : items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <CartItemsList items={items} />
          <OrderSummary subtotal={subtotal} hasItems={items.length > 0} />
        </div>
      )}
    </main>
  );
}
