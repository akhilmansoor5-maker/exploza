"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { QuoteTable } from "@/components/booking/QuoteTable";
import { goldButtonClass } from "@/components/ui";
import { formatPhone, inr, packageLabel } from "@/lib/format";
import { markAdvancePaid, referralLabel, useAppState } from "@/lib/store";

export function CheckoutDesk() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id") ?? "";
  const { state, ready } = useAppState();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const booking = state?.bookings.find((item) => item.id === id);

  async function pay() {
    if (!booking) return;
    setPaying(true);
    setError("");
    await new Promise((resolve) => window.setTimeout(resolve, 1100));
    const result = markAdvancePaid(booking.id);
    if (!result.ok) {
      setPaying(false);
      setError(result.reason === "cancelled" ? "This booking is cancelled, so the demo advance cannot be taken." : "That booking could not be found.");
      return;
    }
    router.push(`/booking/success?id=${booking.id}`);
  }

  if (!ready) return <p className="px-5 py-16 text-ink/70">Opening the demo checkout…</p>;

  if (!booking) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16">
        <h1 className="font-display text-5xl text-navy-950">No booking on this link</h1>
        <p className="mt-4 text-base leading-7 text-ink/75">The seat request is missing from this browser. Start again and the quote will be saved here.</p>
        <Link href="/booking" className={`${goldButtonClass} mt-6`}>Book your seat</Link>
      </div>
    );
  }

  if (booking.advancePaid) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16">
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">Demo payment</p>
        <h1 className="mt-3 font-display text-5xl text-navy-950">This advance is already recorded</h1>
        <p className="mt-4 text-base leading-7 text-ink/75">Booking {booking.id} has a simulated advance of {inr(booking.advanceAmount)}.</p>
        <Link href={`/booking/success?id=${booking.id}`} className={`${goldButtonClass} mt-6`}>View the confirmation</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-14">
      <section className="bg-white px-5 py-7 sm:px-8">
        <p className="inline-flex bg-crimson px-3 py-1 text-xs font-bold tracking-[0.18em] text-white uppercase">Demo payment</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy-950">Pay the advance</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-ink/75">
          No card number is taken. Pay advance simulates a successful payment and writes it into this browser only. The balance stays due.
        </p>
        <div className="mt-8 border border-line bg-ivory px-5 py-5">
          <p className="text-sm text-ink/70">Amount marked as received</p>
          <p className="mt-1 font-display text-5xl text-navy-950 tabular-nums">{inr(booking.advanceAmount)}</p>
          <p className="mt-2 text-sm text-ink/70">Balance remaining {inr(booking.balance)} · {packageLabel(booking.packageTier)}</p>
        </div>
        {error ? <p role="alert" className="mt-4 text-sm text-crimson">{error}</p> : null}
        <button type="button" className={`${goldButtonClass} mt-6`} onClick={pay} disabled={paying} aria-busy={paying}>
          {paying ? "Recording demo payment…" : "Pay advance"}
        </button>
        <p className="mt-4 text-sm text-ink/60">Booking {booking.id} · {booking.fullName}</p>
      </section>
      <aside className="h-fit border border-line bg-paper px-5 py-6">
        <h2 className="font-display text-3xl text-navy-950">The quote</h2>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {booking.fullName} · {formatPhone(booking.phone)} · {booking.city}
        </p>
        <p className="mt-1 text-sm text-ink/70">Referral: {state ? referralLabel(state, booking) : "—"}</p>
        <div className="mt-4">
          <QuoteTable booking={booking} />
        </div>
      </aside>
    </div>
  );
}
