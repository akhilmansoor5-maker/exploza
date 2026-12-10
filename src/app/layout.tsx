import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { ReferralCapture } from "@/components/site/ReferralCapture";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Canton Fair 2027 · Exploza Travel & Leisure",
    template: "%s · Exploza",
  },
  description:
    "The Business Discovery Journey. Six days and five nights at Canton Fair 2027 across Hong Kong, Guangzhou, and Shenzhen, hosted by Exploza Travel & Leisure LLP, Manjeri.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-dvh bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[80] focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-navy-950"
        >
          Skip to content
        </a>
        <Suspense fallback={null}>
          <ReferralCapture />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
