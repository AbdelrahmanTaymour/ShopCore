"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Review } from "@/types/product";
import { useAppSelector } from "@/hook/useAppRedux";
import { createReview } from "@/services/axios/requests/products";
import { normalizeApiError } from "@/services/axios";
import { Button } from "@/components/common/Button";
import { ReviewCard } from "@/components/common/ReviewCard";

type ReviewsSectionProps = {
  productId: string;
  initialReviews: Review[];
};

export function ReviewsSection({
  productId,
  initialReviews,
}: ReviewsSectionProps) {
  const token = useAppSelector((state) => state.auth.token);
  // Auth rehydrates from localStorage post-mount (see authSlice.ts), so the
  // server render — and the very first client paint — never know whether the
  // visitor is logged in. Branching on `token` immediately renders either
  // the "Write a Review" button or the "Log in to write a review" link on
  // the server, and then renders the *other* one as soon as the real token
  // is known, which is exactly the <button> vs <div>/<span> structural
  // mismatch reported here. Default to logged-out (matching the server)
  // until mounted, then swap to the real state — same pattern used for the
  // cart page and the header's account menu.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isLoggedIn = mounted && !!token;

  const [reviews, setReviews] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const review = await createReview(productId, { rating, comment });
      setReviews((prev) => [review, ...prev]);
      setComment("");
      setShowForm(false);
    } catch (err) {
      setError(normalizeApiError(err).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-[1240px] mx-auto px-4">
      <div className="py-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/10">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl md:text-2xl font-bold text-black">
            All Reviews
          </h2>
          <span className="text-base text-black/80">({reviews.length})</span>
        </div>

        {!mounted ? (
          <span
            aria-hidden="true"
            className="inline-block h-9 w-36 rounded-full bg-grey-100 animate-pulse"
          />
        ) : isLoggedIn ? (
          <Button
            bgColor="dark"
            className="px-5 py-2.5 text-sm"
            onClick={() => setShowForm((v) => !v)}
          >
            Write a Review
          </Button>
        ) : (
          <span className="text-base text-black/80">
            <Link
              href="/login"
              className="underline font-medium hover:text-black"
            >
              Log in
            </Link>{" "}
            to write a review
          </span>
        )}
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 border border-black/10 rounded-20 p-6 space-y-4"
        >
          <div>
            <p className="text-base text-black/80 mb-2">Your rating</p>
            <div className="flex gap-1 text-xl">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="leading-none"
                >
                  <span
                    className={n <= rating ? "text-[#FFC633]" : "text-gray-200"}
                  >
                    ★
                  </span>
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={4}
            placeholder="Share your thoughts about this product..."
            className="w-full bg-grey-100 rounded-20 p-4 text-base text-black/90 placeholder:text-black/50 border-none focus:ring-1 focus:ring-black"
          />
          {error && <p className="text-sm text-discount">{error}</p>}
          <Button bgColor="dark" type="submit" className="px-8 py-3 text-sm">
            {submitting ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      )}

      {reviews.length === 0 ? (
        <p className="text-base text-black/80 pb-16">
          No reviews yet — be the first to write one.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-16">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.reviewerName}
              rating={review.rating}
              comment={review.comment}
              date={review.createdAt}
              verified={review.verified}
            />
          ))}
        </div>
      )}
    </section>
  );
}
