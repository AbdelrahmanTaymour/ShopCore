import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { StarRating } from "./StarRating";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0] ?? "/img/placeholder.png";

  return (
    <Link
      href={`/product/${product.id}`}
      className="flex flex-col group cursor-pointer"
    >
      <div className="w-full aspect-square max-h-[340px] bg-grey-50 rounded-20 overflow-hidden mb-3.5 transition-transform duration-200 group-hover:scale-[1.02]">
        <Image
          src={image}
          width={1000}
          height={1000}
          draggable="false"
          alt={product.name}
          className="size-full object-cover transition-transform duration-200 group-hover:scale-110"
        />
      </div>
      <h3 className="font-bold text-black mb-1 group-hover:text-gray-700">
        {product.name}
      </h3>
      <StarRating
        rating={product.ratingAvg}
        reviewCount={product.ratingCount}
      />
      <div className="flex items-center gap-2.5 font-bold text-xl text-black mt-1">
        <span>${product.price}</span>
        {product.originalPrice && (
          <span className="text-gray-400 line-through font-semibold text-lg">
            ${product.originalPrice}
          </span>
        )}
        {product.discountPercent && (
          <span className="bg-discount bg-opacity-10 text-discount text-xs font-medium px-2 py-0.5 rounded-full">
            -{product.discountPercent}%
          </span>
        )}
      </div>
    </Link>
  );
}
