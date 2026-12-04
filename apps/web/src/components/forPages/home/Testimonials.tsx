"use client";

import { useRef } from "react";
import { ReviewCard } from "@/components/common/ReviewCard";

const testimonials = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    name: "Alex K.",
    rating: 5,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered this store. The range of options is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    name: "James L.",
    rating: 5,
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have found this shop. The selection is not only diverse but also on-point with the latest trends.",
  },
];

export function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(direction: "prev" | "next") {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 300;
    el.scrollBy({
      left: direction === "next" ? cardWidth + 20 : -(cardWidth + 20),
      behavior: "smooth",
    });
  }

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <h2 className="font-integralCF font-black text-3xl md:text-5xl uppercase tracking-tight">
            Our Happy Customers
          </h2>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => scrollBy("prev")}
              className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-grey-100 transition-colors"
              type="button"
            >
              ←
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => scrollBy("next")}
              className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-grey-100 transition-colors"
              type="button"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:overflow-visible overflow-x-auto scroll-smooth snap-x snap-mandatory"
        >
          {testimonials.map((t) => (
            <ReviewCard
              key={t.name}
              name={t.name}
              rating={t.rating}
              comment={t.text}
              className="snap-start shrink-0 w-full md:w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
