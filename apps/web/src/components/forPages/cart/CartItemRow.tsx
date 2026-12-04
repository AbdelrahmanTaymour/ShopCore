"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import { CartItem } from "@/services/redux/slice/cartSlice";
import { useAppDispatch } from "@/hook/useAppRedux";
import { removeItem, updateQuantity } from "@/services/redux/slice/cartSlice";

function TrashIcon() {
  return (
    <svg
      className="w-5 h-5 sm:w-6 sm:h-6 fill-current"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M7 4V2h10v2h5v2h-2v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6H2V4h5zm2-2v2h6V2H9zm1 6v10h2V8h-2zm4 0v10h2V8h-2z" />
    </svg>
  );
}

function CartItemRowImpl({ item }: { item: CartItem }) {
  const dispatch = useAppDispatch();

  const handleDecrease = useCallback(() => {
    dispatch(
      updateQuantity({
        productId: item.productId,
        quantity: item.quantity - 1,
      }),
    );
  }, [dispatch, item.productId, item.quantity]);

  const handleIncrease = useCallback(() => {
    dispatch(
      updateQuantity({
        productId: item.productId,
        quantity: item.quantity + 1,
      }),
    );
  }, [dispatch, item.productId, item.quantity]);

  const handleRemove = useCallback(() => {
    dispatch(removeItem(item.productId));
  }, [dispatch, item.productId]);

  return (
    <li className="flex gap-3.5 sm:gap-4 py-4 sm:py-6 first:pt-0 last:pb-0">
      <div className="w-[98px] h-[98px] sm:w-[124px] sm:h-[124px] rounded-xl sm:rounded-[10px] bg-grey-50 flex-shrink-0 flex items-center justify-center overflow-hidden">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            width={124}
            height={124}
            className="w-full h-full object-cover mix-blend-multiply"
          />
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div className="min-w-0">
            <h3 className="font-bold text-[15px] sm:text-xl text-black leading-snug truncate">
              {item.name}
            </h3>
            {item.size && (
              <p className="text-xs sm:text-sm text-black/60 mt-0.5 sm:mt-1">
                Size: <span className="text-black/80">{item.size}</span>
              </p>
            )}
            {item.color && (
              <p className="text-xs sm:text-sm text-black/60">
                Color: <span className="text-black/80">{item.color}</span>
              </p>
            )}
          </div>
          <button
            aria-label={`Remove ${item.name} from cart`}
            onClick={handleRemove}
            type="button"
            className="text-discount hover:opacity-80 transition-opacity pt-0.5 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
          >
            <TrashIcon />
          </button>
        </div>

        <div className="flex items-center justify-between mt-2 sm:mt-3">
          <span className="font-bold text-lg sm:text-2xl text-black tracking-tight">
            ${item.price * item.quantity}
          </span>
          <div className="flex items-center justify-between bg-grey-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 w-24 sm:w-32">
            <button
              aria-label={`Decrease quantity of ${item.name}`}
              disabled={item.quantity <= 1}
              onClick={handleDecrease}
              type="button"
              className="text-black hover:opacity-60 font-semibold text-base sm:text-lg leading-none px-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              −
            </button>
            <span
              aria-live="polite"
              className="text-xs sm:text-sm font-semibold"
            >
              {item.quantity}
            </span>
            <button
              aria-label={`Increase quantity of ${item.name}`}
              onClick={handleIncrease}
              type="button"
              className="text-black hover:opacity-60 font-semibold text-base sm:text-lg leading-none px-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

// Memoized: with many cart items, updating one item's quantity shouldn't
// re-render every other row.
export const CartItemRow = memo(CartItemRowImpl);
