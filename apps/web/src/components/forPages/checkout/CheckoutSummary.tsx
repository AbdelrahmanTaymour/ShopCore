"use client";

import { useState } from "react";
import { AxiosError } from "axios";
import { Button } from "@/components/common/Button";
import { normalizeApiError } from "@/services/axios";
import { checkoutRequest } from "@/services/axios/requests/orders";
import { CartItem } from "@/services/redux/slice/cartSlice";

const DELIVERY_FEE = 15;

const ERROR_MESSAGES: Record<string, string> = {
  OUT_OF_STOCK:
    "One of the items in your cart just sold out. Please update your cart and try again.",
  PRODUCT_NOT_FOUND:
    "One of the items in your cart is no longer available. Please update your cart.",
};

export function CheckoutSummary({
  items,
  onOrderPlaced,
}: {
  items: CartItem[];
  onOrderPlaced: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = subtotal + DELIVERY_FEE;

  async function handlePlaceOrder() {
    setSubmitting(true);
    setError(null);
    try {
      const { checkoutUrl } = await checkoutRequest(
        items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      );
      // The order is already created (and stock decremented) server-side at
      // this point, regardless of whether payment is completed — so the
      // local cart should be cleared now, before navigating away to Stripe.
      onOrderPlaced();
      window.location.href = checkoutUrl;
    } catch (err) {
      if (err instanceof AxiosError) {
        const code = (err.response?.data as { error?: string } | undefined)
          ?.error;
        setError(
          (code && ERROR_MESSAGES[code]) || normalizeApiError(err).message,
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-label="Order total"
      className="lg:col-span-5 border border-black/10 rounded-[20px] p-5 sm:p-6 bg-white space-y-5"
    >
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
        Order Total
      </h2>

      <dl className="space-y-3 sm:space-y-4 text-base sm:text-lg">
        <div className="flex justify-between items-center">
          <dt className="text-black/60">Subtotal</dt>
          <dd className="font-bold text-black">${subtotal}</dd>
        </div>
        <div className="flex justify-between items-center">
          <dt className="text-black/60">Delivery Fee</dt>
          <dd className="font-bold text-black">${DELIVERY_FEE}</dd>
        </div>
      </dl>

      <div className="border-t border-black/10" />

      <div className="flex justify-between items-center text-lg sm:text-xl">
        <span className="text-black font-normal">Total</span>
        <span className="font-bold text-2xl text-black">${total}</span>
      </div>

      {error && (
        <p role="alert" aria-live="polite" className="text-sm text-discount">
          {error}
        </p>
      )}

      <Button
        bgColor="dark"
        className="w-full px-6 py-3.5 sm:py-4 text-sm"
        onClick={handlePlaceOrder}
      >
        {submitting ? "Redirecting to payment..." : "Pay with Stripe"}
      </Button>
      <p className="text-xs text-black/50 text-center -mt-2">
        You&apos;ll be redirected to Stripe&apos;s secure checkout.
      </p>
    </section>
  );
}
