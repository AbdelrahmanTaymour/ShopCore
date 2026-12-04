export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  discountPercent?: number | null;
  stock: number;
  images: string[];
  category: string;
  dressStyle: string;
  sizes: string[];
  colors: string[];
  ratingAvg: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedProducts = {
  items: Product[];
  total: number;
  page: number;
  limit: number;
};

export type SearchResult = Product & { similarity: number };

export type Review = {
  id: string;
  productId: string;
  userId: string;
  reviewerName: string;
  rating: number;
  comment: string;
  verified: boolean;
  createdAt: string;
};
