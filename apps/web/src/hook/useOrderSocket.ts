"use client";

import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { toast } from "react-toastify";

export type OrderUpdateEvent = {
  eventId: string;
  status: string;
  timestamp: string;
};

const API_ROOT = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/api\/v1\/?$/,
  "",
);

/**
 * Opens a Socket.IO connection authenticated with the user's JWT (sent in
 * the handshake's `auth.token`, verified server-side in socket.ts) and
 * invokes `onOrderUpdate` for every `order:update` event the server emits
 * to this user's private `user:${userId}` room.
 *
 * Also fires a react-toastify toast itself, so every consumer gets the
 * notification
 */
export function useOrderSocket(
  token: string | null,
  onOrderUpdate: (event: OrderUpdateEvent) => void,
) {
  const callbackRef = useRef(onOrderUpdate);
  useEffect(() => {
    callbackRef.current = onOrderUpdate;
  }, [onOrderUpdate]);

  useEffect(() => {
    if (!token) return;

    const socket: Socket = io(API_ROOT, {
      auth: { token },
      reconnection: true,
    });

    function handleOrderUpdate(event: OrderUpdateEvent) {
      callbackRef.current(event);
      const label =
        event.status === "PAID"
          ? "Payment confirmed — your order is now Paid."
          : `Order status updated: ${event.status}.`;
      toast.success(label);
    }

    socket.on("order:update", handleOrderUpdate);
    socket.on("connect_error", (err) => {
      console.warn("Order socket connect error:", err.message);
    });

    return () => {
      socket.off("order:update", handleOrderUpdate);
      socket.disconnect();
    };
  }, [token]);
}
