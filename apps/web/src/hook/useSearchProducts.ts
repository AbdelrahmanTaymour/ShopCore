import { useEffect, useState } from "react";
import { axiosInstance } from "@/services/axios";
import { Product } from "@/types/product";

export function useSearchProducts(query: string) {
  const [data, setData] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!query) {
      setData(null);
      setIsError(false);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    setIsError(false);

    axiosInstance
      .get<Product[]>("/products/search", { params: { q: query } })
      .then((res) => {
        if (!cancelled) setData(res.data);
      })
      .catch(() => {
        if (!cancelled) setIsError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { data, isLoading, isError };
}
