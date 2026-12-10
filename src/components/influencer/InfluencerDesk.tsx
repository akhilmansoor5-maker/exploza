"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CopyLink } from "@/components/CopyLink";
import { StatCard, StatusPill, fieldClass, goldButtonClass } from "@/components/ui";
import { formatDate, formatPercent, formatPhone, inr, packageLabel } from "@/lib/format";
import { PARTNER_PASSWORD } from "@/lib/seed";
import { influencerStats, useAppState } from "@/lib/store";
import type { Influencer } from "@/lib/types";

const SESSION = "exploza-influencer";

export function InfluencerDesk() {
  const { state, ready } = useAppState();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [known, setKnown] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setSessionId(window.sessionStorage.getItem(SESSION));
    setKnown(true);
  }, []);

  function enter(id: string) {
    window.sessionStorage.setItem(SESSION, id);
    setSessionId(id);
    setError("");
  }

  function signIn(event: FormEvent) {
    event.preventDefault();
    const match = state?.influencers.find(
      (item) => item.email === email.trim().toLowerCase() && item.password === password,
    );
    if (!match) {
      setError("That email and password do not match a partner in this browser.");
      return;
    }
    enter(match.id);
  }

  if (!ready || !known || !state) {
    return <p className="bg-navy-950 px-5 py-16 text-white/70">Opening the partner desk…</p>;
  }

  const current = state.influencers.find((item) => item.id === sessionId);
  if (!current) {
    return (
      <Login
        influencers={state.influencers}
        email={email}
        password={password}
        error={error}
        onEmail={setEmail}
        onPassword={setPassword}
        onEnter={enter}
        onSubmit={signIn}
      />
    );
  }

  const stats = influencerStats(state, current);

  return (
    <div className="min-h-dvh bg-ivory">
      <header className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" aria-label="Back to the journey" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
            <Logo />
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-white/80 hover:text-gold-200"
            onClick={() => {
              window.sessionStorage.removeItem(SESSION);
              setSessionId(null);
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
          </button>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">Partner desk · demo</p>
        <h1 className="mt-2 font-display text-5xl text-navy-950">{current.name}</h1>
        <p className="mt-2 text-base text-ink/70">{current.focus} · {current.city} · Code {current.couponCode}</p>
        <div className="mt-6 max-w-3xl">
          <p className="mb-2 text-sm font-semibold text-navy-950">Your referral link</p>
          <CopyLink code={current.couponCode} />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard label="Total clicks" value={String(stats.clicks)} hint="One count per browser session." />
          <StatCard label="Leads" value={String(stats.leads)} hint="Bookings with your code, excluding cancellations." />
          <StatCard label="Successful bookings" value={String(stats.bookings)} hint="Advance recorded, and not cancelled." />
          <StatCard label="Advance payments" value={inr(stats.advance)} hint="Demo advances only." />
          <StatCard label="Conversion" value={formatPercent(stats.conversion)} hint="Successful bookings divided by clicks." />
        </div>
        <section className="mt-10">
          <h2 className="font-display text-4xl text-navy-950">Referred customers</h2>
          <p className="mt-2 text-sm text-ink/65">Only seats attributed to {current.couponCode}. Other partners stay on their own desks.</p>
          {stats.customers.length === 0 ? (
            <p className="mt-6 border border-dashed border-line bg-white px-5 py-8 text-sm text-ink/70">
              No seats yet. Share the link, then ask the visitor to finish the booking form on this same browser if you are demonstrating it.
            </p>
          ) : (
            <div className="mt-5 overflow-x-auto border border-line bg-white">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-ivory text-xs tracking-[0.12em] text-gold-800 uppercase">
                  <tr>
                    {["Customer", "Phone", "City", "Party", "Package", "Advance", "Status", "Date"].map((heading) => (
                      <th key={heading} scope="col" className="px-4 py-3 font-semibold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stats.customers.map((booking) => (
                    <tr key={booking.id} className="border-t border-line">
                      <td className="px-4 py-3">
                        <span className="block font-semibold text-navy-950">{booking.fullName}</span>
                        <span className="text-ink/60">{booking.id}</span>
                      </td>
                      <td className="px-4 py-3 tabular-nums">{formatPhone(booking.phone)}</td>
                      <td className="px-4 py-3">{booking.city}</td>
                      <td className="px-4 py-3 tabular-nums">{booking.travellers}</td>
                      <td className="px-4 py-3">{packageLabel(booking.packageTier)}</td>
                      <td className="px-4 py-3 tabular-nums">{booking.advancePaid ? inr(booking.advanceAmount) : "—"}</td>
                      <td className="px-4 py-3"><StatusPill status={booking.status} /></td>
                      <td className="px-4 py-3">{formatDate(booking.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Login({
  influencers,
  email,
  password,
  error,
  onEmail,
  onPassword,
  onEnter,
  onSubmit,
}: {
  influencers: Influencer[];
  email: string;
  password: string;
  error: string;
  onEmail: (value: string) => void;
  onPassword: (value: string) => void;
  onEnter: (id: string) => void;
  onSubmit: (event: FormEvent) => void;
}) {
  return (
    <main id="main" className="grid min-h-dvh lg:grid-cols-[1.1fr_0.9fr]">
      <section className="bg-navy-950 px-6 py-10 text-white sm:px-12">
        <Link href="/" aria-label="Back to the journey"><Logo /></Link>
        <p className="mt-16 text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">Influencer desk</p>
        <h1 className="mt-4 max-w-lg font-display text-6xl leading-[1.05]">Your code. Your seats. Nobody else’s.</h1>
        <p className="mt-6 max-w-md text-base leading-7 text-white/75">
          Sample partners are already in this browser. Each one sees only the clicks, leads, and bookings carrying their coupon.
        </p>
        <p className="mt-8 text-sm text-gold-200">Shared demo password: {PARTNER_PASSWORD}</p>
      </section>
      <section className="bg-ivory px-6 py-10 sm:px-12">
        <h2 className="font-display text-4xl text-navy-950">Enter as a sample partner</h2>
        <ul className="mt-6 space-y-3">
          {influencers.map((influencer, index) => (
            <li key={influencer.id}>
              <button
                type="button"
                onClick={() => onEnter(influencer.id)}
                className="flex w-full items-center justify-between gap-4 border border-line bg-white px-4 py-4 text-left transition hover:border-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              >
                <span>
                  <span className="block text-xs tracking-[0.16em] text-gold-800 uppercase">0{index + 1} · {influencer.couponCode}</span>
                  <span className="mt-1 block text-lg font-semibold text-navy-950">{influencer.name}</span>
                  <span className="block text-sm text-ink/65">{influencer.city} · {influencer.focus}</span>
                </span>
                <span className="text-sm font-semibold text-navy-800">Enter</span>
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={onSubmit} className="mt-8 border-t border-line pt-6">
          <h3 className="text-sm font-semibold text-navy-950">Or sign in with email</h3>
          <label htmlFor="partner-email" className="mt-4 block text-sm font-semibold text-navy-950">Email</label>
          <input id="partner-email" type="email" autoComplete="username" className={fieldClass} value={email} onChange={(event) => onEmail(event.target.value)} />
          <label htmlFor="partner-password" className="mt-4 block text-sm font-semibold text-navy-950">Password</label>
          <input id="partner-password" type="password" autoComplete="current-password" className={fieldClass} value={password} onChange={(event) => onPassword(event.target.value)} />
          {error ? <p role="alert" className="mt-3 text-sm text-crimson">{error}</p> : null}
          <button type="submit" className={`${goldButtonClass} mt-5`}>Sign in</button>
        </form>
      </section>
    </main>
  );
}
