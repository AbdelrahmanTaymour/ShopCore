"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AxiosError } from "axios";
import { useAppSelector } from "@/hook/useAppRedux";
import { BigHeading } from "@/components/common/BigHeading";
import { listMyOrders, Order } from "@/services/axios/requests/orders";
import { normalizeApiError } from "@/services/axios";
import { useOrderSocket, OrderUpdateEvent } from "@/hook/useOrderSocket";
import { OrderCard } from "@/components/forPages/orders/OrderCard";
import { OrdersSkeleton } from "@/components/forPages/orders/OrdersSkeleton";
import { EmptyOrders } from "@/components/forPages/orders/EmptyOrders";

export default function OrdersPage() {
  const router = useRouter();
  const token = useAppSelector((state) => state.auth.token);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (mounted && !token) {
      router.replace("/login?redirect=/orders");
    }
  }, [mounted, token, router]);

  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mounted || !token) return;
    let cancelled = false;

    listMyOrders()
      .then((data) => {
        if (!cancelled) setOrders(data);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AxiosError) {
          setError(normalizeApiError(err).message);
        } else {
          setError("Something went wrong loading your orders.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [mounted, token]);

  const handleOrderUpdate = useCallback((event: OrderUpdateEvent) => {
    setOrders((prev) =>
      prev
        ? prev.map((order) =>
            order.id === event.eventId
              ? { ...order, status: event.status as Order["status"] }
              : order,
          )
        : prev,
    );
  }, []);

  useOrderSocket(mounted ? token : null, handleOrderUpdate);

  const handleOrderChange = useCallback((updatedOrder: Order) => {
    setOrders((prev) =>
      prev
        ? prev.map((order) =>
            order.id === updatedOrder.id ? updatedOrder : order,
          )
        : prev,
    );
  }, []);

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <nav aria-label="Breadcrumb" className="py-5 sm:py-6">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-black/60">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-black">
            My Orders
          </li>
        </ol>
      </nav>

      <BigHeading
        title="My Orders"
        tag="h1"
        className="text-3xl sm:text-[40px] leading-tight mb-6 sm:mb-8"
      />

      {!mounted || !token || (orders === null && !error) ? (
        <OrdersSkeleton />
      ) : error ? (
        <p role="alert" className="text-center text-discount py-10">
          {error}
        </p>
      ) : orders && orders.length === 0 ? (
        <EmptyOrders />
      ) : (
        <div className="space-y-5 max-w-3xl">
          {orders?.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onOrderChange={handleOrderChange}
            />
          ))}
        </div>
      )}
    </main>
  );
}
