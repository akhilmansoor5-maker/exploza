import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutDesk } from "@/components/booking/CheckoutDesk";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const metadata: Metadata = { title: "Demo checkout" };

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ivory pt-24">
        <Suspense fallback={<p className="px-5 py-16 text-ink/70">Opening the demo checkout…</p>}>
          <CheckoutDesk />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
