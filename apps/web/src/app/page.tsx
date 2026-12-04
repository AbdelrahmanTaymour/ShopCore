import { Hero } from "@/components/forPages/home/Hero";
import { BrandStrip } from "@/components/forPages/home/BrandStrip";
import { ProductSection } from "@/components/forPages/home/ProductSection";
import { DressStyleSection } from "@/components/forPages/home/DressStyleSection";
import { Testimonials } from "@/components/forPages/home/Testimonials";
import { listProducts } from "@/services/axios/requests/products";
import { Product } from "@/types/product";

async function safeListProducts(
  params: Parameters<typeof listProducts>[0],
): Promise<Product[]> {
  try {
    const result = await listProducts(params);
    return result.items;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [newArrivals, topSelling] = await Promise.all([
    safeListProducts({ sort: "popular", page: 1, limit: 4 }),
    safeListProducts({ sort: "popular", page: 2, limit: 4 }),
  ]);

  return (
    <main>
      <Hero />
      <BrandStrip />
      <ProductSection title="New Arrivals" products={newArrivals} />
      <ProductSection title="Top Selling" products={topSelling} />
      <DressStyleSection />
      <Testimonials />
    </main>
  );
}
