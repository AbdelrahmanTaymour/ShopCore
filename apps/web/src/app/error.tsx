"use client";

import { useEffect } from "react";
import { normalizeApiError } from "@/services/axios";
import { Button } from "@/components/common/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const normalized = normalizeApiError(error);

  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <h1 className="font-integralCF font-black text-2xl md:text-3xl uppercase tracking-tight mb-3">
        Something went wrong
      </h1>
      <p className="text-black/60 text-sm max-w-md mb-8">
        {normalized.message}
      </p>
      <div className="flex items-center gap-3">
        <Button
          bgColor="dark"
          className="px-8 py-3 text-sm"
          onClick={() => reset()}
        >
          Try Again
        </Button>
        <a
          href="/"
          className="px-8 py-3 text-sm rounded-full border border-black/10 hover:bg-grey-100 transition-colors"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
