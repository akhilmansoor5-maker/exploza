"use client";

import { useCallback, useEffect, useState } from "react";
import { basePath } from "@/lib/paths";
import { quote } from "@/lib/pricing";
import {
  createSeed,
  PARTNER_PASSWORD,
  STORAGE_KEY,
  STORE_EVENT,
} from "@/lib/seed";
import type {
  AppState,
  Booking,
  BookingInput,
  BookingStatus,
  Influencer,
  InfluencerInput,
  PackageTier,
  Settings,
} from "@/lib/types";

let memory: AppState | null = null;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isState(value: unknown): value is AppState {
  if (!value || typeof value !== "object") return false;
  const state = value as AppState;
  return (
    state.version === 1 &&
    Array.isArray(state.bookings) &&
    Array.isArray(state.influencers) &&
    Array.isArray(state.clicks) &&
    Boolean(state.settings)
  );
}

export function loadState(): AppState {
  if (typeof window === "undefined") return createSeed();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeed();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      memory = seed;
      return clone(seed);
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isState(parsed)) {
      const seed = createSeed();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      memory = seed;
      return clone(seed);
    }
    memory = parsed;
    return clone(parsed);
  } catch {
    if (!memory) memory = createSeed();
    return clone(memory);
  }
}

export function saveState(state: AppState) {
  memory = clone(state);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* The in-memory copy still drives this session. */
  }
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function useAppState() {
  const [state, setState] = useState<AppState | null>(null);

  useEffect(() => {
    const sync = () => setState(loadState());
    sync();
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const commit = useCallback((mutator: (draft: AppState) => void) => {
    const next = loadState();
    mutator(next);
    saveState(next);
    setState(clone(next));
  }, []);

  return { state, ready: state !== null, commit };
}

export function earlyBirdTaken(state: AppState) {
  return state.bookings.filter(
    (booking) => booking.packageTier === "early-bird" && booking.status !== "cancelled",
  ).length;
}

export function currentTier(state: AppState): PackageTier {
  return earlyBirdTaken(state) < state.settings.earlyBirdLimit ? "early-bird" : "regular";
}

export function priceFor(state: AppState, tier: PackageTier) {
  return tier === "early-bird" ? state.settings.earlyBirdPrice : state.settings.regularPrice;
}

export function normalizeCode(value: string) {
  return value
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 16);
}

export function captureReferral(raw: string) {
  const code = normalizeCode(raw);
  if (!code) return;
  const state = loadState();
  state.activeReferral = code;
  const sessionKey = `exploza-click-${code}`;
  try {
    if (!window.sessionStorage.getItem(sessionKey)) {
      window.sessionStorage.setItem(sessionKey, "1");
      const existing = state.clicks.find((click) => click.code === code);
      if (existing) {
        existing.count += 1;
        existing.lastAt = new Date().toISOString();
      } else {
        state.clicks.push({ code, count: 1, lastAt: new Date().toISOString() });
      }
    }
  } catch {
    /* Click counts are demo metrics. A blocked session store should not stop the visit. */
  }
  saveState(state);
}

export function createBookingId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let body = "";
  for (const byte of bytes) body += alphabet[byte % alphabet.length];
  return `CF27-${body}`;
}

export function createBooking(input: BookingInput): Booking {
  const state = loadState();
  const code = normalizeCode(input.couponCode);
  const influencer = code
    ? state.influencers.find((item) => item.couponCode === code)
    : undefined;
  const tier = currentTier(state);
  const priced = quote(priceFor(state, tier), input.travellers, state.settings.gstRate, state.settings.advanceRate);
  const booking: Booking = {
    id: createBookingId(),
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone,
    city: input.city.trim(),
    travellers: input.travellers,
    couponCode: code || null,
    influencerId: influencer?.id ?? null,
    packageTier: tier,
    pricePerPerson: priced.pricePerPerson,
    subtotal: priced.subtotal,
    gstRate: priced.gstRate,
    gstAmount: priced.gstAmount,
    total: priced.total,
    advanceAmount: priced.advanceAmount,
    balance: priced.balance,
    advancePaid: false,
    status: "enquiry",
    paymentRef: null,
    paidAt: null,
    createdAt: new Date().toISOString(),
  };
  state.bookings.unshift(booking);
  if (code) state.activeReferral = code;
  saveState(state);
  return booking;
}

