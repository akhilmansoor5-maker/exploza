"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BedDouble, Car, ChevronDown, Languages, Plane, UtensilsCrossed } from "lucide-react";
import { FAQS, INCLUDED, ITINERARY, WHY } from "@/lib/content";
import { sitePath } from "@/lib/paths";
import { inr } from "@/lib/format";
import { OFFICE, paymentSplit } from "@/lib/pricing";
import { earlyBirdTaken, useAppState } from "@/lib/store";
import { ghostButtonClass, goldButtonClass } from "@/components/ui";

const INCLUDED_ICONS = [Plane, BedDouble, UtensilsCrossed, Languages, Car];

export function LandingPage() {
  const { state, ready } = useAppState();
  const [openFaq, setOpenFaq] = useState(0);
  const limit = state?.settings.earlyBirdLimit ?? 6;
  const taken = state ? earlyBirdTaken(state) : null;
  const left = taken === null ? null : Math.max(0, limit - taken);
  const earlyPrice = state?.settings.earlyBirdPrice ?? 130000;
  const regularPrice = state?.settings.regularPrice ?? 150000;
  const gst = Math.round((state?.settings.gstRate ?? 0.05) * 100);
  const split = paymentSplit(state?.settings.advanceRate ?? 0.3);

  return (
    <>
      <section className="relative min-h-dvh overflow-hidden bg-navy-950 text-white">
        <Image
          src={sitePath("/images/guangzhou-river.jpg")}
          alt="Guangzhou at night, with Canton Tower beside the Pearl River."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />
        <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pt-28 pb-12 sm:px-8 lg:justify-center lg:pb-16">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
            <div>
              <p className="rise text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
                Exploza Travel & Leisure LLP
              </p>
              <p className="rise rise-2 mt-4 font-sans text-xl font-medium text-gold-200 italic sm:text-2xl">Explore · Connect · Grow</p>
              <h1 className="rise rise-3 mt-3 font-display text-[4.25rem] leading-[0.9] text-white sm:text-8xl lg:text-[6.5rem]">
                Canton
                <span className="block">Fair</span>
                <span className="block text-gold-300">2027</span>
              </h1>
              <p className="rise rise-4 mt-4 max-w-xl font-sans text-2xl font-medium text-white italic sm:text-3xl">
                The Business Discovery Journey
              </p>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                Six days and five nights for Indian buyers. Land in Hong Kong, work the halls in Guangzhou, and read the market in Shenzhen — with flights, four-star hotels, and an English-speaking translator already arranged.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
                <li>April 2027</li>
                <li className="text-gold-400" aria-hidden="true">/</li>
                <li>6 days · 5 nights</li>
                <li className="text-gold-400" aria-hidden="true">/</li>
                <li>Guangzhou · Shenzhen · Hong Kong</li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/booking" className={goldButtonClass}>
                  Book your seat <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#itinerary" className={ghostButtonClass}>
                  See the six days
                </a>
              </div>
            </div>
            <aside className="overflow-hidden bg-crimson shadow-[0_24px_60px_rgba(0,0,0,0.35)]" aria-label="Early bird price">
              <p className="bg-gold-400 px-4 py-2 text-center text-[0.7rem] font-bold tracking-[0.18em] text-navy-950 uppercase">
                Early bird · first {limit} bookings
              </p>
              <div className="px-6 py-6">
                <p className="font-display text-5xl leading-none text-white tabular-nums">{inr(earlyPrice)}</p>
                <p className="mt-2 text-sm text-gold-200">+ GST, per traveller</p>
                <p className="mt-5 text-sm leading-6 text-white/85">
                  {left === null
                    ? "Checking how many early places are still open."
                    : left === 0
                      ? "The early bookings are held. The regular price now applies."
                      : left === 1
                        ? "One early booking is still open."
                        : `${left} early bookings are still open.`}
                </p>
                <p className="mt-4 border-t border-white/20 pt-4 text-sm text-white/75">
                  After that, {inr(regularPrice)} + GST.
                </p>
                <Link href="/booking" className={`${goldButtonClass} mt-5 w-full`}>
                  Book your seat
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-900 text-white" aria-label="Journey facts">
        <dl className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {[
            ["141st session", "Planned 15 April – 5 May 2027"],
            ["Pazhou complex", "China Import and Export Fair, Guangzhou"],
            ["Three cities", "Hong Kong, Guangzhou, Shenzhen"],
          ].map(([title, detail]) => (
            <div key={title} className="border-white/10 px-5 py-6 sm:px-8 sm:[&:not(:last-child)]:border-r">
              <dt className="font-display text-3xl text-gold-200">{title}</dt>
              <dd className="mt-1 text-sm text-white/70">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="journey" className="scroll-mt-24 bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">01 — The journey</p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">
              A buying journey, not a sightseeing bus.
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-ink/80">
              <p>
                The 141st Canton Fair is planned to open in Guangzhou on 15 April 2027, in three phases, at the complex on Yuejiang Zhong Road. This package is built for the opening phase.
              </p>
              <p>
                You arrive through Hong Kong, spend the working days with suppliers in Pazhou, take an evening on the Pearl River, and finish in Shenzhen before the flight home. The planned window is 14–19 April 2027. Exploza confirms the flights before anyone is asked to treat a seat as ticketed.
              </p>
              <p>
                Your gateway to global business is a desk that stays with the group: translator, hotels, meals, and the rides between cities. The poster says it in one line. The six days are how it actually happens.
              </p>
            </div>
            <Link href="/booking" className={`${navyFill} mt-8`}>
              Book your seat <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <figure className="border border-gold-500/50 bg-navy-950 p-3 shadow-[0_20px_50px_rgba(6,18,43,0.18)]">
            <Image
              src={sitePath("/brand/announcement.jpg")}
              alt="Exploza announcement poster for Canton Fair 2027, The Business Discovery Journey, with the early bird price and the Manjeri office address."
              width={900}
              height={1200}
              className="h-auto w-full"
            />
            <figcaption className="px-2 pt-3 pb-1 text-xs tracking-[0.16em] text-gold-300 uppercase">
              The announcement
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="why" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">02 — Why attend</p>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">
            Why a buyer spends six days on this fair.
          </h2>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {WHY.map((item) => (
              <article key={item.number} className="grid gap-3 py-7 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8">
                <p className="font-display text-3xl text-gold-500">{item.number}</p>
                <div>
                  <h3 className="font-display text-3xl text-navy-950">{item.title}</h3>
                  <p className="mt-2 max-w-3xl text-base leading-7 text-ink/80">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <figure className="relative h-80 overflow-hidden sm:h-[28rem]">
        <Image
          src={sitePath("/images/handshake.jpg")}
          alt="Two people closing a business handshake."
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/25 to-navy-950/10" />
        <figcaption className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl items-end px-5 pb-8 sm:px-8 sm:pb-12">
          <p className="max-w-3xl font-sans text-4xl font-medium text-white italic sm:text-5xl">Your gateway to global business.</p>
        </figcaption>
      </figure>

      <section id="highlights" className="scroll-mt-24 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">03 — The route</p>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">
            Hong Kong, then the fair, then Shenzhen.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/80">
            The package is one hosted line through three cities. Nothing here is a free afternoon added to fill a brochure. Each stop is on the way to a supplier, or on the way home from one.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CITIES.map((city) => (
              <article key={city.city} className="bg-white">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={city.image} alt={city.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <div className="border border-t-0 border-line px-5 py-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">{city.role}</p>
                  <h3 className="mt-2 font-display text-4xl text-navy-950">{city.city}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/75">{city.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="included" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">04 — What&apos;s included</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">Five promises. All of them on the booking.</h2>
            <p className="mt-5 text-base leading-7 text-ink/80">
              The visa fee, TCS, insurance, and personal shopping sit outside this price. GST is calculated on the quote, not hidden inside it.
            </p>
            <Link href="/booking" className={`${navyFill} mt-8`}>
              Book your seat
            </Link>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {INCLUDED.map((item, index) => {
              const Icon = INCLUDED_ICONS[index];
              return (
                <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-6">
                  <span className="flex h-11 w-11 items-center justify-center bg-navy-950 text-gold-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink/75">{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="itinerary" className="scroll-mt-24 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">05 — Six days, five nights</p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">The days, in the order you will live them.</h2>
            <p className="max-w-sm text-sm leading-6 text-ink/70">Planned window 14–19 April 2027, against Phase 1 of the fair. Timings are confirmed with the group before tickets are issued.</p>
          </div>
          <ol className="mt-12">
            {ITINERARY.map((day) => (
              <li key={day.day} className="grid gap-3 border-t border-line py-7 md:grid-cols-[5.5rem_11rem_minmax(0,1fr)] md:gap-8">
                <p className="font-display text-4xl text-gold-500">{day.day}</p>
                <p className="text-sm font-semibold tracking-[0.14em] text-navy-800 uppercase">{day.city}</p>
                <div>
                  <h3 className="text-xl font-semibold text-navy-950">{day.title}</h3>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-ink/75">{day.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">06 — Pricing</p>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">Two prices. The early one closes itself.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">
            Both figures are per traveller, before GST. This quote uses GST at {gst}%. One booking — not one traveller — takes one early place.
            {ready && left !== null ? ` ${left === 0 ? "No early place is open in this browser." : `${left} of ${limit} early ${left === 1 ? "place is" : "places are"} still open.`}` : ""}
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden bg-crimson">
              <p className="bg-gold-400 px-6 py-3 text-xs font-bold tracking-[0.18em] text-navy-950 uppercase">Early bird · {limit} bookings only</p>
              <div className="px-6 py-8">
                <h3 className="font-display text-5xl text-white">{inr(earlyPrice)}</h3>
                <p className="mt-2 text-gold-200">+ GST, per traveller</p>
                <ul className="mt-6 space-y-2 text-sm leading-6 text-white/85">
                  <li>Held for the first {limit} active bookings.</li>
                  <li>A cancelled booking returns its place.</li>
                  <li>The whole party on that form travels at this rate.</li>
                </ul>
                <Link href="/booking" className={`${goldButtonClass} mt-8`}>
                  {left === 0 ? "Early bird is held" : "Book the early seat"}
                </Link>
              </div>
            </article>
            <article className="bg-white px-6 py-8 text-ink">
              <p className="text-xs font-bold tracking-[0.18em] text-gold-800 uppercase">Regular · after the six</p>
              <h3 className="mt-6 font-display text-5xl text-navy-950">{inr(regularPrice)}</h3>
              <p className="mt-2 text-gold-800">+ GST, per traveller</p>
              <ul className="mt-6 space-y-2 text-sm leading-6 text-ink/75">
                <li>The same six days, the same inclusions.</li>
                <li>Applies automatically once six early bookings are active.</li>
                <li>Shown on your booking summary before you continue.</li>
              </ul>
              <Link href="/booking" className={`${navyFill} mt-8`}>
                Book your seat
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section id="payments" className="scroll-mt-24 bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">07 — Flexible payment</p>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">Pay in parts. Or ask the desk about EMI.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/80">
            The poster offers EMI or part payments. On this prototype you can reserve with the advance only. The button is marked demo payment. Nothing is charged.
          </p>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["To hold the seat", `${split[0]}% advance`, "Paid on the booking desk. This is the only amount the demo checkout collects."],
              ["Before departure", `${split[1]}% `, "A part payment, collected by the desk ahead of the flights. Not taken on this website."],
              ["Final part", `${split[2]}%`, "The remaining balance, seven days before departure, unless an EMI plan is agreed instead."],
            ].map(([kicker, title, body], index) => (
              <li key={kicker} className="border-t-2 border-navy-950 bg-white px-5 py-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-800 uppercase">0{index + 1}</p>
                <h3 className="mt-4 font-display text-4xl text-navy-950">{title}</h3>
                <p className="mt-1 text-sm font-semibold text-navy-800">{kicker}</p>
                <p className="mt-3 text-sm leading-6 text-ink/75">{body}</p>
              </li>
            ))}
          </ol>
          <Link href="/booking" className={`${navyFill} mt-10`}>
            Book your seat
          </Link>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-800 uppercase">08 — Questions</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-navy-950 sm:text-6xl">Before you hold a seat.</h2>
          <div className="mt-10 border-t border-line">
            {FAQS.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                    >
                      {item.q}
                      <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  </h3>
                  {open ? <p className="pb-5 text-base leading-7 text-ink/80">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-navy-900 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">09 — The desk</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">Exploza Travel & Leisure LLP</h2>
            <address className="mt-6 text-lg leading-8 text-white/85 not-italic">
              {OFFICE.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            {state?.settings.phone ? <p className="mt-4 text-gold-200">{state.settings.phone}</p> : null}
            {state?.settings.email ? <p className="text-gold-200">{state.settings.email}</p> : null}
          </div>
          <div>
            <p className="font-sans text-2xl font-medium text-gold-200 italic sm:text-3xl">Be a part of the world&apos;s largest trade fair.</p>
            <Link href="/booking" className={`${goldButtonClass} mt-6`}>
              Book your seat
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const navyFill =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-navy-950 px-5 text-[0.95rem] font-semibold text-white transition duration-200 hover:bg-navy-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";

const CITIES = [
  {
    city: "Hong Kong",
    role: "Day 1 · Arrival",
    image: sitePath("/images/hong-kong.jpg"),
    alt: "Victoria Harbour and the Hong Kong skyline at dusk, where the group lands.",
    copy: "Airport pickup and a four-star night, so Guangzhou starts after sleep rather than after a terminal.",
  },
  {
    city: "Guangzhou",
    role: "Days 2–4 · The fair",
    image: sitePath("/images/canton-tower.jpg"),
    alt: "Canton Tower in Guangzhou, lit gold against the night.",
    copy: "The Pazhou complex, supplier meetings with a translator, the trade districts, and an evening on the Pearl River.",
  },
  {
    city: "Shenzhen",
    role: "Day 5 · The context",
    image: sitePath("/images/shenzhen-night.jpg"),
    alt: "The Shenzhen skyline at night, last city before departure.",
    copy: "The technology district and commercial hubs, then breakfast, checkout, and the airport transfer home.",
  },
];
