"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { BigHeading } from "@/components/common/BigHeading";

type AuthFormProps = {
  mode: "login" | "register";
  onSubmit: (email: string, password: string) => Promise<void>;
};

export function AuthForm({ mode, onSubmit }: AuthFormProps) {
  const emailId = useId();
  const passwordId = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(email, password);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-[420px] mx-auto border border-black/10 rounded-[20px] p-6 sm:p-8 bg-white">
      <BigHeading
        title={isLogin ? "Log In" : "Create Account"}
        tag="h1"
        className="text-2xl sm:text-3xl mb-1.5"
      />
      <p className="text-sm text-black/60 mb-6">
        {isLogin
          ? "Welcome back. Log in to continue."
          : "Sign up to start shopping with SHOP."}
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-medium text-black/80 mb-1.5"
          >
            Email
          </label>
          <input
            id={emailId}
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-grey-100 rounded-xl text-sm placeholder:text-black/40 focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        <div>
          <label
            htmlFor={passwordId}
            className="block text-sm font-medium text-black/80 mb-1.5"
          >
            Password
          </label>
          <input
            id={passwordId}
            type="password"
            required
            minLength={8}
            autoComplete={isLogin ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 bg-grey-100 rounded-xl text-sm placeholder:text-black/40 focus:outline-none focus:ring-1 focus:ring-black"
          />
          {!isLogin && (
            <p className="text-xs text-black/50 mt-1.5">
              At least 8 characters.
            </p>
          )}
        </div>

        {error && (
          <p role="alert" aria-live="polite" className="text-sm text-discount">
            {error}
          </p>
        )}

        <Button
          bgColor="dark"
          type="submit"
          className="w-full px-6 py-3.5 text-sm mt-2"
        >
          {submitting
            ? isLogin
              ? "Logging in..."
              : "Creating account..."
            : isLogin
              ? "Log In"
              : "Create Account"}
        </Button>
      </form>

      <p className="text-sm text-black/60 text-center mt-6">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <Link
          href={isLogin ? "/register" : "/login"}
          className="font-medium text-black underline hover:no-underline"
        >
          {isLogin ? "Sign up" : "Log in"}
        </Link>
      </p>
    </div>
  );
}