export function markAdvancePaid(id: string) {
  const state = loadState();
  const booking = state.bookings.find((item) => item.id === id);
  if (!booking) return { ok: false as const, reason: "missing" as const };
  if (booking.status === "cancelled") return { ok: false as const, reason: "cancelled" as const };
  if (!booking.advancePaid) {
    booking.advancePaid = true;
    booking.status = "advance-paid";
    booking.paidAt = new Date().toISOString();
    booking.paymentRef = `DEMO-${booking.id}`;
    saveState(state);
  }
  return { ok: true as const, booking };
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const state = loadState();
  const booking = state.bookings.find((item) => item.id === id);
  if (!booking) return;
  booking.status = status;
  const paidStatus = status === "advance-paid" || status === "confirmed" || status === "completed";
  if (paidStatus && !booking.advancePaid) {
    booking.advancePaid = true;
    booking.paidAt = new Date().toISOString();
    booking.paymentRef = `DEMO-${booking.id}`;
  }
  saveState(state);
}

export function suggestCoupon(name: string, existing: string[]) {
  const first = name.trim().split(/\s+/)[0]?.replace(/[^a-zA-Z]/g, "").toUpperCase() || "PARTNER";
  const base = first.slice(0, 8);
  for (let n = 10; n < 100; n += 1) {
    const code = `${base}${n}`;
    if (!existing.includes(code)) return code;
  }
  return `${base}10`;
}

export function addInfluencer(input: InfluencerInput) {
  const state = loadState();
  const code = normalizeCode(input.couponCode);
  if (!code || state.influencers.some((item) => item.couponCode === code)) {
    return { ok: false as const, reason: "That coupon code is already in use." };
  }
  const email = input.email.trim().toLowerCase();
  if (state.influencers.some((item) => item.email === email)) {
    return { ok: false as const, reason: "That email is already a partner login." };
  }
  const influencer: Influencer = {
    id: `inf-${code.toLowerCase()}`,
    name: input.name.trim(),
    email,
    password: PARTNER_PASSWORD,
    couponCode: code,
    city: input.city.trim(),
    focus: input.focus.trim(),
    joinedAt: new Date().toISOString(),
  };
  state.influencers.unshift(influencer);
  if (!state.clicks.some((click) => click.code === code)) {
    state.clicks.push({ code, count: 0, lastAt: influencer.joinedAt });
  }
  saveState(state);
  return { ok: true as const, influencer };
}

export function saveSettings(settings: Settings) {
  const state = loadState();
  state.settings = settings;
  saveState(state);
}

export function resetDemo() {
  const seed = createSeed();
  saveState(seed);
  if (typeof window === "undefined") return;
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.sessionStorage.length; i += 1) {
      const key = window.sessionStorage.key(i);
      if (key?.startsWith("exploza-click-")) keys.push(key);
    }
    keys.forEach((key) => window.sessionStorage.removeItem(key));
  } catch {
    /* Session flags are only a guard against double-counting. */
  }
}

export function referralLabel(state: AppState, booking: Booking) {
  if (booking.influencerId) {
    return state.influencers.find((item) => item.id === booking.influencerId)?.name ?? booking.couponCode ?? "Partner";
  }
  if (booking.couponCode) return `Unmatched · ${booking.couponCode}`;
  return "Direct";
}

export function influencerStats(state: AppState, influencer: Influencer) {
  const clicks = state.clicks.find((click) => click.code === influencer.couponCode)?.count ?? 0;
  const attributed = state.bookings.filter((booking) => booking.influencerId === influencer.id);
  const leads = attributed.filter((booking) => booking.status !== "cancelled");
  const paid = leads.filter((booking) => booking.advancePaid);
  const advance = paid.reduce((sum, booking) => sum + booking.advanceAmount, 0);
  return {
    clicks,
    leads: leads.length,
    bookings: paid.length,
    advance,
    conversion: clicks > 0 ? paid.length / clicks : null,
    customers: attributed,
  };
}

export function referralLink(code: string) {
  const path = `${basePath}/?ref=${code}`;
  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}
