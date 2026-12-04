"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { StarRating } from "@/components/common/StarRating";
import { Button } from "@/components/common/Button";
import { useAppDispatch } from "@/hook/useAppRedux";
import { addItem } from "@/services/redux/slice/cartSlice";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    dispatch(
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size,
        color,
        quantity,
      }),
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="flex flex-col justify-start">
      <h1 className="font-integralCF font-black text-3xl md:text-[38px] uppercase tracking-tight leading-none mb-3">
        {product.name}
      </h1>

      <div className="mb-4">
        <StarRating
          rating={product.ratingAvg}
          reviewCount={product.ratingCount}
          size="base"
        />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl md:text-3xl font-black text-black">
          ${product.price}
        </span>
        {product.originalPrice && (
          <span className="text-2xl md:text-3xl font-bold text-gray-400 line-through">
            ${product.originalPrice}
          </span>
        )}
        {product.discountPercent && (
          <span className="bg-discount bg-opacity-10 text-discount text-xs font-semibold px-3 py-1 rounded-full">
            -{product.discountPercent}%
          </span>
        )}
      </div>

      <p className="text-black/80 leading-relaxed pb-6 border-b border-black/10">
        {product.description}
      </p>

      {product.colors.length > 0 && (
        <div className="py-5 border-b border-black/10">
          <p className="text-black/80 mb-3">Select Colors</p>
          <div className="flex items-center space-x-3.5">
            {product.colors.map((c) => (
              <button
                key={c}
                aria-label={`Select color ${c}`}
                onClick={() => setColor(c)}
                type="button"
                style={{ backgroundColor: c }}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 ${
                  color === c ? "ring-2 ring-offset-2 ring-black" : ""
                }`}
              >
                {color === c && <span className="text-xs">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div className="py-5 border-b border-black/10">
          <p className="text-black/80 mb-3">Choose Size</p>
          <div className="flex flex-wrap gap-2.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                type="button"
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  size === s
                    ? "bg-black text-white"
                    : "bg-grey-100 text-black/60 hover:bg-black/10"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pt-6 flex items-center gap-4">
        <div className="bg-grey-100 rounded-full px-4 py-3 flex items-center justify-between w-36 sm:w-40">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            type="button"
            className="text-black font-semibold text-lg hover:opacity-60 px-2"
          >
            -
          </button>
          <span className="font-bold text-sm">{quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            type="button"
            className="text-black font-semibold text-lg hover:opacity-60 px-2"
          >
            +
          </button>
        </div>

        <Button
          bgColor="dark"
          className="flex-1 px-6 py-3.5 text-sm"
          onClick={handleAddToCart}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
