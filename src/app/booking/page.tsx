import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const metadata: Metadata = { title: "Book your seat" };

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ivory pt-24">
        <BookingForm />
      </main>
      <SiteFooter />
    </>
  );
}
