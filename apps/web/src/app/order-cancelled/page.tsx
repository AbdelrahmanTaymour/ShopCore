import Link from "next/link";
import { BigHeading } from "@/components/common/BigHeading";

export default function OrderCancelledPage() {
  return (
    <main className="max-w-[1240px] mx-auto px-4 py-16 sm:py-24 w-full text-center">
      <div
        aria-hidden="true"
        className="w-16 h-16 rounded-full bg-grey-100 flex items-center justify-center mx-auto mb-6"
      >
        <svg
          className="w-8 h-8 text-black/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M6 18L18 6M6 6l12 12"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
      </div>

      <BigHeading
        title="Payment Cancelled"
        tag="h1"
        className="text-3xl sm:text-4xl mb-3"
      />
      <p className="text-black/60 max-w-md mx-auto mb-8">
        Your payment was cancelled and you haven&apos;t been charged. Your order
        is saved as pending — you can try checking out again whenever
        you&apos;re ready.
      </p>

      <Link
        href="/checkout"
        className="inline-block bg-black text-white font-medium px-8 py-3.5 rounded-full text-sm hover:bg-neutral-800 transition-colors"
      >
        Back to Checkout
      </Link>
    </main>
  );
}
