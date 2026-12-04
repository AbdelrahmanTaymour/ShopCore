import {
  listProducts,
  ListProductsParams,
} from "@/services/axios/requests/products";
import { ProductCard } from "@/components/common/ProductCard";
import { FiltersSidebar } from "@/components/forPages/shop/FiltersSidebar";
import { MobileFiltersDrawer } from "@/components/forPages/shop/MobileFiltersDrawer";
import { SortDropdown } from "@/components/forPages/shop/SortDropdown";
import { Pagination } from "@/components/forPages/shop/Pagination";

type ShopPageProps = {
  searchParams: {
    category?: string;
    dressStyle?: string;
    minPrice?: string;
    maxPrice?: string;
    colors?: string | string[];
    sizes?: string | string[];
    sort?: "popular" | "price_asc" | "price_desc";
    page?: string;
  };
};

const PAGE_SIZE = 6;

function toArray(value?: string | string[]): string[] | undefined {
  if (!value) return undefined;
  return Array.isArray(value) ? value : [value];
}

function buildParams(
  searchParams: ShopPageProps["searchParams"],
): ListProductsParams {
  return {
    category: searchParams.category || undefined,
    dressStyle: searchParams.dressStyle || undefined,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    colors: toArray(searchParams.colors),
    sizes: toArray(searchParams.sizes),
    sort: searchParams.sort ?? "popular",
    page: searchParams.page ? Number(searchParams.page) : 1,
    limit: PAGE_SIZE,
  };
}

function buildQueryString(
  searchParams: ShopPageProps["searchParams"],
  overrides: { page?: number },
) {
  const params = new URLSearchParams();
  if (searchParams.category) params.set("category", searchParams.category);
  if (searchParams.dressStyle)
    params.set("dressStyle", searchParams.dressStyle);
  if (searchParams.minPrice) params.set("minPrice", searchParams.minPrice);
  if (searchParams.maxPrice) params.set("maxPrice", searchParams.maxPrice);
  toArray(searchParams.colors)?.forEach((c) => params.append("colors", c));
  toArray(searchParams.sizes)?.forEach((s) => params.append("sizes", s));
  if (searchParams.sort) params.set("sort", searchParams.sort);
  params.set("page", String(overrides.page ?? searchParams.page ?? 1));
  return params.toString();
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const queryParams = buildParams(searchParams);

  let items: Awaited<ReturnType<typeof listProducts>>["items"] = [];
  let total = 0;
  try {
    const result = await listProducts(queryParams);
    items = result.items;
    total = result.total;
  } catch {
    // Resilient fetch: a failed request renders an empty-state grid instead
    // of crashing the page (same pattern as Home/PDP's safe-fetch wrappers).
    items = [];
    total = 0;
  }

  const page = queryParams.page ?? 1;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(page * PAGE_SIZE, total);

  const pageTitle = searchParams.dressStyle || searchParams.category || "Shop";

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <nav aria-label="Breadcrumb" className="py-5">
        <ol className="flex items-center space-x-2 text-sm text-black/50">
          <li>
            <a href="/" className="hover:text-black transition-colors">
              Home
            </a>
          </li>
          <li>/</li>
          <li aria-current="page" className="font-medium text-black capitalize">
            {pageTitle}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <FiltersSidebar />

        <section className="lg:col-span-3">
          {/* Mobile: title + filter icon on one row, count below. */}
          <div className="flex items-center justify-between mb-1 lg:hidden">
            <h1 className="text-2xl font-extrabold text-black tracking-tight capitalize">
              {pageTitle}
            </h1>
            <MobileFiltersDrawer />
          </div>
          <div className="flex items-center justify-between mb-6 pb-2 gap-4 lg:hidden">
            <span className="text-sm text-black/60">
              {total === 0
                ? "No products found"
                : `Showing ${rangeStart}-${rangeEnd} of ${total} Products`}
            </span>
            <SortDropdown />
          </div>

          {/* Desktop: title + count + sort on one row. */}
          <div className="hidden lg:flex items-baseline justify-between mb-6 pb-2 gap-4">
            <h1 className="text-3xl font-extrabold text-black tracking-tight capitalize">
              {pageTitle}
            </h1>
            <div className="flex items-center gap-4 text-sm text-black/60">
              <span>
                {total === 0
                  ? "No products found"
                  : `Showing ${rangeStart}-${rangeEnd} of ${total} Products`}
              </span>
              <SortDropdown />
            </div>
          </div>

          {items.length === 0 ? (
            <div className="py-20 text-center text-black/50">
              No products match these filters. Try clearing some filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="border-t border-black/10 mt-10 mb-6" />

          <Pagination
            page={page}
            totalPages={totalPages}
            buildHref={(p) =>
              `/shop?${buildQueryString(searchParams, { page: p })}`
            }
          />
        </section>
      </div>
    </main>
  );
}
