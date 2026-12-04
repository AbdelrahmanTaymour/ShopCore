import Link from "next/link";

export function EmptyOrders() {
  return (
    <div className="py-20 text-center">
      <p className="text-black/60 mb-6">
        You haven&apos;t placed any orders yet.
      </p>
      <Link
        href="/shop"
        className="inline-block bg-black text-white font-medium px-10 py-3.5 rounded-full hover:bg-neutral-800 transition-colors"
      >
        Start Shopping
      </Link>
    </div>
  );
}
