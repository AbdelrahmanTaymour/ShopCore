"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/common/ProductCard";

type ProductSectionProps = {
  title: string;
  products: Product[];
  viewAllHref?: string;
};

export function ProductSection({
  title,
  products,
  viewAllHref = "/shop",
}: ProductSectionProps) {
  const visibleProducts = products.slice(0, 4);

  if (visibleProducts.length === 0) return null;

  return (
    <section className="py-16 md:py-20 border-b border-grey-100">
      <div className="max-w-[1240px] mx-auto px-4 text-center">
        <h2 className="font-integralCF font-black text-3xl md:text-5xl uppercase tracking-tight mb-12">
          {title}
        </h2>

        {/* Mobile & Tablet (< xl): horizontal Swiper */}
        <div className="xl:hidden text-left">
          <Swiper spaceBetween={16} slidesPerView="auto" className="w-full">
            {visibleProducts.map((product) => (
              <SwiperSlide key={product.id} className="!w-auto">
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop (>= xl): 4-column grid */}
        <div className="hidden xl:grid xl:grid-cols-4 gap-6 text-left">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={viewAllHref}
            className="inline-block border border-black/15 text-black font-medium text-sm  px-16 py-3 rounded-full hover:bg-black hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
