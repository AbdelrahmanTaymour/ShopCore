import "dotenv/config";
import bcrypt from "bcrypt";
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
};

function productImages(
  folder: string,
  category: string,
  count: number,
  ext: "jpg" | "png",
) {
  return Array.from(
    { length: count },
    (_, i) => `/img/products/${category}/${folder}/${i + 1}.${ext}`,
  );
}

const products: SeedProduct[] = [
  {
    name: "Adidas Climacool 1",
    description:
      "Lightweight running sneaker with a breathable Climacool mesh upper and a cushioned sole built for all-day comfort.",
    price: 220,
    stock: 30,
    category: "shoe",
    dressStyle: "Gym",
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["#000000", "#FFFFFF"],
    images: productImages("adidas-climacool-1", "shoe", 6, "jpg"),
  },
  {
    name: "Adidas NMD_R1 Primeblue",
    description:
      "Sustainable-fiber sneaker with a Boost midsole and sock-like Primeknit upper, built for everyday street wear.",
    price: 260,
    originalPrice: 290,
    discountPercent: 10,
    stock: 25,
    category: "shoe",
    dressStyle: "Casual",
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["#1E3A8A", "#FFFFFF"],
    images: productImages("adidas-nmd_r1-primeblue", "shoe", 6, "jpg"),
  },
  {
    name: "Adidas XZ8000",
    description:
      "Retro-inspired chunky sneaker with a layered mesh and suede upper and a durable rubber outsole.",
    price: 235,
    stock: 18,
    category: "shoe",
    dressStyle: "Casual",
    sizes: ["40", "41", "42", "43"],
    colors: ["#4F583E", "#000000"],
    images: productImages("adidas-xz8000", "shoe", 5, "jpg"),
  },
  {
    name: "Converse Run Star Motion Hi",
    description:
      "High-top basketball-inspired sneaker with a chunky lugged sole and canvas upper for a bold, elevated silhouette.",
    price: 195,
    originalPrice: 220,
    discountPercent: 10,
    stock: 22,
    category: "shoe",
    dressStyle: "Party",
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["#000000"],
    images: productImages("converse-run-star-motion-hi", "shoe", 6, "jpg"),
  },
  {
    name: "Puma Blaze of Glory Energy",
    description:
      "Mid-top sneaker with a cushioned foam midsole and perforated suede/mesh upper for breathable daily wear.",
    price: 175,
    stock: 28,
    category: "shoe",
    dressStyle: "Formal",
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["#B22222", "#000000"],
    images: productImages("puma-blaze-of-glory-energy", "shoe", 6, "jpg"),
  },
  {
    name: "Vans Sk8-Hi Tapered Stackform",
    description:
      "Platform-soled take on the classic Sk8-Hi skate shoe, padded collar, durable canvas and suede upper.",
    price: 150,
    originalPrice: 170,
    discountPercent: 12,
    stock: 20,
    category: "shoe",
    dressStyle: "Casual",
    sizes: ["38", "39", "40", "41", "42"],
    colors: ["#000000", "#FFFFFF"],
    images: productImages("vans-sk8-hi-tapered-stackform", "shoe", 5, "jpg"),
  },
  {
    name: "One Life Graphic T-shirt",
    description:
      "Graphic t-shirt perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
    price: 260,
    originalPrice: 300,
    discountPercent: 40,
    stock: 20,
    category: "t-shirt",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#4F4631", "#314F4A", "#31344F"],
    images: productImages("one-life-graphic-t-shirt", "t-shirt", 3, "png"),
  },
  {
    name: "Sixth June Carpenter Pants",
    description:
      "Workwear-inspired carpenter pants with a relaxed fit, reinforced seams and a signature hammer loop.",
    price: 185,
    stock: 32,
    category: "trousers",
    dressStyle: "Formal",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["#4F583E", "#000000"],
    images: productImages("sixth-june-carpenter-pants", "trousers", 6, "jpg"),
  },
  {
    name: "Warm Jacket for Hiking",
    // Deliberately never says "jacket" in the description — this is the
    // exact case the /search page's AI-semantic-search demo is built
    // around: a query like "warm jacket for hiking" should still surface
    // this product by meaning/embedding similarity, not by keyword match.
    description:
      "Insulated cold-weather outerwear built to trap body heat on exposed trails. Weatherproof shell, adjustable hood, and a snug cuff to keep wind out on long treks through freezing conditions.",
    price: 210,
    originalPrice: 250,
    discountPercent: 16,
    stock: 24,
    category: "jacket",
    dressStyle: "Casual",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["#4F583E", "#000000"],
    images: productImages("warm-jacket-for-hiking", "jacket", 4, "jpg"),
  },
  {
    name: "Sixth June Tactical Pants",
    description:
      "Multi-pocket tactical trousers in a durable ripstop fabric with an adjustable drawstring waist.",
    price: 198,
    originalPrice: 220,
    discountPercent: 10,
    stock: 27,
    category: "trousers",
    dressStyle: "Casual",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["#000000", "#31344F"],
    images: productImages("sixth-june-tactical-pants", "trousers", 6, "jpg"),
  },
];

