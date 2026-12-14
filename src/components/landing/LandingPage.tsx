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
      <section className="relative min-h-[88dvh] overflow-hidden text-navy-950">
        <Image
          src={sitePath("/images/hero-light-harbour.jpg")}
          alt="Bright daytime harbour skyline for the Canton Fair journey."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/88 to-paper/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-paper/70" />
        <div className="relative mx-auto flex min-h-[88dvh] max-w-6xl flex-col justify-end px-5 pt-28 pb-10 sm:px-8 lg:justify-center lg:pb-14">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-center">
            <div>
              <p className="rise text-[0.7rem] font-semibold tracking-[0.24em] text-gold-800 uppercase">
                Exploza Travel & Leisure LLP
              </p>
              <p className="rise rise-2 mt-3 text-lg font-medium text-navy-800 italic sm:text-xl">
                Explore · Connect · Grow
              </p>
              <h1 className="rise rise-3 mt-3 font-display text-5xl leading-[0.94] text-navy-950 sm:text-6xl lg:text-7xl">
                Canton Fair
                <span className="mt-1 block text-gold-500">2027</span>
              </h1>
              <p className="rise rise-4 mt-3 max-w-lg text-xl font-medium text-navy-900 sm:text-2xl">
                The Business Discovery Journey
              </p>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-7 text-ink/75">
                Six days · five nights · Hong Kong, Guangzhou, Shenzhen. Flights, hotels, meals, translator, and transfers included.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-navy-800/70">
                <li>April 2027</li>
                <li className="text-gold-500" aria-hidden="true">·</li>
                <li>Planned 14–19 April</li>
                <li className="text-gold-500" aria-hidden="true">·</li>
                <li>141st Canton Fair</li>
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/booking" className={goldButtonClass}>
                  Book your seat <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#itinerary" className={ghostButtonClass}>
                  See the itinerary
                </a>
              </div>
            </div>
            <aside className="overflow-hidden border border-gold-400/50 bg-white/90 shadow-[0_20px_50px_rgba(26,43,69,0.12)] backdrop-blur" aria-label="Early bird price">
              <p className="bg-gold-400 px-4 py-2 text-center text-[0.68rem] font-bold tracking-[0.16em] text-navy-950 uppercase">
                Early bird · first {limit}
              </p>
              <div className="px-5 py-5">
                <p className="font-display text-4xl leading-none text-navy-950 tabular-nums">{inr(earlyPrice)}</p>
                <p className="mt-2 text-sm text-gold-800">+ GST / traveller</p>
                <p className="mt-4 text-sm leading-6 text-ink/75">
                  {left === null
                    ? "Checking early places…"
                    : left === 0
                      ? "Early bird full. Regular rate applies."
                      : left === 1
                        ? "1 early seat still open."
                        : `${left} early seats still open.`}
                </p>
                <p className="mt-3 border-t border-line pt-3 text-sm text-ink/65">
                  Then {inr(regularPrice)} + GST
                </p>
                <Link href="/booking" className={`${goldButtonClass} mt-4 w-full`}>
                  Reserve now
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/80" aria-label="Journey facts">
        <dl className="mx-auto grid max-w-6xl sm:grid-cols-3">
          {[
            ["6 days · 5 nights", "Hong Kong · Guangzhou · Shenzhen"],
            ["Pazhou complex", "China Import and Export Fair"],
            ["Flexible payment", "Demo advance · EMI with desk"],
          ].map(([title, detail]) => (
            <div key={title} className="border-line px-5 py-5 sm:px-8 sm:[&:not(:last-child)]:border-r">
              <dt className="font-display text-2xl text-navy-950 sm:text-[1.65rem]">{title}</dt>
              <dd className="mt-1 text-sm text-ink/60">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="journey" className="scroll-mt-24 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">The journey</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl md:text-5xl">
              A buying trip, not a sightseeing bus.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-ink/70">
              Arrive through Hong Kong, work Phase 1 at Pazhou, finish in Shenzhen. Exploza hosts the group end to end from Manjeri.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CITIES.map((city) => (
              <article key={city.city} className="group overflow-hidden border border-line bg-white shadow-[0_12px_36px_rgba(26,43,69,0.06)]">
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={city.image}
                    alt={city.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-4 py-4">
                  <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-gold-800 uppercase">{city.role}</p>
                  <h3 className="mt-1 font-display text-2xl text-navy-950">{city.city}</h3>
                  <p className="mt-1 text-sm leading-5 text-ink/65">{city.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-10 md:py-12">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-2">
          <figure className="relative aspect-[16/10] overflow-hidden">
            <Image src={sitePath("/images/fair-hall.jpg")} alt="Bright Canton Fair exhibition hall aisles." fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </figure>
          <figure className="relative aspect-[16/10] overflow-hidden">
            <Image src={sitePath("/images/pearl-cruise.jpg")} alt="Daytime Pearl River cruise with city skyline." fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </figure>
        </div>
      </section>

      <section id="why" className="scroll-mt-24 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Why attend</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
            Built for Indian buyers who mean business.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {WHY.map((item) => (
              <article key={item.number} className="border border-line border-t-2 border-t-gold-400 bg-white px-5 py-6 shadow-[0_10px_28px_rgba(26,43,69,0.04)]">
                <p className="font-display text-2xl text-gold-500">{item.number}</p>
                <h3 className="mt-3 text-lg font-semibold text-navy-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <figure className="relative h-56 overflow-hidden sm:h-72">
        <Image
          src={sitePath("/images/business-handshake.jpg")}
          alt="Business partners shaking hands at a trade fair."
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/90 via-paper/45 to-transparent" />
        <figcaption className="absolute inset-0 mx-auto flex max-w-6xl items-end px-5 pb-7 sm:px-8 sm:pb-9">
          <p className="max-w-xl text-2xl font-medium text-navy-950 italic sm:text-3xl">Your gateway to global business.</p>
        </figcaption>
      </figure>

      <section id="included" className="scroll-mt-24 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Included</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
                Everything on the booking.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink/60">
              Visa fee, TCS, insurance, and personal shopping sit outside the price. GST is shown separately.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {INCLUDED.map((item, index) => {
              const Icon = INCLUDED_ICONS[index];
              return (
                <article key={item.title} className="border border-line bg-white px-4 py-5">
                  <span className="flex h-10 w-10 items-center justify-center bg-mist text-navy-900">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-navy-950">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-ink/65">{item.detail}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((shot) => (
              <figure key={shot.src} className="relative aspect-[4/3] overflow-hidden border border-line bg-white">
                <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/70 to-transparent px-3 pb-3 pt-8 text-xs font-medium text-white">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="itinerary" className="scroll-mt-24 bg-mist py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Itinerary</p>
              <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">Six days, five nights.</h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-ink/60">Planned 14–19 April 2027 · Phase 1</p>
          </div>
          <ol className="mt-8 divide-y divide-line border-y border-line bg-white/70">
            {ITINERARY.map((day) => (
              <li key={day.day} className="grid gap-2 px-4 py-4 sm:grid-cols-[3.5rem_9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6 sm:px-5">
                <p className="font-display text-2xl text-gold-500">{day.day}</p>
                <p className="text-xs font-semibold tracking-[0.14em] text-navy-800 uppercase">{day.city}</p>
                <div>
                  <h3 className="text-base font-semibold text-navy-950">{day.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink/65">{day.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">Pricing & payment</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-navy-950 sm:text-4xl">
            Early bird closes after {limit} bookings.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65">
            Per traveller before GST ({gst}%). One booking takes one early place.
            {ready && left !== null
              ? ` ${left === 0 ? "No early place left in this browser." : `${left} of ${limit} still open.`}`
              : ""}{" "}
            Checkout uses a <span className="font-semibold text-navy-950">demo payment</span> — nothing is charged.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="overflow-hidden border border-gold-400/40 bg-gold-100">
              <p className="bg-gold-400 px-5 py-2.5 text-[0.68rem] font-bold tracking-[0.16em] text-navy-950 uppercase">
                Early bird · {limit} only
              </p>
              <div className="px-5 py-6">
                <h3 className="font-display text-4xl text-navy-950">{inr(earlyPrice)}</h3>
                <p className="mt-1 text-sm text-gold-800">+ GST / traveller</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink/70">
                  <li>First {limit} active bookings</li>
                  <li>Cancelled seats reopen</li>
                </ul>
                <Link href="/booking" className={`${goldButtonClass} mt-6`}>
                  {left === 0 ? "Early bird held" : "Book early seat"}
                </Link>
              </div>
            </article>
            <article className="border border-line bg-white px-5 py-6 shadow-[0_10px_28px_rgba(26,43,69,0.04)]">
              <p className="text-[0.68rem] font-bold tracking-[0.16em] text-gold-800 uppercase">Regular</p>
              <h3 className="mt-4 font-display text-4xl text-navy-950">{inr(regularPrice)}</h3>
              <p className="mt-1 text-sm text-gold-800">+ GST / traveller</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink/65">
                <li>Same six days and inclusions</li>
                <li>Applies after early bird fills</li>
              </ul>
              <Link href="/booking" className={`${navyFill} mt-6`}>
                Book your seat
              </Link>
            </article>
          </div>

          <div id="payments" className="mt-8 scroll-mt-24 border-t border-line pt-8">
            <h3 className="font-display text-2xl text-navy-950">Pay in parts · demo gateway</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65">
              Hold the seat with a demo advance. Balance via part payments or EMI with the desk. Referral codes from partner links are saved and attributed automatically.
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                [`${split[0]}% advance`, "Demo pay now"],
                [`${split[1]}%`, "Before departure"],
                [`${split[2]}%`, "Final / EMI"],
              ].map(([title, detail], index) => (
                <li key={title} className="border border-line bg-white px-4 py-4">
                  <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-gold-800 uppercase">0{index + 1}</p>
                  <p className="mt-2 font-display text-2xl text-navy-950">{title}</p>
                  <p className="mt-1 text-sm text-ink/60">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-white/70 py-14 md:py-16">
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

      <section id="contact" className="scroll-mt-24 border-t border-line bg-mist py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-gold-800 uppercase">The desk</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-navy-950 sm:text-4xl">Exploza Travel & Leisure LLP</h2>
            <address className="mt-4 text-sm leading-7 text-ink/70 not-italic">
              {OFFICE.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            {state?.settings.phone ? <p className="mt-3 text-navy-900">{state.settings.phone}</p> : null}
            {state?.settings.email ? <p className="text-navy-900">{state.settings.email}</p> : null}
          </div>
          <div className="lg:text-right">
            <p className="text-xl font-medium text-navy-800 italic">Be a part of the world&apos;s largest trade fair.</p>
            <Link href="/booking" className={`${goldButtonClass} mt-5 lg:ml-auto`}>
              Book your seat
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const navyFill =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-navy-900 px-5 text-[0.95rem] font-semibold text-white transition duration-200 hover:bg-navy-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900";

const CITIES = [
  {
    city: "Hong Kong",
    role: "Day 1 · Arrival",
    image: sitePath("/images/city-hong-kong.jpg"),
    alt: "Victoria Harbour and the Hong Kong skyline.",
    copy: "Airport pickup and a four-star night.",
  },
  {
    city: "Guangzhou",
    role: "Days 2–4 · Fair",
    image: sitePath("/images/city-guangzhou.jpg"),
    alt: "Canton Tower in Guangzhou.",
    copy: "Pazhou halls, sourcing, Pearl River.",
  },
  {
    city: "Shenzhen",
    role: "Day 5 · Context",
    image: sitePath("/images/shenzhen-day.jpg"),
    alt: "Bright daytime Shenzhen technology district.",
    copy: "Tech district, then airport home.",
  },
];

const GALLERY = [
  { src: sitePath("/images/airport-arrival.jpg"), alt: "Airport arrival lounge in soft daylight.", label: "Airport pickup" },
  { src: sitePath("/images/hotel-room.jpg"), alt: "Bright four-star hotel room with city view.", label: "4-star hotels" },
  { src: sitePath("/images/shared-meals.jpg"), alt: "Shared Indian and Chinese meal table.", label: "Meals included" },
  { src: sitePath("/images/translator-meeting.jpg"), alt: "Translator helping a buyer at a trade booth.", label: "Translator" },
  { src: sitePath("/images/city-transfer.jpg"), alt: "Executive transfer van on a bright city highway.", label: "Transfers" },
  { src: sitePath("/images/fair-hall.jpg"), alt: "Exhibition hall at Canton Fair.", label: "Fair halls" },
  { src: sitePath("/images/pearl-cruise.jpg"), alt: "Pearl River daytime cruise.", label: "Pearl River" },
  { src: sitePath("/images/business-handshake.jpg"), alt: "Business handshake after a meeting.", label: "Networking" },
];
