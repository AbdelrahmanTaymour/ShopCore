import { ProductCard } from "@/components/common/ProductCard";
import { SearchResult } from "@/types/product";

export function SearchResultCard({ product }: { product: SearchResult }) {
  const matchPercent = Math.round(product.similarity * 100);

  return (
    <div className="relative">
      <span className="absolute top-2 left-2 z-10 bg-black text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
        {matchPercent}% match
      </span>
      <ProductCard product={product} />
    </div>
  );
}
