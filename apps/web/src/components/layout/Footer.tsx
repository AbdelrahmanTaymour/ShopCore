"use client";

import { useState } from "react";
import { PaymentBadges } from "../common/PaymentBadges";
import { Social } from "../common/Social";
import { Logo } from "../common/Logo";

export function Footer() {
  const [email, setEmail] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to a real newsletter endpoint if one gets added later
    setEmail("");
  }

  return (
    <footer className="bg-grey-100 pt-0 relative mt-36">
      <div className="max-w-[1240px] mx-auto px-4 -translate-y-1/2">
        <div className="bg-black text-white rounded-20 px-8 sm:px-14 py-8 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <h2 className="font-integralCF font-black text-2xl sm:text-[38px] leading-tight uppercase max-w-[550px]">
            STAY UP TO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <form
            onSubmit={handleSubscribe}
            className="w-full lg:w-[350px] space-y-3.5"
          >
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-black/40">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white text-black border-none rounded-full text-sm placeholder:text-black/40 focus:ring-2 focus:ring-black"
                placeholder="Enter your email address"
                type="email"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-white hover:bg-neutral-100 text-black font-medium py-3 rounded-full text-sm transition-colors"
            >
              Subscribe to Newsletter
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 -mt-10 sm:-mt-8 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-black/10">
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Logo />
            <p className="text-black/60 text-sm max-w-[250px] leading-relaxed">
              We have clothes that suits your style and which you&apos;re proud
              to wear. From women to men.
            </p>
            <Social />
          </div>

          <FooterColumn
            title="COMPANY"
            links={["About", "Features", "Works", "Career"]}
          />
          <FooterColumn
            title="HELP"
            links={[
              "Customer Support",
              "Delivery Details",
              "Terms & Conditions",
              "Privacy Policy",
            ]}
          />
          <FooterColumn
            title="FAQ"
            links={["Account", "Manage Deliveries", "Orders", "Payments"]}
          />
          <FooterColumn
            title="RESOURCES"
            links={[
              "Free eBooks",
              "Development Tutorial",
              "How to - Blog",
              "Youtube Playlist",
            ]}
          />
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-black/60">
          <p>Shop © 2000-2026, All Rights Reserved</p>
          <PaymentBadges />
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="col-span-1 md:col-span-2 space-y-3">
      <h3 className="text-sm font-semibold tracking-widest text-black uppercase">
        {title}
      </h3>
      <ul className="space-y-2.5 text-sm text-black/60">
        {links.map((link) => (
          <li key={link}>
            <a className="hover:text-black transition-colors" href="#">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
