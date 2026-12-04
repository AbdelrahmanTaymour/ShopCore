"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";

const DELIVERY_FEE = 15;
// Demo promo code — applies a flat 20% off the subtotal, matching the
// reference design's "Discount (-20%)" line. No backend promo endpoint yet.
const PROMO_CODE = "SHOP20";
const PROMO_DISCOUNT_PERCENT = 20;

export function OrderSummary({
  subtotal,
  hasItems,
}: {
  subtotal: number;
  hasItems: boolean;
}) {
  const router = useRouter();
  const promoInputId = useId();
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const discountPercent = appliedPromo ? PROMO_DISCOUNT_PERCENT : 0;
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const deliveryFee = hasItems ? DELIVERY_FEE : 0;
  const total = subtotal - discountAmount + deliveryFee;

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setAppliedPromo(promoInput.trim().toUpperCase());
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid promo code.");
    }
  }

  return (
    <section
      aria-label="Order summary"
      className="lg:col-span-5 border border-black/10 rounded-[20px] p-5 sm:p-6 bg-white space-y-5"
    >
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
        Order Summary
      </h2>

      <dl className="space-y-3 sm:space-y-4 text-base sm:text-lg">
        <div className="flex justify-between items-center">
          <dt className="text-black/60">Subtotal</dt>
          <dd className="font-bold text-black">${subtotal}</dd>
        </div>
        {discountPercent > 0 && (
          <div className="flex justify-between items-center">
            <dt className="text-black/60">Discount (-{discountPercent}%)</dt>
            <dd className="font-bold text-discount">-${discountAmount}</dd>
          </div>
        )}
        <div className="flex justify-between items-center">
          <dt className="text-black/60">Delivery Fee</dt>
          <dd className="font-bold text-black">${deliveryFee}</dd>
        </div>
      </dl>

      <div className="border-t border-black/10" />

      <div className="flex justify-between items-center text-lg sm:text-xl">
        <span className="text-black font-normal">Total</span>
        <span className="font-bold text-2xl text-black">${total}</span>
      </div>

      <form
        onSubmit={handleApplyPromo}
        className="flex items-center gap-2.5 sm:gap-3 pt-2"
      >
        <label htmlFor={promoInputId} className="sr-only">
          Promo code
        </label>
        <input
          id={promoInputId}
          type="text"
          value={promoInput}
          onChange={(e) => setPromoInput(e.target.value)}
          placeholder="Add promo code"
          className="flex-1 min-w-0 px-4 sm:px-4.5 py-2.5 sm:py-3 bg-grey-100 rounded-full text-xs sm:text-sm placeholder:text-black/40 focus:outline-none focus:ring-1 focus:ring-black"
        />
        <button
          type="submit"
          className="bg-black hover:bg-black/85 text-white font-medium px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2"
        >
          Apply
        </button>
      </form>
      <p role="alert" aria-live="polite" className="text-xs -mt-3 min-h-[1em]">
        {promoError && <span className="text-discount">{promoError}</span>}
        {appliedPromo && !promoError && (
          <span className="text-green-600">Promo code applied!</span>
        )}
      </p>

      <Button
        bgColor="dark"
        className="w-full px-6 py-3.5 sm:py-4 text-sm flex items-center justify-center gap-2"
        onClick={() => router.push("/checkout")}
      >
        <span>Go to Checkout</span>
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M14 5l7 7m0 0l-7 7m7-7H3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
      </Button>
    </section>
  );
}
