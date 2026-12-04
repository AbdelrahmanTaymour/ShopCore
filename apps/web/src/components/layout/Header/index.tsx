"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Section, Logo } from "@/components";
import { navMenuItems } from "./navMenuItems";
import Basket from "./Basket";
import AccountMenu from "./AccountMenu";
import SearchInput from "./SearchInput";
import { MobileNavMenu } from "./MobileNavMenu";
import { AnnouncementBar } from "./AnnouncementBar";

export function Header() {
  const [closeTopNavbar, setCloseTopNavbar] = useState(false);
  const [isMobileNavMenuClosed, setIsMobileNavMenuClosed] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const closeTopNavbarHandler = () => setCloseTopNavbar(true);
  const toggleMobileNavMenu = useCallback(
    () => setIsMobileNavMenuClosed((prev) => !prev),
    [],
  );
  const toggleSearch = useCallback(() => setIsSearchOpen((prev) => !prev), []);

  return (
    <>
      <AnnouncementBar onClick={closeTopNavbarHandler} close={closeTopNavbar} />
      <MobileNavMenu
        onClose={toggleMobileNavMenu}
        isClose={isMobileNavMenuClosed}
      />

      <header className="sticky top-0 z-40 shadow-sm bg-light">
        <Section
          parentClassName="w-full bg-light"
          sectionClassName="flex h-20 items-center justify-between gap-4 xl:h-24"
        >
          <div className="flex items-center gap-4">
            {/* Hamburger — mobile/tablet only */}
            <button
              aria-label="Open menu"
              onClick={toggleMobileNavMenu}
              className="xl:hidden"
              type="button"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>

            <Logo />
          </div>

          {/* Desktop nav */}
          <nav className="hidden xl:block">
            <ul className="flex items-center gap-6 whitespace-nowrap">
              {navMenuItems.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-black/70 hover:text-black transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop & floating mobile search */}
          <div
            className={`${isSearchOpen ? "block" : "hidden"} xl:block left-0 z-40 w-full transition-all max-xl:absolute max-xl:top-[4.5rem] max-xl:px-4 xl:w-2/5`}
          >
            <SearchInput shouldAutoFocus={isSearchOpen} />
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Toggle search"
              onClick={toggleSearch}
              className="xl:hidden"
              type="button"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>
            <Basket />
            <AccountMenu />
          </div>
        </Section>
      </header>
    </>
  );
}
