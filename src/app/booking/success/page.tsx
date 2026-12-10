import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessDesk } from "@/components/booking/SuccessDesk";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const metadata: Metadata = { title: "Seat held" };

export default function SuccessPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ivory pt-24">
        <Suspense fallback={<p className="px-5 py-16 text-ink/70">Opening the confirmation…</p>}>
          <SuccessDesk />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
