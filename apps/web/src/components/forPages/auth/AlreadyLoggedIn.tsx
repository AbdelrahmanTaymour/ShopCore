"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/hook/useAppRedux";
import { logout } from "@/services/redux/slice/authSlice";
import { BigHeading } from "@/components/common/BigHeading";
import { Button } from "@/components/common/Button";

export function AlreadyLoggedIn() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="w-full max-w-[420px] mx-auto border border-black/10 rounded-[20px] p-6 sm:p-8 bg-white text-center">
      <div
        aria-hidden="true"
        className="w-14 h-14 rounded-full bg-grey-100 flex items-center justify-center mx-auto mb-4"
      >
        <svg
          className="w-7 h-7 text-black"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
          />
        </svg>
      </div>

      <BigHeading
        title="You're Logged In"
        tag="h1"
        className="text-2xl sm:text-3xl mb-1.5"
      />
      <p className="text-sm text-black/60 mb-6">
        {user?.role === "ADMIN"
          ? "Signed in as an admin."
          : "You're all set to shop."}
      </p>

      <div className="space-y-3">
        <Link
          href="/shop"
          className="block w-full bg-black text-white font-medium px-6 py-3.5 rounded-full text-sm hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2"
        >
          Continue Shopping
        </Link>
        <Button
          bgColor="light"
          className="w-full px-6 py-3.5 text-sm"
          onClick={() => dispatch(logout())}
        >
          Log Out
        </Button>
      </div>
    </div>
  );
}
