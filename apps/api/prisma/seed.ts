import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { embedText } from "../src/lib/embeddings";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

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

type SeedProduct = {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  stock: number;
  category: string;
  dressStyle: string;
  sizes: string[];
  colors: string[];
  images: string[];
  ratingAvg: number;
  ratingCount: number;
};

const products: SeedProduct[] = [
  {
    name: "Gradient Graphic T-shirt",
    description:
      "A graphic t-shirt with a bold gradient print, soft breathable cotton fabric, relaxed everyday fit.",
    price: 145,
    stock: 40,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#000000", "#FFFFFF"],
    images: [],
    ratingAvg: 3.5,
    ratingCount: 12,
  },
  {
    name: "Polo with Tipping Details",
    description:
      "Classic polo shirt with contrast tipping on the collar and sleeves, breathable pique cotton.",
    price: 180,
    stock: 35,
    category: "shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#31344F", "#4F583E"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 21,
  },
  {
    name: "Black Striped T-shirt",
    description:
      "Striped t-shirt in black and white, slim fit, soft jersey cotton blend.",
    price: 120,
    originalPrice: 150,
    discountPercent: 30,
    stock: 50,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#000000"],
    images: [],
    ratingAvg: 5.0,
    ratingCount: 34,
  },
  {
    name: "Skinny Fit Jeans",
    description:
      "Skinny fit stretch denim jeans, mid-rise, tapered leg for a modern silhouette.",
    price: 240,
    originalPrice: 260,
    discountPercent: 20,
    stock: 30,
    category: "jeans",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#1E3A8A"],
    images: [],
    ratingAvg: 3.5,
    ratingCount: 18,
  },
  {
    name: "Checkered Shirt",
    description:
      "Classic checkered button-down shirt, breathable cotton weave, regular fit.",
    price: 180,
    stock: 28,
    category: "shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#B22222"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 15,
  },
  {
    name: "Sleeve Striped T-shirt",
    description:
      "Long-sleeve striped t-shirt, lightweight cotton, relaxed fit for everyday wear.",
    price: 130,
    originalPrice: 160,
    discountPercent: 30,
    stock: 45,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#000000", "#FFFFFF"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 9,
  },
  {
    name: "Vertical Striped Shirt",
    description:
      "Vertical striped dress shirt, tailored fit, crisp cotton poplin, ideal for smart-casual looks.",
    price: 212,
    originalPrice: 232,
    discountPercent: 20,
    stock: 22,
    category: "shirts",
    dressStyle: "Formal",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#31344F"],
    images: [],
    ratingAvg: 5.0,
    ratingCount: 27,
  },
  {
    name: "Courage Graphic T-shirt",
    description:
      "Bold graphic print t-shirt with 'courage' typography, soft ringspun cotton.",
    price: 145,
    stock: 38,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#000000"],
    images: [],
    ratingAvg: 4.0,
    ratingCount: 11,
  },
  {
    name: "Loose Fit Bermuda Shorts",
    description:
      "Loose fit bermuda shorts, lightweight twill fabric, elastic waistband with drawstring.",
    price: 80,
    stock: 33,
    category: "shorts",
    dressStyle: "Gym",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#4F583E"],
    images: [],
    ratingAvg: 3.0,
    ratingCount: 7,
  },
  {
    name: "Faded Skinny Jeans",
    description:
      "Faded wash skinny jeans, stretch denim, mid-rise fit with tapered leg.",
    price: 210,
    stock: 26,
    category: "jeans",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#1E3A8A"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 19,
  },
  {
    name: "One Life Graphic T-shirt",
    description:
      "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
    price: 260,
    originalPrice: 300,
    discountPercent: 40,
    stock: 20,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#4F4631", "#314F4A", "#31344F"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 451,
  },
  {
    name: "T-shirt with Tape Details",
    description:
      "T-shirt with contrast tape detailing along the sleeves, cotton jersey, regular fit.",
    price: 120,
    stock: 41,
    category: "t-shirts",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#000000"],
    images: [],
    ratingAvg: 4.5,
    ratingCount: 14,
  },
  {
    name: "Polo with Contrast Trims",
    description:
      "Polo shirt with contrast trim detailing on the collar and cuffs, pique cotton.",
    price: 212,
    originalPrice: 242,
    discountPercent: 20,
    stock: 24,
    category: "shirts",
    dressStyle: "Formal",
    sizes: ["Small", "Medium", "Large"],
    colors: ["#31344F"],
    images: [],
    ratingAvg: 4.0,
    ratingCount: 8,
  },
];

const sampleReviews = [
  {
    name: "Samantha D.",
    rating: 5,
    comment:
      "I absolutely love this! The design is unique and the fabric feels so comfortable.",
  },
  {
    name: "Alex M.",
    rating: 4,
    comment:
      "Exceeded my expectations! The colors are vibrant and the print quality is top-notch.",
  },
  {
    name: "Ethan R.",
    rating: 5,
    comment:
      "A must-have for anyone who appreciates good design. Fit is perfect.",
  },
];

async function main() {
  console.log("Seeding products...");

  // A placeholder "reviewer" user id for seeded reviews — replace with a real
  // userId if you want reviews tied to an actual account.
  const reviewerUser = await prisma.user.findFirst();
  if (!reviewerUser) {
    console.warn(
      "No users found — skipping seeded reviews. Register a user first if you want sample reviews.",
    );
  }

  for (const p of products) {
    const { ratingAvg, ratingCount, ...createData } = p;
    const created = await prisma.product.create({ data: createData });
    await setEmbedding(created.id, created.name, created.description);
    console.log(`Created: ${created.name}`);

    if (reviewerUser) {
      for (const r of sampleReviews.slice(
        0,
        Math.min(3, Math.ceil(ratingCount / 5) || 1),
      )) {
        await prisma.review.create({
          data: {
            productId: created.id,
            userId: reviewerUser.id,
            rating: r.rating,
            comment: r.comment,
          },
        });
      }
      const agg = await prisma.review.aggregate({
        where: { productId: created.id },
        _avg: { rating: true },
        _count: { rating: true },
      });
      await prisma.product.update({
        where: { id: created.id },
        data: {
          ratingAvg: agg._avg.rating ?? ratingAvg,
          ratingCount: agg._count.rating,
        },
      });
    }
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
