"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AxiosError } from "axios";
import {
  Order,
  cancelOrderRequest,
  retryCheckoutRequest,
} from "@/services/axios/requests/orders";
import { normalizeApiError } from "@/services/axios";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { OrderStatusBadge } from "./OrderStatusBadge";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type OrderCardProps = {
  order: Order;
  onOrderChange?: (order: Order) => void;
};

export function OrderCard({ order, onOrderChange }: OrderCardProps) {
  const [isCancelling, setIsCancelling] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const canCancel = order.status === "PENDING";
  const canPay = order.status === "PENDING" || order.status === "CANCELLED";

  async function handleConfirmCancel() {
    setActionError(null);
    setIsCancelling(true);
    try {
      const updated = await cancelOrderRequest(order.id);
      onOrderChange?.(updated);
      setShowCancelConfirm(false);
    } catch (err) {
      setActionError(
        err instanceof AxiosError
          ? normalizeApiError(err).message
          : "Couldn't cancel this order. Please try again.",
      );
      setShowCancelConfirm(false);
    } finally {
      setIsCancelling(false);
    }
  }

  async function handlePay() {
    setActionError(null);
    setIsPaying(true);
    try {
      const { checkoutUrl } = await retryCheckoutRequest(order.id);
      window.location.href = checkoutUrl;
    } catch (err) {
      setActionError(
        err instanceof AxiosError
          ? normalizeApiError(err).message
          : "Couldn't start payment. Please try again.",
      );
      setIsPaying(false);
    }
  }

  return (
    <article className="border border-black/10 rounded-[20px] p-4 sm:p-6 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-black/10">
        <div>
          <p className="text-xs text-black/50">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </p>
          <p className="text-sm text-black/60">{formatDate(order.createdAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <ul className="space-y-4">
        {order.items.map((item) => {
          const image = item.product.images?.[0];
          return (
            <li key={item.id} className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-grey-50 flex-shrink-0 flex items-center justify-center overflow-hidden">
                {image && (
                  <Image
                    src={image}
                    alt=""
                    width={64}
                    height={64}
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.productId}`}
                  className="font-medium text-sm sm:text-base text-black hover:underline truncate block"
                >
                  {item.product.name}
                </Link>
                <p className="text-xs sm:text-sm text-black/60">
                  Qty: {item.quantity}
                </p>
              </div>
              <span className="font-bold text-sm sm:text-base text-black shrink-0">
                ${item.price * item.quantity}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-black/10">
        <span className="text-sm text-black/60">Total</span>
        <span className="font-bold text-lg text-black">${order.total}</span>
      </div>

      {actionError && (
        <p role="alert" className="text-sm text-discount mt-3">
          {actionError}
        </p>
      )}

      {(canCancel || canPay) && (
        <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-black/10">
          {canPay && (
            <button
              type="button"
              onClick={handlePay}
              disabled={isPaying || isCancelling}
              className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPaying
                ? "Redirecting…"
                : order.status === "CANCELLED"
                  ? "Pay Now"
                  : "Complete Payment"}
            </button>
          )}
          {canCancel && (
            <button
              type="button"
              onClick={() => setShowCancelConfirm(true)}
              disabled={isCancelling || isPaying}
              className="px-5 py-2.5 rounded-full border border-black/15 text-black/70 text-sm font-medium hover:bg-grey-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCancelling ? "Cancelling…" : "Cancel Order"}
            </button>
          )}
        </div>
      )}

      <ConfirmDialog
        open={showCancelConfirm}
        title="Cancel this order?"
        description={`Order #${order.id.slice(0, 8).toUpperCase()} will be cancelled and its items released back into stock. This can't be undone.`}
        confirmLabel="Cancel Order"
        cancelLabel="Keep Order"
        destructive
        isConfirming={isCancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setShowCancelConfirm(false)}
      />
    </article>
  );
}
