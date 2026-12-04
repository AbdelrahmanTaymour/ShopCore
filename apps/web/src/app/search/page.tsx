import Link from "next/link";
import { searchProducts } from "@/services/axios/requests/products";
import { SearchResultCard } from "@/components/forPages/search/SearchResultCard";
import { BigHeading } from "@/components/common/BigHeading";

type SearchPageProps = {
  searchParams: { q?: string };
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q?.trim() ?? "";

  let results: Awaited<ReturnType<typeof searchProducts>> = [];
  let errored = false;
  if (query) {
    try {
      results = await searchProducts(query);
    } catch {
      errored = true;
    }
  }

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <nav aria-label="Breadcrumb" className="py-5 sm:py-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-black/60">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-black">
            Search
          </li>
        </ol>
      </nav>

      <BigHeading
        title={query ? `Results for "${query}"` : "Search"}
        tag="h1"
        className="text-2xl sm:text-4xl leading-tight mb-2"
      />

      {!query ? (
        <div className="py-20 text-center text-black/50">
          Use the search bar above to find products by what you&apos;re looking
          for, not just exact keywords.
        </div>
      ) : errored ? (
        <div className="py-20 text-center text-black/50">
          Something went wrong running that search. Please try again.
        </div>
      ) : results.length === 0 ? (
        <div className="py-20 text-center text-black/50">
          {`No products matched ${query}. Try describing what you're looking
          for differently.`}
        </div>
      ) : (
        <>
          <p className="text-sm text-black/60 mb-5">
            {results.length} {results.length === 1 ? "result" : "results"}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {results.map((product) => (
              <SearchResultCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
