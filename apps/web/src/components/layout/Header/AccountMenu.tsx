"use client";

import { memo, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/hook/useAppRedux";
import { logout } from "@/services/redux/slice/authSlice";

function AccountIcon() {
  return (
    <svg
      className="size-5 xl:size-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
      />
    </svg>
  );
}

function AccountMenu() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  // Auth rehydrates from localStorage post-mount (see authSlice.ts). The
  // server — and the very first client paint — never knows whether the user
  // is logged in, so both always render the logged-out link; only after
  // mount do we read the real token and swap to the account menu. This keeps
  // first paint identical to the server render regardless of auth state,
  // same defensive pattern used for the cart badge/page.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isLoggedIn = mounted && !!token;

  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  if (!isLoggedIn) {
    return (
      <Link
        href="/login"
        aria-label="Log in"
        className="text-black hover:opacity-75"
      >
        <AccountIcon />
      </Link>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        aria-label="Account menu"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        onClick={() => setMenuOpen((v) => !v)}
        type="button"
        className="relative text-black hover:opacity-75"
      >
        <AccountIcon />
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-light"
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2.5 w-44 bg-white border border-black/10 rounded-xl shadow-lg py-1.5 z-50"
        >
          <div className="px-4 py-1.5 text-xs text-black/50 border-b border-black/5 mb-1">
            Logged in
          </div>
          <Link
            href="/orders"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-left px-4 py-2 text-sm text-black hover:bg-grey-100 transition-colors"
          >
            My Orders
          </Link>
          <button
            role="menuitem"
            onClick={() => {
              dispatch(logout());
              setMenuOpen(false);
            }}
            type="button"
            className="w-full text-left px-4 py-2 text-sm text-black hover:bg-grey-100 transition-colors"
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(AccountMenu);
