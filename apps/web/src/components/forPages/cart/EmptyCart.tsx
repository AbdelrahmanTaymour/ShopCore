import Link from "next/link";

export function EmptyCart() {
  return (
    <div className="py-20 text-center">
      <p className="text-black/60 mb-6">Your cart is empty.</p>
      <Link
        href="/shop"
        className="inline-block bg-black text-white font-medium px-10 py-3.5 rounded-full hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
