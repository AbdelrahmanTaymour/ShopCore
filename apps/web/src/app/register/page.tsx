"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AxiosError } from "axios";
import { AuthForm } from "@/components/forPages/auth/AuthForm";
import { registerRequest } from "@/services/axios/requests/auth";
import { useAppDispatch, useAppSelector } from "@/hook/useAppRedux";
import { setToken } from "@/services/redux/slice/authSlice";
import { normalizeApiError } from "@/services/axios";
import { AuthPageSkeleton } from "@/components/forPages/auth/AuthPageSkeleton";
import { AlreadyLoggedIn } from "@/components/forPages/auth/AlreadyLoggedIn";

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  // See login/page.tsx for why this gate exists.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  async function handleRegister(email: string, password: string) {
    try {
      const { token } = await registerRequest(email, password);
      dispatch(setToken(token));
      router.push(searchParams.get("redirect") || "/");
    } catch (err) {
      if (err instanceof AxiosError) {
        if (err.response?.status === 409 || err.response?.status === 500) {
          throw new Error("An account with this email already exists.");
        }
        throw new Error(normalizeApiError(err).message);
      }
      throw err;
    }
  }

  return (
    <main className="max-w-[1240px] mx-auto px-4 py-12 sm:py-20 w-full">
      {!mounted ? (
        <AuthPageSkeleton />
      ) : token ? (
        <AlreadyLoggedIn />
      ) : (
        <AuthForm mode="register" onSubmit={handleRegister} />
      )}
    </main>
  );
}
