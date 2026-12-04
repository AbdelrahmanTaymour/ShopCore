import Link from "next/link";

type PaginationProps = {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
};

function getPageNumbers(page: number, totalPages: number): (number | "...")[] {
  const pages = new Set<number>([1, totalPages, page, page - 1, page + 1]);
  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);

  const result: (number | "...")[] = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push("...");
    result.push(sorted[i]);
  }
  return result;
}

export function Pagination({ page, totalPages, buildHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between flex-wrap gap-3"
    >
      {page > 1 ? (
        <Link
          href={buildHref(page - 1)}
          className="flex items-center gap-2 px-3.5 py-2 border border-black/10 rounded-lg text-sm font-medium text-black hover:bg-grey-100"
        >
          <span>Previous</span>
        </Link>
      ) : (
        <span className="flex items-center gap-2 px-3.5 py-2 border border-black/10 rounded-lg text-sm font-medium text-black/30 cursor-not-allowed">
          <span>Previous</span>
        </span>
      )}

      <div className="flex items-center space-x-1 text-sm font-medium">
        {pageNumbers.map((p, i) =>
          p === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="w-9 h-9 flex items-center justify-center text-black/40"
            >
              ...
            </span>
          ) : p === page ? (
            <span
              key={p}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-grey-100 text-black font-semibold"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={buildHref(p)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-black/60 hover:bg-grey-100"
            >
              {p}
            </Link>
          ),
        )}
      </div>

      {page < totalPages ? (
        <Link
          href={buildHref(page + 1)}
          className="flex items-center gap-2 px-3.5 py-2 border border-black/10 rounded-lg text-sm font-medium text-black hover:bg-grey-100"
        >
          <span>Next</span>
        </Link>
      ) : (
        <span className="flex items-center gap-2 px-3.5 py-2 border border-black/10 rounded-lg text-sm font-medium text-black/30 cursor-not-allowed">
          <span>Next</span>
        </span>
      )}
    </nav>
  );
}
