import { prisma } from "../../config/prisma";
import { AppError } from "../../middleware/errorHandler";
import { env } from "../../config/env";
import Stripe from "stripe";
import { emitOrderUpdate } from "../notifications/socket";

interface CheckoutItem {
  productId: string;
  quantity: number;
}

type OrderWithItems = Awaited<ReturnType<typeof checkout>>;

const stripe = new Stripe(env.STRIPE_SECRET_KEY);

const ORDER_WITH_ITEMS_INCLUDE = {
  items: {
    include: {
      product: { select: { id: true, name: true, images: true } },
    },
  },
} as const;

export async function createCheckoutSession(order: OrderWithItems) {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    managed_payments: { enabled: false },
    line_items: order.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name,
          images: item.product.images.length
            ? [`${env.FRONTEND_URL}${item.product.images[0]}`]
            : undefined,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    success_url: `${env.FRONTEND_URL}/order-success`,
    cancel_url: `${env.FRONTEND_URL}/order-cancelled`,
    metadata: { orderId: order.id },
  } as Stripe.Checkout.SessionCreateParams);
  return session.url;
}

export async function checkout(userId: string, items: CheckoutItem[]) {
  const order = await prisma.$transaction(async (tx) => {
    let total = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });
      if (!product) throw new AppError(404, "PRODUCT_NOT_FOUND");
      if (product.stock < item.quantity)
        throw new AppError(409, "OUT_OF_STOCK");

      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });

      total += product.price * item.quantity;
      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      });
    }

    return tx.order.create({
      data: {
        userId,
        total,
        items: { create: orderItemsData },
      },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, images: true } },
          },
        },
      },
    });
  });

  emitOrderUpdate(order.userId, {
    eventId: order.id,
    status: order.status,
    timestamp: new Date().toISOString(),
  });

  return order;
}

export async function listUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, images: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function cancelOrder(userId: string, orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.userId !== userId) {
    throw new AppError(404, "ORDER_NOT_FOUND");
  }
  if (order.status !== "PENDING") {
    throw new AppError(409, "ORDER_NOT_CANCELLABLE");
  }

  const updated = await prisma.$transaction(async (tx) => {
    const items = await tx.orderItem.findMany({ where: { orderId } });
    for (const item of items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }
    return tx.order.update({
      where: { id: orderId },
      data: { status: "CANCELLED" },
      include: ORDER_WITH_ITEMS_INCLUDE,
    });
  });

  emitOrderUpdate(updated.userId, {
    eventId: updated.id,
    status: updated.status,
    timestamp: new Date().toISOString(),
  });

  return updated;
}

export async function retryCheckout(userId: string, orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: ORDER_WITH_ITEMS_INCLUDE,
  });
  if (!order || order.userId !== userId) {
    throw new AppError(404, "ORDER_NOT_FOUND");
  }
  if (order.status !== "PENDING" && order.status !== "CANCELLED") {
    throw new AppError(409, "ORDER_ALREADY_PAID");
  }

  // Re-decrement stock only if we're reviving a cancelled order (its stock
  // was restocked on cancellation); a still-PENDING order already holds its
  // stock reservation from the original checkout() call, so don't touch it.
  if (order.status === "CANCELLED") {
    await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });
        if (!product || product.stock < item.quantity) {
          throw new AppError(409, "OUT_OF_STOCK");
        }
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
      await tx.order.update({
        where: { id: orderId },
        data: { status: "PENDING" },
      });
    });
  }

  const checkoutUrl = await createCheckoutSession(order);
  return checkoutUrl;
}
