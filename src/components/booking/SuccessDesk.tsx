"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { QuoteTable } from "@/components/booking/QuoteTable";
import { goldButtonClass, navyButtonClass } from "@/components/ui";
import { formatDate, inr } from "@/lib/format";
import { referralLabel, useAppState } from "@/lib/store";

export function SuccessDesk() {
  const params = useSearchParams();
  const id = params.get("id") ?? "";
  const { state, ready } = useAppState();
  const booking = state?.bookings.find((item) => item.id === id);

  if (!ready) return <p className="px-5 py-16 text-ink/70">Opening the confirmation…</p>;

  if (!booking) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16">
        <h1 className="font-display text-5xl text-navy-950">Confirmation not found</h1>
        <Link href="/booking" className={`${goldButtonClass} mt-6`}>Book your seat</Link>
      </div>
    );
  }

  if (!booking.advancePaid) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16">
        <h1 className="font-display text-5xl text-navy-950">The advance is not recorded yet</h1>
        <p className="mt-4 leading-7 text-ink/75">Booking {booking.id} is still an enquiry.</p>
        <Link href={`/booking/checkout?id=${booking.id}`} className={`${goldButtonClass} mt-6`}>Return to demo checkout</Link>
      </div>
    );
  }

  const partner = state ? referralLabel(state, booking) : "Direct";

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <section>
        <p className="inline-flex bg-crimson px-3 py-1 text-xs font-bold tracking-[0.18em] text-white uppercase">Demo payment</p>
        <div className="mt-6 flex h-14 w-14 items-center justify-center bg-gold-400 text-navy-950">
          <Check aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-6xl leading-none text-navy-950">Seat held</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-ink/80">
          {booking.fullName}, the advance for Canton Fair 2027 is recorded in this browser. No money has moved.
        </p>
        <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">Booking ID</p>
        <p className="mt-2 font-display text-5xl text-navy-950">{booking.id}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="border-t-2 border-gold-400 pt-3">
            <dt className="text-xs tracking-[0.14em] text-gold-800 uppercase">Advance recorded</dt>
            <dd className="mt-2 font-display text-3xl text-navy-950 tabular-nums">{inr(booking.advanceAmount)}</dd>
          </div>
          <div className="border-t-2 border-navy-950 pt-3">
            <dt className="text-xs tracking-[0.14em] text-gold-800 uppercase">Balance</dt>
            <dd className="mt-2 font-display text-3xl text-navy-950 tabular-nums">{inr(booking.balance)}</dd>
          </div>
          <div className="border-t-2 border-line pt-3">
            <dt className="text-xs tracking-[0.14em] text-gold-800 uppercase">Referral</dt>
            <dd className="mt-2 text-lg font-semibold text-navy-950">{partner}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-ink/65">
          Reference {booking.paymentRef} · {booking.paidAt ? formatDate(booking.paidAt) : "today"} · Demo payment
        </p>
        <ol className="mt-8 max-w-xl space-y-3 text-base leading-7 text-ink/80">
          <li>1. The Exploza desk would now confirm flights against the 14–19 April 2027 window.</li>
          <li>2. The balance is settled in part payments, or by an EMI plan agreed with the desk.</li>
          <li>3. In this prototype, the admin desk and the partner desk can already see this booking.</li>
        </ol>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={navyButtonClass}>Back to the journey</Link>
          <Link href="/admin" className={goldButtonClass}>Open the admin desk</Link>
        </div>
      </section>
      <aside className="h-fit border border-line bg-white px-5 py-6">
        <h2 className="font-display text-3xl text-navy-950">Receipt</h2>
        <div className="mt-4">
          <QuoteTable booking={booking} />
        </div>
      </aside>
    </div>
  );
}
