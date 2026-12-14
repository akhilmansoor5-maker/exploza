"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { sitePath } from "@/lib/paths";
import { OFFICE } from "@/lib/pricing";
import { useAppState } from "@/lib/store";

export function SiteFooter() {
  const { state } = useAppState();
  return (
    <footer className="border-t border-line bg-mist text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm text-lg font-medium leading-snug text-navy-800 italic">
            Explore · Connect · Grow
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink/65">
            Canton Fair 2027 · six days hosted by Exploza. Demo payments only.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="text-navy-800/80 hover:text-navy-950" href={sitePath("/#itinerary")}>Itinerary</a></li>
            <li><a className="text-navy-800/80 hover:text-navy-950" href={sitePath("/#pricing")}>Pricing</a></li>
            <li><a className="text-navy-800/80 hover:text-navy-950" href={sitePath("/#payments")}>Demo payments</a></li>
            <li><Link className="text-navy-800/80 hover:text-navy-950" href="/booking">Book your seat</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">The desk</h2>
          <address className="mt-4 text-sm leading-6 text-ink/75 not-italic">
            {OFFICE.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          {state?.settings.phone ? <p className="mt-3 text-sm text-navy-900">{state.settings.phone}</p> : null}
          {state?.settings.email ? <p className="text-sm text-navy-900">{state.settings.email}</p> : null}
        </div>
      </div>
      <div className="border-t border-line/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Exploza Travel & Leisure LLP. Presentation prototype. Payments on this site are simulated.</p>
          <p className="flex gap-4">
            <Link href="/influencer" className="hover:text-navy-950">Influencer desk</Link>
            <Link href="/admin" className="hover:text-navy-950">Admin desk</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
