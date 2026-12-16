"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  Car,
  ChevronDown,
  Languages,
  Plane,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { CONTACT, FAQS, HIGHLIGHTS, IDEAL_FOR, INCLUDED, PLACES, PROMISES, REFUND_SECTIONS, WHY } from "@/lib/content";
import { sitePath } from "@/lib/paths";
import { inr } from "@/lib/format";
import { OFFICE } from "@/lib/pricing";
import { useAppState } from "@/lib/store";
import { ghostButtonClass, goldButtonClass } from "@/components/ui";

const INCLUDED_ICONS = [Plane, ShieldCheck, BedDouble, UtensilsCrossed, Languages, Car, Briefcase, ShieldCheck];
const PROMISE_ICONS = [Car, BedDouble, UtensilsCrossed, Languages];

export function LandingPage() {
  const router = useRouter();
  const { state } = useAppState();
  const [openFaq, setOpenFaq] = useState(0);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState("");
  const packagePrice = state?.settings.packagePrice ?? 150000;
  const advanceAmount = state?.settings.advanceAmount ?? 30000;
  const gst = Math.round((state?.settings.gstRate ?? 0.05) * 100);
  const phone = state?.settings.phone || CONTACT.phone;
  const email = state?.settings.email || CONTACT.email;

  function continueToBooking() {
    if (!acceptedTerms) {
      setTermsError("Accept the refund and cancellation terms before you continue to payment.");
      document.getElementById("terms")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push("/booking");
  }

  return (
    <>
      <section className="relative min-h-[88dvh] overflow-hidden bg-navy-950 text-white">
        <Image
          src={sitePath("/images/hero-guangzhou.jpg")}
          alt="Guangzhou Pearl River with Canton Tower at dusk."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/55" />
        <div className="relative mx-auto flex min-h-[88dvh] max-w-6xl flex-col justify-end px-5 pt-28 pb-10 sm:px-8 lg:justify-center lg:pb-14">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-center">
            <div>
              <p className="rise text-[0.7rem] font-semibold tracking-[0.24em] text-gold-300 uppercase">
                Exploza Travels
              </p>
              <p className="rise rise-2 mt-3 text-lg font-medium text-gold-200 italic sm:text-xl">
                Explore · Connect · Grow
              </p>
              <h1 className="rise rise-3 mt-3 font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl">
                Canton Fair
                <span className="mt-1 block text-gold-300">2027</span>
              </h1>
              <p className="rise rise-4 mt-3 max-w-lg text-xl font-medium text-white/95 sm:text-2xl">
                The Business Discovery Journey
              </p>
              <p className="mt-3 inline-flex bg-gold-400 px-3 py-1 text-[0.7rem] font-bold tracking-[0.16em] text-navy-950 uppercase">
                6 days / 5 nights · B2B sourcing
              </p>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-7 text-white/78">
                A hosted buying trip for importers and entrepreneurs — Canton Fair Phase 1, Guangzhou trade markets, and Shenzhen electronics hubs. Flights, hotels, meals, visa assistance, translator, and transfers included.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
                <li>April 2027</li>
                <li className="text-gold-400" aria-hidden="true">·</li>
                <li>Planned 14–19 April</li>
                <li className="text-gold-400" aria-hidden="true">·</li>
                <li>141st Canton Fair</li>
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/booking" className={goldButtonClass}>
                  Book your seat <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#places" className={ghostButtonClass}>
                  See the markets
                </a>
              </div>
            </div>
            <aside className="overflow-hidden border border-gold-400/40 bg-crimson" aria-label="Business package price">
              <p className="bg-gold-400 px-4 py-2 text-center text-[0.68rem] font-bold tracking-[0.16em] text-navy-950 uppercase">
                Business package
              </p>
              <div className="px-5 py-5">
                <p className="font-display text-4xl leading-none text-white tabular-nums">{inr(packagePrice)}</p>
                <p className="mt-2 text-sm text-gold-200">+ GST / traveller</p>
                <p className="mt-4 text-sm leading-6 text-white/85">
                  Fixed advance {inr(advanceAmount)} for every booking — same for everybody.
                </p>
                <p className="mt-3 border-t border-white/20 pt-3 text-sm text-white/70">
                  MOQs · samples · supplier meetings
                </p>
                <Link href="/booking" className={`${goldButtonClass} mt-4 w-full`}>
                  Reserve now
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-900 text-white" aria-label="Journey facts">
        <dl className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {[
            ["6 days · 5 nights", "Hong Kong · Guangzhou · Shenzhen"],
            ["Trade fair sourcing", "Factories, samples & commercial terms"],
            ["Fixed advance", `${inr(advanceAmount)} · same for all`],
          ].map(([title, detail]) => (
            <div key={title} className="border-white/10 px-5 py-5 sm:px-8 sm:[&:not(:last-child)]:border-r">
              <dt className="font-display text-2xl text-gold-200 sm:text-[1.65rem]">{title}</dt>
              <dd className="mt-1 text-sm text-white/65">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="journey" className="scroll-mt-24 bg-paper py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Business highlights</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
            Fair floors, wholesale markets, and electronics hubs.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65">
            Built for Indian buyers who want direct manufacturer access, clearer MOQs, and faster commercial decisions — not a tourist schedule.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <article key={item.title} className="overflow-hidden border border-line bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src={sitePath(item.image)} alt={item.title} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <div className="px-4 py-4">
                  <h3 className="text-base font-semibold text-navy-950">{item.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-ink/70">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((item, index) => {
              const Icon = PROMISE_ICONS[index];
              return (
                <li key={item.title} className="flex items-start gap-3 border border-line bg-ivory px-4 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy-950 text-gold-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-950">{item.title}</p>
                    <p className="mt-0.5 text-xs text-ink/65">{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="why" className="scroll-mt-24 bg-navy-950 py-14 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-300 uppercase">About the fair</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
            Built for Indian buyers who mean business.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY.map((item) => (
              <article key={item.number} className="border border-white/10 border-t-2 border-t-gold-400 bg-navy-900/60 px-5 py-6">
                <p className="font-display text-2xl text-gold-300">{item.number}</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="included" className="scroll-mt-24 bg-ivory py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Package includes</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
                Everything on the booking.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink/65">
              Visa fee, TCS, insurance, and personal shopping sit outside the price. GST is shown separately.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item, index) => {
              const Icon = INCLUDED_ICONS[index];
              return (
                <li key={item.title} className="border border-line bg-white px-4 py-5">
                  <span className="flex h-10 w-10 items-center justify-center bg-navy-950 text-gold-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-navy-950">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-ink/70">{item.detail}</p>
                </li>
              );
            })}
          </ul>

          <div id="ideal" className="mt-10 scroll-mt-24 bg-gold-400 px-5 py-6 sm:px-8">
            <p className="text-[0.7rem] font-bold tracking-[0.18em] text-navy-950 uppercase">Ideal for</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {IDEAL_FOR.map((item) => (
                <li key={item} className="bg-navy-950 px-3 py-2 text-sm font-medium text-gold-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="places" className="scroll-mt-24 bg-paper py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Markets & places</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
                Where the buying happens.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-ink/60">
              Main commercial stops only — day-by-day timings are confirmed with the group before ticketing, not published here as a fixed itinerary.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLACES.map((place) => (
              <article key={place.title} className="overflow-hidden border border-line bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src={sitePath(place.image)} alt={place.title} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                </div>
                <div className="px-4 py-4">
                  <h3 className="text-base font-semibold text-navy-950">{place.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-ink/70">{place.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 bg-navy-950 py-14 text-white md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-300 uppercase">Pricing & payment</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight sm:text-4xl">
            One business package. One fixed advance.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
            Per traveller before GST ({gst}%). The initial payment is {inr(advanceAmount)} for every booking — not a percentage, not tiered.
            Checkout uses a <span className="font-semibold text-gold-200">demo payment</span> — nothing is charged.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="overflow-hidden bg-crimson">
              <p className="bg-gold-400 px-5 py-2.5 text-[0.68rem] font-bold tracking-[0.16em] text-navy-950 uppercase">
                Business package
              </p>
              <div className="px-5 py-6">
                <h3 className="font-display text-4xl">{inr(packagePrice)}</h3>
                <p className="mt-1 text-sm text-gold-200">+ GST / traveller</p>
                <ul className="mt-4 space-y-1.5 text-sm text-white/80">
                  <li>Fair halls · Guangzhou markets · Shenzhen electronics</li>
                  <li>Flights, hotels, meals, translator, transfers</li>
                </ul>
                <Link href="/booking" className={`${goldButtonClass} mt-6`}>
                  Book your seat
                </Link>
              </div>
            </article>
            <article className="border border-white/15 bg-white px-5 py-6 text-ink">
              <p className="text-[0.68rem] font-bold tracking-[0.16em] text-gold-800 uppercase">Initial payment</p>
              <h3 className="mt-4 font-display text-4xl text-navy-950">{inr(advanceAmount)}</h3>
              <p className="mt-1 text-sm text-gold-800">Fixed · same for everybody</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink/65">
                <li>Holds the commercial seat</li>
                <li>Balance settled with the desk before departure</li>
              </ul>
              <a href="#terms" className={`${navyFill} mt-6`}>
                Accept terms to continue
              </a>
            </article>
          </div>

          <div id="payments" className="mt-8 scroll-mt-24 border-t border-white/15 pt-8">
            <h3 className="font-display text-2xl text-white">How payment works</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
              Accept the refund terms below, then hold the seat with the fixed demo advance. Remaining balance and any EMI are arranged with the desk. Referral codes from partner links are saved automatically.
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Accept terms", "Refund policy below"],
                [inr(advanceAmount), "Fixed demo advance"],
                ["Balance / EMI", "With the desk"],
              ].map(([title, detail], index) => (
                <li key={title} className="border border-white/10 bg-navy-900 px-4 py-4">
                  <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-gold-300 uppercase">0{index + 1}</p>
                  <p className="mt-2 font-display text-2xl text-white">{title}</p>
                  <p className="mt-1 text-sm text-white/60">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-paper py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">Quick answers.</h2>
          <div className="mt-8 border-t border-line">
            {FAQS.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      className="flex min-h-12 w-full items-center justify-between gap-4 py-3.5 text-left text-base font-semibold text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      {item.q}
                      <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  </h3>
                  {open ? <p className="pb-4 text-sm leading-6 text-ink/70">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-navy-900 py-14 text-white md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-300 uppercase">Contact</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Exploza Travels</h2>
            <address className="mt-4 text-sm leading-7 text-white/75 not-italic">
              {OFFICE.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <p className="mt-4 text-gold-200">
              <a href={CONTACT.phoneHref} className="hover:underline">{phone}</a>
            </p>
            <p className="text-gold-200">
              <a href={`mailto:${email}`} className="hover:underline">{email}</a>
            </p>
            <p className="text-white/70">
              <a href={CONTACT.websiteHref} className="hover:text-gold-200" target="_blank" rel="noreferrer">
                {CONTACT.website}
              </a>
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-xl font-medium text-gold-200 italic">Be a part of the world&apos;s largest trade fair.</p>
            <Link href="/booking" className={`${goldButtonClass} mt-5 lg:ml-auto`}>
              Book your seat
            </Link>
          </div>
        </div>
      </section>

      <section id="terms" className="scroll-mt-24 bg-paper py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Terms & conditions</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
            Refund, cancellation & force majeure
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink/70">
            Read the policy below. Accept it to continue to booking and the fixed demo advance of {inr(advanceAmount)}.
          </p>
          <div className="mt-8 max-h-[28rem] space-y-6 overflow-y-auto border border-line bg-white px-5 py-6">
            {REFUND_SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-navy-950">{section.title}</h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-5 text-ink/70">
                  {section.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink/60">
            Standalone page:{" "}
            <Link href="/refund-policy" className="font-semibold text-navy-800 underline-offset-2 hover:underline">
              /refund-policy
            </Link>
          </p>
          <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink/80">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-navy-950"
              checked={acceptedTerms}
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);
                if (event.target.checked) setTermsError("");
              }}
            />
            <span>
              I have read and accept the Refund, Cancellation & Force Majeure Policy for Canton Fair 2027, subject to my statutory rights under Indian law.
            </span>
          </label>
          {termsError ? <p role="alert" className="mt-3 text-sm text-crimson">{termsError}</p> : null}
          <button
            type="button"
            className={`${goldButtonClass} mt-6`}
            disabled={!acceptedTerms}
            onClick={continueToBooking}
          >
            Accept & continue to payment <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}

const navyFill =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-navy-950 px-5 text-[0.95rem] font-semibold text-white transition duration-200 hover:bg-navy-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";
