"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/services/redux/store";
import { hydrateCart } from "@/services/redux/slice/cartSlice";
import { hydrateAuth } from "@/services/redux/slice/authSlice";

function StoreHydrator() {
  // Runs once, after mount — i.e. after hydration is already complete — so
  // restoring persisted localStorage state here can never mismatch what the
  // server rendered.
  useEffect(() => {
    try {
      const rawCart = localStorage.getItem("cart");
      if (rawCart) store.dispatch(hydrateCart(JSON.parse(rawCart)));
    } catch {
      // ignore malformed/unavailable storage
    }

    try {
      const token = localStorage.getItem("token");
      if (token) store.dispatch(hydrateAuth(token));
    } catch {
      // ignore malformed/unavailable storage
    }
  }, []);

  return null;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <StoreHydrator />
      {children}
    </Provider>
  );
}
