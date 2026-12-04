import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

export function SearchResultItem({ product }: { product: Product }) {
  const image = product.images[0] ?? "/img/placeholder.png";

  return (
    <Link
      href={`/product/${product.id}`}
      title={product.name}
      className="flex w-full items-start gap-4 px-2 py-3"
    >
      <div>
        <Image
          src={image}
          width={96}
          height={96}
          alt={product.name}
          className="size-24 rounded-xl object-cover shadow bg-grey-50"
        />
      </div>
      <div className="flex grow flex-wrap items-start justify-between gap-2">
        <h4 className="text-lg font-semibold capitalize">{product.name}</h4>
        <span className="mr-2 rounded-md border border-gray-200 px-3 py-1 capitalize text-black/60">
          {product.category}
        </span>
      </div>
    </Link>
  );
}
