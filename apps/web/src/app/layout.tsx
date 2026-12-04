import type { Metadata } from "next";
import { integralCFFont, satoshiFont } from "../../public/font";
import { ReduxProvider } from "@/providers/ReduxProvider";
import { ToastContainer } from "react-toastify/unstyled";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHOP",
  description: "Find clothes that match your style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${integralCFFont.variable} ${satoshiFont.variable}`}
    >
      <body className="font-satoshi antialiased bg-white text-black">
        <ReduxProvider>
          <Header />
          {children}
          <Footer />
        </ReduxProvider>
        <ToastContainer position="bottom-right" autoClose={4000} />
      </body>
    </html>
  );
}
