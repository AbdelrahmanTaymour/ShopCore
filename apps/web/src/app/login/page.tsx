"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AxiosError } from "axios";
import { AuthForm } from "@/components/forPages/auth/AuthForm";
import { loginRequest } from "@/services/axios/requests/auth";
import { useAppDispatch, useAppSelector } from "@/hook/useAppRedux";
import { setToken } from "@/services/redux/slice/authSlice";
import { normalizeApiError } from "@/services/axios";
import { AuthPageSkeleton } from "@/components/forPages/auth/AuthPageSkeleton";
import { AlreadyLoggedIn } from "@/components/forPages/auth/AlreadyLoggedIn";

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: "Incorrect email or password.",
};

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  async function handleLogin(email: string, password: string) {
    try {
      const { token } = await loginRequest(email, password);
      dispatch(setToken(token));
      router.push(searchParams.get("redirect") || "/");
    } catch (err) {
      if (err instanceof AxiosError) {
        const code = (err.response?.data as { error?: string } | undefined)
          ?.error;
        throw new Error(
          (code && ERROR_MESSAGES[code]) || normalizeApiError(err).message,
        );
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
        <AuthForm mode="login" onSubmit={handleLogin} />
      )}
    </main>
  );
}