// Demo reviewer accounts. Emails are deliberately "firstname.lastname@..." so
// the API's deriveNameFromEmail() turns them back into readable display
// names (e.g. "sarah.miller@example.com" -> "Sarah Miller") when reviews are
// read back — see apps/api/src/modules/products/service.ts.
const reviewerSeeds = [
  "sarah.miller@example.com",
  "alex.king@example.com",
  "james.lee@example.com",
  "olivia.parker@example.com",
  "ethan.ross@example.com",
  "samantha.davis@example.com",
  "michael.chen@example.com",
  "emma.wilson@example.com",
];

const commentPool = [
  {
    rating: 5,
    comment:
      "I absolutely love this! The design is unique and it feels so comfortable.",
  },
  {
    rating: 4,
    comment: "Exceeded my expectations! Great quality and the fit is perfect.",
  },
  {
    rating: 5,
    comment: "A must-have — true to size and the build quality is excellent.",
  },
  {
    rating: 4,
    comment: "Really happy with this purchase, looks even better in person.",
  },
  {
    rating: 3,
    comment:
      "Decent overall, but I expected slightly better quality for the price.",
  },
  {
    rating: 5,
    comment:
      "Fast shipping and the product matches the photos exactly. Will buy again.",
  },
  {
    rating: 4,
    comment: "Good value for money, fits true to size and feels well made.",
  },
  {
    rating: 5,
    comment: "This has become my favorite — comfortable, stylish, and durable.",
  },
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function daysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

async function ensureReviewers(): Promise<{ id: string }[]> {
  const passwordHash = await bcrypt.hash("Password123!", 10);
  const users = [];
  for (const email of reviewerSeeds) {
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: { email, password: passwordHash },
    });
    users.push(user);
  }
  return users;
}

async function main() {
  console.log(
    "Resetting products (and their reviews/orders) before reseeding...",
  );
  await prisma.review.deleteMany();
  // Test orders placed during Stripe checkout testing reference products via
  // OrderItem (a restricting FK), so those have to go before products can be
  // deleted — otherwise product.deleteMany() fails with a foreign-key
  // violation, which is exactly what just happened.
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  console.log("Ensuring demo reviewer accounts exist...");
  const reviewers = await ensureReviewers();

  console.log("Seeding products...");

  for (const p of products) {
    const created = await prisma.product.create({ data: p });
    await setEmbedding(created.id, created.name, created.description);
    console.log(`Created: ${created.name}`);

    // 3-6 reviews per product, each from a different random reviewer, with
    // a random comment/rating and a spread-out createdAt so "Posted on ..."
    // dates vary realistically instead of all showing "today".
    const reviewCount = 3 + Math.floor(Math.random() * 4); // 3-6
    const chosenReviewers = pickRandom(
      reviewers,
      Math.min(reviewCount, reviewers.length),
    );
    const chosenComments = pickRandom(commentPool, chosenReviewers.length);

    for (let i = 0; i < chosenReviewers.length; i++) {
      await prisma.review.create({
        data: {
          productId: created.id,
          userId: chosenReviewers[i].id,
          rating: chosenComments[i].rating,
          comment: chosenComments[i].comment,
          createdAt: daysAgo(Math.floor(Math.random() * 120)),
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
      data: { ratingAvg: agg._avg.rating ?? 0, ratingCount: agg._count.rating },
    });
  }

  console.log(
    `Seeded ${products.length} products with reviews from ${reviewers.length} demo reviewers.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
