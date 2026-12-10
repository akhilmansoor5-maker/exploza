"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { QuoteTable } from "@/components/booking/QuoteTable";
import { fieldClass, goldButtonClass } from "@/components/ui";
import { inr, packageLabel } from "@/lib/format";
import { quote } from "@/lib/pricing";
import {
  createBooking,
  currentTier,
  earlyBirdTaken,
  normalizeCode,
  priceFor,
  useAppState,
} from "@/lib/store";
import type { Booking } from "@/lib/types";

type Field = "fullName" | "email" | "phone" | "city" | "travellers";

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  travellers: "1",
  couponCode: "",
};

export function BookingForm() {
  const router = useRouter();
  const { state, ready } = useAppState();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [prefilled, setPrefilled] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!state || prefilled) return;
    if (state.activeReferral) {
      setForm((current) => ({ ...current, couponCode: state.activeReferral ?? "" }));
    }
    setPrefilled(true);
  }, [state, prefilled]);

  const travellers = Math.max(1, Number(form.travellers) || 1);
  const tier = state ? currentTier(state) : "early-bird";
  const price = state ? priceFor(state, tier) : 130000;
  const gstRate = state?.settings.gstRate ?? 0.05;
  const advanceRate = state?.settings.advanceRate ?? 0.3;
  const preview = quote(price, travellers, gstRate, advanceRate);
  const previewBooking = {
    ...preview,
    packageTier: tier,
    advancePaid: false,
    status: "enquiry" as const,
  };
  const left = state ? Math.max(0, state.settings.earlyBirdLimit - earlyBirdTaken(state)) : null;
  const matched = state?.influencers.find((item) => item.couponCode === normalizeCode(form.couponCode));

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<Field, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = "Enter the lead traveller’s full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    const digits = form.phone.replace(/\D/g, "");
    const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) next.phone = "Enter a 10-digit Indian mobile number.";
    if (form.city.trim().length < 2) next.city = "Enter the city you are travelling from.";
    if (!Number.isFinite(travellers) || travellers < 1 || travellers > 8) {
      next.travellers = "Choose between 1 and 8 travellers.";
    }
    return { next, phone: local };
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const { next, phone } = validate();
    setErrors(next);
    const first = (["fullName", "email", "phone", "city", "travellers"] as Field[]).find((key) => next[key]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setSubmitting(true);
    const booking = createBooking({
      fullName: form.fullName,
      email: form.email,
      phone,
      city: form.city,
      travellers,
      couponCode: form.couponCode,
    });
    router.push(`/booking/checkout?id=${booking.id}`);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-14">
      <form onSubmit={onSubmit} noValidate className="bg-white px-5 py-7 sm:px-8" aria-describedby={Object.keys(errors).length ? "form-errors" : undefined}>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-800 uppercase">Seat request</p>
        <h1 className="mt-3 font-display text-5xl leading-none text-navy-950">Book your seat</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-ink/75">
          This holds a place in the presentation book. The price is confirmed on the next screen, before the demo advance.
        </p>
        {Object.keys(errors).length > 0 ? (
          <div id="form-errors" role="alert" className="mt-6 border border-crimson/30 bg-[#fdf6f6] px-4 py-3 text-sm text-crimson">
            Check the marked fields. The seat has not been saved.
          </div>
        ) : null}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field id="fullName" label="Full name" value={form.fullName} error={errors.fullName} autoComplete="name" onChange={(value) => set("fullName", value)} />
          <Field id="email" label="Email" type="email" value={form.email} error={errors.email} autoComplete="email" onChange={(value) => set("email", value)} />
          <Field id="phone" label="Phone number" type="tel" value={form.phone} error={errors.phone} autoComplete="tel" onChange={(value) => set("phone", value)} />
          <Field id="city" label="City" value={form.city} error={errors.city} autoComplete="address-level2" onChange={(value) => set("city", value)} />
          <div>
            <label htmlFor="travellers" className="text-sm font-semibold text-navy-950">
              Number of travellers <span className="text-crimson">*</span>
            </label>
            <select
              id="travellers"
              className={fieldClass}
              value={form.travellers}
              aria-invalid={Boolean(errors.travellers)}
              aria-describedby={errors.travellers ? "travellers-error" : "travellers-help"}
              onChange={(event) => set("travellers", event.target.value)}
            >
              {Array.from({ length: 8 }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {index + 1}
                </option>
              ))}
            </select>
            <p id="travellers-help" className="mt-1 text-sm text-ink/60">
              Price is per traveller. One form holds one early-bird place.
            </p>
            {errors.travellers ? <p id="travellers-error" className="mt-1 text-sm text-crimson">{errors.travellers}</p> : null}
          </div>
          <div>
            <label htmlFor="couponCode" className="text-sm font-semibold text-navy-950">
              Referral coupon code
            </label>
            <input
              id="couponCode"
              className={fieldClass}
              value={form.couponCode}
              autoCapitalize="characters"
              onChange={(event) => set("couponCode", event.target.value.toUpperCase())}
            />
            <p className="mt-1 text-sm text-ink/60">
              {matched
                ? `This seat will be attributed to ${matched.name}.`
                : form.couponCode.trim()
                  ? "This code does not match a partner yet. It will still be saved on the booking."
                  : "Optional. A partner link fills this in for you."}
            </p>
          </div>
        </div>
        <button type="submit" className={`${goldButtonClass} mt-8`} disabled={submitting || !ready}>
          {submitting ? "Saving the seat…" : "Continue to demo checkout"}
        </button>
      </form>
      <aside className="h-fit border border-line bg-ivory px-5 py-6 lg:sticky lg:top-28">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold-800 uppercase">This quote</p>
        <h2 className="mt-2 font-display text-3xl text-navy-950">{packageLabel(tier)}</h2>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {left === null
            ? "Reading the early-bird book…"
            : left > 0
              ? `${left} early ${left === 1 ? "place" : "places"} still open. This form would take one.`
              : "Early bird is full. This form is quoted at the regular price."}
        </p>
        <div className="mt-4">
          <QuoteTable booking={previewAsBooking(previewBooking)} />
        </div>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          Advance shown: {inr(preview.advanceAmount)}. The next step labels the transaction as a demo payment.
        </p>
        <Link href="/#pricing" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-navy-800 underline-offset-4 hover:underline">
          Read the price again
        </Link>
      </aside>
    </div>
  );
}

function previewAsBooking(preview: {
  packageTier: Booking["packageTier"];
  pricePerPerson: number;
  travellers: number;
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  advanceAmount: number;
  balance: number;
}): Booking {
  return {
    id: "preview",
    fullName: "",
    email: "",
    phone: "",
    city: "",
    couponCode: null,
    influencerId: null,
    advancePaid: false,
    status: "enquiry",
    paymentRef: null,
    paidAt: null,
    createdAt: "",
    ...preview,
  };
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: Field;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="sm:col-span-1">
      <label htmlFor={id} className="text-sm font-semibold text-navy-950">
        {label} <span className="text-crimson">*</span>
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-crimson">
          {error}
        </p>
      ) : null}
    </div>
  );
}
