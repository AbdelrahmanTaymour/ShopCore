import Link from "next/link";
import { notFound } from "next/navigation";
import { AxiosError } from "axios";
import {
  getProduct,
  getRecommendations,
  getReviews,
} from "@/services/axios/requests/products";
import { ProductGallery } from "@/components/forPages/product/ProductGallery";
import { ProductPurchasePanel } from "@/components/forPages/product/ProductPurchasePanel";
import { ReviewsSection } from "@/components/forPages/product/ReviewsSection";
import { ProductSection } from "@/components/forPages/home/ProductSection";
import { Product, Review } from "@/types/product";

type ProductPageProps = {
  params: { id: string };
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
  let product: Product;
  try {
    product = await getProduct(params.id);
  } catch (err) {
    // Only an actual 404 means "this product doesn't exist" — a 429, a 5xx,
    // or a network blip is a transient failure and should surface as a
    // retryable error (via the route's error.tsx boundary), not a false
    // "not found".
    if (err instanceof AxiosError && err.response?.status === 404) {
      notFound();
    }
    throw err;
  }

  const [reviewsResult, recommendationsResult] = await Promise.allSettled([
    getReviews(params.id),
    getRecommendations(params.id),
  ]);

  const reviews: Review[] =
    reviewsResult.status === "fulfilled" ? reviewsResult.value : [];
  const recommendations: Product[] =
    recommendationsResult.status === "fulfilled"
      ? recommendationsResult.value
      : [];

  return (
    <main>
      <section className="max-w-[1240px] mx-auto px-4 pt-6 pb-4">
        <nav className="flex items-center space-x-2 text-sm text-black/70 font-medium">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-black">
            Shop
          </Link>
          <span>/</span>
          <span className="text-black capitalize">{product.category}</span>
        </nav>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>
          <div className="lg:col-span-5">
            <ProductPurchasePanel product={product} />
          </div>
        </div>
      </section>

      <ReviewsSection productId={product.id} initialReviews={reviews} />

      <ProductSection
        title="You Might Also Like"
        products={recommendations}
        viewAllHref="/shop"
      />
    </main>
  );
}
