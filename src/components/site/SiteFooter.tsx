"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CONTACT } from "@/lib/content";
import { sitePath } from "@/lib/paths";
import { OFFICE } from "@/lib/pricing";
import { useAppState } from "@/lib/store";

export function SiteFooter() {
  const { state } = useAppState();
  const phone = state?.settings.phone || CONTACT.phone;
  const email = state?.settings.email || CONTACT.email;

  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-lg font-medium leading-snug text-gold-200 italic">
            Explore · Connect · Grow
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Canton Fair 2027 · six days hosted by Exploza Travels. Demo payments only on this prototype.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="text-white/80 hover:text-gold-200" href={sitePath("/#places")}>Markets</a></li>
            <li><a className="text-white/80 hover:text-gold-200" href={sitePath("/#pricing")}>Pricing</a></li>
            <li><a className="text-white/80 hover:text-gold-200" href={sitePath("/#terms")}>Terms & refund</a></li>
            <li><Link className="text-white/80 hover:text-gold-200" href="/refund-policy">Refund policy</Link></li>
            <li><Link className="text-white/80 hover:text-gold-200" href="/booking">Book your seat</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">The desk</h2>
          <address className="mt-4 text-sm leading-6 text-white/80 not-italic">
            {OFFICE.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <p className="mt-3 text-sm text-gold-200">
            <a href={CONTACT.phoneHref} className="hover:underline">{phone}</a>
          </p>
          <p className="text-sm text-gold-200">
            <a href={`mailto:${email}`} className="hover:underline">{email}</a>
          </p>
          <p className="text-sm text-white/70">
            <a href={CONTACT.websiteHref} className="hover:text-gold-200" target="_blank" rel="noreferrer">
              {CONTACT.website}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Exploza Travel & Leisure LLP. Presentation prototype. Payments on this site are simulated.</p>
          <p className="flex gap-4">
            <Link href="/influencer" className="hover:text-gold-200">Influencer desk</Link>
            <Link href="/admin" className="hover:text-gold-200">Admin desk</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
