"use client";

import Link from "next/link";
import { Section, CloseButton } from "@/components";

type AnnouncementBarProps = {
  close: boolean;
  onClick: () => void;
};

export function AnnouncementBar({ onClick, close }: AnnouncementBarProps) {
  return (
    <Section
      parentClassName={`${close ? "-mt-9" : "mt-0"} flex h-9 w-full items-center justify-between bg-dark overflow-hidden transition-[margin] duration-300 z-40`}
      sectionClassName="flex items-center justify-center relative"
    >
      <p className="text-center text-sm text-light ">
        Sign up and get 20% off to your first order.
        <Link
          href="/register"
          className="ml-1 font-medium underline hover:text-gray-300"
        >
          Sign Up Now
        </Link>
      </p>
      <CloseButton
        onClick={onClick}
        className="hidden xl:flex absolute right-4 text-light/80 hover:text-light"
      />
    </Section>
  );
}
