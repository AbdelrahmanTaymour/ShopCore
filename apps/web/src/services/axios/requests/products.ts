import { axiosInstance } from "@/services/axios";
import type {
  PaginatedProducts,
  Product,
  Review,
  SearchResult,
} from "@/types/product";

export type ListProductsParams = {
  category?: string;
  dressStyle?: string;
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  sizes?: string[];
  sort?: "popular" | "price_asc" | "price_desc";
  page?: number;
  limit?: number;
};

export async function listProducts(
  params: ListProductsParams = {},
): Promise<PaginatedProducts> {
  const { data } = await axiosInstance.get<PaginatedProducts>("/products", {
    params,
  });
  return data;
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await axiosInstance.get<Product>(`/products/${id}`);
  return data;
}

export async function getRecommendations(id: string): Promise<Product[]> {
  const { data } = await axiosInstance.get<Product[]>(
    `/products/${id}/recommendations`,
  );
  return data;
}

export async function getReviews(id: string): Promise<Review[]> {
  const { data } = await axiosInstance.get<Review[]>(`/products/${id}/reviews`);
  return data;
}

export async function createReview(
  id: string,
  payload: { rating: number; comment: string },
): Promise<Review> {
  const { data } = await axiosInstance.post<Review>(
    `/products/${id}/reviews`,
    payload,
  );
  return data;
}

export async function searchProducts(query: string): Promise<SearchResult[]> {
  const { data } = await axiosInstance.get<SearchResult[]>("/products/search", {
    params: { q: query },
  });
  return data;
}
