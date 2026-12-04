import { axiosInstance } from "@/services/axios/configs/axiosInstance";

export type CheckoutItemInput = { productId: string; quantity: number };

export type OrderItemProduct = {
  id: string;
  name: string;
  images: string[];
};

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product: OrderItemProduct;
};

export type OrderStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";

export type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
  createdAt: string;
};

export type CheckoutResponse = Order & { checkoutUrl: string };

export async function checkoutRequest(
  items: CheckoutItemInput[],
): Promise<CheckoutResponse> {
  const { data } = await axiosInstance.post<CheckoutResponse>(
    "/orders/checkout",
    { items },
  );
  return data;
}

export async function listMyOrders(): Promise<Order[]> {
  const { data } = await axiosInstance.get<Order[]>("/orders");
  return data;
}

export async function cancelOrderRequest(orderId: string): Promise<Order> {
  const { data } = await axiosInstance.post<Order>(`/orders/${orderId}/cancel`);
  return data;
}

export async function retryCheckoutRequest(
  orderId: string,
): Promise<{ checkoutUrl: string }> {
  const { data } = await axiosInstance.post<{ checkoutUrl: string }>(
    `/orders/${orderId}/retry-checkout`,
  );
  return data;
}
