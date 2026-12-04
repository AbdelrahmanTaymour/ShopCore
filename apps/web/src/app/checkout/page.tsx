"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/hook/useAppRedux";
import { clearCart } from "@/services/redux/slice/cartSlice";
import { BigHeading } from "@/components/common/BigHeading";
import { CheckoutSkeleton } from "@/components/forPages/checkout/CheckoutSkeleton";
import { CheckoutItemsList } from "@/components/forPages/checkout/CheckoutItemsList";
import { CheckoutSummary } from "@/components/forPages/checkout/CheckoutSummary";

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const items = useAppSelector((state) => state.cart.items);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (mounted && !token) {
      router.replace("/login?redirect=/checkout");
    }
  }, [mounted, token, router]);

  if (!mounted || !token) {
    return (
      <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
        <BigHeading
          title="Checkout"
          tag="h1"
          className="text-3xl sm:text-[40px] leading-tight mb-6 sm:mb-8 mt-6"
        />
        <CheckoutSkeleton />
      </main>
    );
  }

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <nav aria-label="Breadcrumb" className="py-5 sm:py-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-black/60">
          <li>
            <Link href="/cart" className="hover:text-black transition-colors">
              Cart
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-black">
            Checkout
          </li>
        </ol>
      </nav>

      <BigHeading
        title="Checkout"
        tag="h1"
        className="text-3xl sm:text-[40px] leading-tight mb-6 sm:mb-8"
      />

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-black/60 mb-6">
            Your cart is empty — add something before checking out.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-black text-white font-medium px-10 py-3.5 rounded-full hover:bg-neutral-800 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <CheckoutItemsList items={items} />
          <CheckoutSummary
            items={items}
            onOrderPlaced={() => dispatch(clearCart())}
          />
        </div>
      )}
    </main>
  );
}
