import { prisma } from "../../config/prisma";
import { cacheAside, invalidatePattern } from "../../lib/cache";
import { embedText } from "../../lib/embeddings";
import { AppError } from "../../middleware/errorHandler";

type ListProductsQuery = {
  category?: string;
  dressStyle?: string;
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  sizes?: string[];
  sort: "popular" | "price_asc" | "price_desc";
  page: number;
  limit: number;
};

export async function listProducts(query: ListProductsQuery) {
  const cacheKey = `products:list:${JSON.stringify(query)}`;
  return cacheAside(cacheKey, 3600, async () => {
    const where: Record<string, unknown> = {};
    if (query.category) where.category = query.category;
    if (query.dressStyle) where.dressStyle = query.dressStyle;
    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.price = {
        ...(query.minPrice !== undefined ? { gte: query.minPrice } : {}),
        ...(query.maxPrice !== undefined ? { lte: query.maxPrice } : {}),
      };
    }
    if (query.colors?.length) where.colors = { hasSome: query.colors };
    if (query.sizes?.length) where.sizes = { hasSome: query.sizes };

    const orderBy =
      query.sort === "price_asc"
        ? { price: "asc" as const }
        : query.sort === "price_desc"
          ? { price: "desc" as const }
          : { ratingCount: "desc" as const }; // "popular" proxy: most-reviewed first

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (query.page - 1) * query.limit,
        take: query.limit,
      }),
      prisma.product.count({ where }),
    ]);

    return { items, total, page: query.page, limit: query.limit };
  });
}

export async function getProduct(id: string) {
  return cacheAside(`products:${id}`, 3600, () =>
    prisma.product.findUnique({ where: { id } }),
  );
}

export async function getRecommendations(id: string, limit = 4) {
  return cacheAside(`products:${id}:recommendations`, 3600, async () => {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return [];
    return prisma.product.findMany({
      where: {
        id: { not: id },
        OR: [
          { category: product.category },
          { dressStyle: product.dressStyle },
        ],
      },
      take: limit,
    });
  });
}

async function setEmbedding(
  productId: string,
  name: string,
  description: string,
) {
  const vector = await embedText(`${name} ${description}`);
  await prisma.$executeRawUnsafe(
    `UPDATE "Product" SET embedding = $1::vector WHERE id = $2`,
    `[${vector.join(",")}]`,
    productId,
  );
}

type ProductInput = {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  stock: number;
  images?: string[];
  category?: string;
  dressStyle?: string;
  sizes?: string[];
  colors?: string[];
};

export async function createProduct(data: ProductInput) {
  const product = await prisma.product.create({ data });
  await setEmbedding(product.id, data.name, data.description);
  await invalidatePattern("products:*");
  return product;
}

export async function updateProduct(id: string, data: Partial<ProductInput>) {
  const updated = await prisma.product.update({ where: { id }, data });
  // Regenerate the embedding whenever text that affects meaning changes —
  // a price/stock-only update doesn't need a new embedding, but we keep
  // this simple and just regenerate whenever name or description is touched.
  if (data.name !== undefined || data.description !== undefined) {
    await setEmbedding(updated.id, updated.name, updated.description);
  }
  await invalidatePattern("products:*");
  return updated;
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } });
  await invalidatePattern("products:*");
}

export async function searchProducts(query: string) {
  return cacheAside(`search:${query}`, 300, async () => {
    const vector = await embedText(query);
    const vectorLiteral = `[${vector.join(",")}]`;

    return prisma.$queryRawUnsafe(
      `SELECT id, name, description, price, stock,
              "originalPrice", "discountPercent", images, category, "dressStyle",
              sizes, colors, "ratingAvg", "ratingCount",
              1 - (embedding <=> $1::vector) AS similarity
       FROM "Product"
       WHERE embedding IS NOT NULL
       ORDER BY embedding <=> $1::vector
       LIMIT 10`,
      vectorLiteral,
    );
  });
}

// The User model has no display-name column (email + password only), so we
// derive a readable name from the email's local part: "jane.doe@x.com" -> "Jane Doe".
function deriveNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "";
  return (
    local
      .replace(/[._-]+/g, " ")
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ") || "Customer"
  );
}

export async function listReviews(productId: string, page = 1, limit = 10) {
  const reviews = await prisma.review.findMany({
    where: { productId },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * limit,
    take: limit,
    include: { user: { select: { email: true } } },
  });

  return reviews.map(({ user, ...review }) => ({
    ...review,
    reviewerName: deriveNameFromEmail(user.email),
  }));
}

export async function createReview(
  productId: string,
  userId: string,
  data: { rating: number; comment: string },
) {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new AppError(404, "PRODUCT_NOT_FOUND");

  // verified = true only if this user has a PAID order containing this product
  const paidOrderItem = await prisma.orderItem.findFirst({
    where: {
      productId,
      order: { userId, status: "PAID" },
    },
  });

  return prisma.$transaction(async (tx) => {
    const review = await tx.review.create({
      data: {
        productId,
        userId,
        rating: data.rating,
        comment: data.comment,
        verified: Boolean(paidOrderItem),
      },
      include: { user: { select: { email: true } } },
    });

    const agg = await tx.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await tx.product.update({
      where: { id: productId },
      data: {
        ratingAvg: agg._avg.rating ?? 0,
        ratingCount: agg._count.rating,
      },
    });

    await invalidatePattern("products:*");
    const { user, ...rest } = review;
    return { ...rest, reviewerName: deriveNameFromEmail(user.email) };
  });
}
