import Link from "next/link";
import { BigHeading } from "@/components/common/BigHeading";

export default function OrderSuccessPage() {
  return (
    <main className="max-w-[1240px] mx-auto px-4 py-16 sm:py-24 w-full text-center">
      <div
        aria-hidden="true"
        className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
      >
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M5 13l4 4L19 7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
          />
        </svg>
      </div>

      <BigHeading
        title="Payment Successful"
        tag="h1"
        className="text-3xl sm:text-4xl mb-3"
      />
      <p className="text-black/60 max-w-md mx-auto mb-8">
        Thanks for your order! We&apos;ve received your payment and your order
        is being processed. You&apos;ll see its status update shortly.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/shop"
          className="bg-black text-white font-medium px-8 py-3.5 rounded-full text-sm hover:bg-neutral-800 transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/orders"
          className="bg-white text-black border border-black/10 font-medium px-8 py-3.5 rounded-full text-sm hover:bg-grey-100 transition-colors"
        >
          View My Orders
        </Link>
      </div>
    </main>
  );
}
