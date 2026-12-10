"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Download,
  LayoutDashboard,
  LogOut,
  Search,
  Settings as SettingsIcon,
  Ticket,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CopyLink } from "@/components/CopyLink";
import { StatCard, StatusPill, fieldClass, goldButtonClass, navyButtonClass } from "@/components/ui";
import { downloadCsv } from "@/lib/csv";
import { formatDate, formatPercent, formatPhone, inr, packageLabel, statusLabel } from "@/lib/format";
import { ADMIN_PASSWORD, PARTNER_PASSWORD } from "@/lib/seed";
import {
  addInfluencer,
  earlyBirdTaken,
  influencerStats,
  referralLabel,
  referralLink,
  resetDemo,
  saveSettings,
  suggestCoupon,
  updateBookingStatus,
  useAppState,
} from "@/lib/store";
import type { AppState, Booking, BookingStatus, InfluencerInput, Settings as CommercialSettings } from "@/lib/types";

const SESSION = "exploza-admin";
const VIEWS = ["overview", "bookings", "influencers", "payments", "reports", "settings"] as const;
type View = (typeof VIEWS)[number];

const NAV: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: Ticket },
  { id: "influencers", label: "Influencers", icon: Users },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

function isView(value: string | null): value is View {
  return VIEWS.includes(value as View);
}

export function AdminDesk() {
  const router = useRouter();
  const params = useSearchParams();
  const { state, ready } = useAppState();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState(ADMIN_PASSWORD);
  const [loginError, setLoginError] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const view: View = isView(params.get("view")) ? (params.get("view") as View) : "overview";

  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(SESSION) === "yes");
  }, []);

  function openView(next: View) {
    router.replace(next === "overview" ? "/admin" : `/admin?view=${next}`, { scroll: false });
  }

  if (!ready || authed === null || !state) {
    return <p className="bg-navy-950 px-5 py-16 text-white/70">Opening the Exploza desk…</p>;
  }

  if (!authed) {
    return (
      <main id="main" className="grid min-h-dvh lg:grid-cols-2">
        <section className="bg-navy-950 px-6 py-10 text-white sm:px-12">
          <Link href="/" aria-label="Back to the journey"><Logo /></Link>
          <p className="mt-16 text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">Admin desk</p>
          <h1 className="mt-4 max-w-md font-display text-6xl leading-[1.05]">The book for Canton Fair 2027.</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/75">
            Sample bookings are already here. A seat taken on this browser appears beside them. Every payment line is a demo.
          </p>
        </section>
        <section className="flex items-center bg-ivory px-6 py-10 sm:px-12">
          <form
            className="w-full max-w-md"
            onSubmit={(event) => {
              event.preventDefault();
              if (username.trim().toLowerCase() === "admin" && password === ADMIN_PASSWORD) {
                window.sessionStorage.setItem(SESSION, "yes");
                setAuthed(true);
                setLoginError("");
                return;
              }
              setLoginError("The desk name or password does not match.");
            }}
          >
            <h2 className="font-display text-4xl text-navy-950">Sign in</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">Demo access is filled in. Name <span className="font-semibold">admin</span>, password <span className="font-semibold">{ADMIN_PASSWORD}</span>.</p>
            <label htmlFor="admin-user" className="mt-6 block text-sm font-semibold text-navy-950">Desk name</label>
            <input id="admin-user" className={fieldClass} autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} />
            <label htmlFor="admin-pass" className="mt-4 block text-sm font-semibold text-navy-950">Password</label>
            <input id="admin-pass" type="password" className={fieldClass} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
            {loginError ? <p role="alert" className="mt-3 text-sm text-crimson">{loginError}</p> : null}
            <button type="submit" className={`${goldButtonClass} mt-6`}>Enter the desk</button>
          </form>
        </section>
      </main>
    );
  }

  const selected = state.bookings.find((booking) => booking.id === selectedId) ?? null;

  return (
    <div className="min-h-dvh bg-ivory lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="bg-navy-950 text-white lg:min-h-dvh">
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/" aria-label="Back to the journey"><Logo /></Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1 lg:px-3" aria-label="Desk">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => openView(item.id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 px-3 text-sm font-medium lg:flex lg:w-full ${active ? "bg-white/10 text-gold-200" : "text-white/75 hover:bg-white/5"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
      <div>
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-800 uppercase">Presentation prototype · demo payments</p>
            <h1 className="font-display text-4xl text-navy-950">{NAV.find((item) => item.id === view)?.label}</h1>
          </div>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-800"
            onClick={() => {
              window.sessionStorage.removeItem(SESSION);
              setAuthed(false);
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
          </button>
        </header>
        <main id="main" className="px-5 py-6 sm:px-8">
          {view === "overview" ? <Overview state={state} onOpen={(id) => { setSelectedId(id); openView("bookings"); }} /> : null}
          {view === "bookings" ? <Bookings state={state} selectedId={selectedId} onSelect={setSelectedId} /> : null}
          {view === "influencers" ? <Influencers state={state} /> : null}
          {view === "payments" ? <Payments state={state} /> : null}
          {view === "reports" ? <Reports state={state} /> : null}
          {view === "settings" ? <SettingsPanel state={state} /> : null}
        </main>
      </div>
      {selected && view === "bookings" ? (
        <BookingDialog booking={selected} state={state} onClose={() => setSelectedId(null)} />
      ) : null}
    </div>
  );
}

function summarize(state: AppState) {
  const enquiries = state.bookings.filter((booking) => booking.status === "enquiry");
  const paid = state.bookings.filter((booking) => booking.advancePaid && booking.status !== "cancelled");
  const collected = paid.reduce((sum, booking) => sum + booking.advanceAmount, 0);
  const pending = state.bookings
    .filter((booking) => (booking.status === "advance-paid" || booking.status === "confirmed") && booking.advancePaid)
    .reduce((sum, booking) => sum + booking.balance, 0);
  return { enquiries: enquiries.length, collected, pending, paid: paid.length };
}

function Overview({ state, onOpen }: { state: AppState; onOpen: (id: string) => void }) {
  const stats = summarize(state);
  const left = Math.max(0, state.settings.earlyBirdLimit - earlyBirdTaken(state));
  const recent = [...state.bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total bookings" value={String(state.bookings.length)} hint="Every seat request in this browser." />
        <StatCard label="Total enquiries" value={String(stats.enquiries)} hint="Submitted, advance not yet recorded." />
        <StatCard label="Revenue collected" value={inr(stats.collected)} hint="Demo advances, excluding cancellations." />
        <StatCard label="Pending payments" value={inr(stats.pending)} hint="Balances on advances and confirmed seats." />
        <StatCard label="Total influencers" value={String(state.influencers.length)} hint={`${left} early ${left === 1 ? "place" : "places"} still open.`} />
      </div>
      <section className="mt-8">
        <h2 className="font-display text-3xl text-navy-950">Latest seats</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line bg-white">
          {recent.map((booking) => (
            <li key={booking.id}>
              <button type="button" onClick={() => onOpen(booking.id)} className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-4 text-left hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-500">
                <span>
                  <span className="block font-semibold text-navy-950">{booking.fullName}</span>
                  <span className="text-sm text-ink/60">{booking.id} · {referralLabel(state, booking)}</span>
                </span>
                <StatusPill status={booking.status} />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Bookings({ state, selectedId, onSelect }: { state: AppState; selectedId: string | null; onSelect: (id: string | null) => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [tier, setTier] = useState("all");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState<{ key: "createdAt" | "fullName" | "status"; dir: "asc" | "desc" }>({ key: "createdAt", dir: "desc" });

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = state.bookings.filter((booking) => {
      const haystack = [booking.id, booking.fullName, booking.phone, booking.city, booking.email].join(" ").toLowerCase();
      if (needle && !haystack.includes(needle)) return false;
      if (status !== "all" && booking.status !== status) return false;
      if (tier !== "all" && booking.packageTier !== tier) return false;
      if (source === "direct" && (booking.influencerId || booking.couponCode)) return false;
      if (source === "unmatched" && (booking.influencerId || !booking.couponCode)) return false;
      if (source.startsWith("inf:") && booking.influencerId !== source.slice(4)) return false;
      return true;
    });
    filtered.sort((a, b) => {
      const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? result : -result;
    });
    return filtered;
  }, [query, source, state.bookings, status, tier, sort]);

  function toggle(key: typeof sort.key) {
    setSort((current) => current.key === key ? { key, dir: current.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" });
  }

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
          <label htmlFor="booking-search" className="sr-only">Search bookings</label>
          <input id="booking-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone, city, or ID" className={`${fieldClass} mt-0 pl-9`} />
        </div>
        <Select label="Status" value={status} onChange={setStatus} options={[["all", "All statuses"], ["enquiry", "Enquiry"], ["advance-paid", "Advance paid"], ["confirmed", "Confirmed"], ["completed", "Completed"], ["cancelled", "Cancelled"]]} />
        <Select label="Package" value={tier} onChange={setTier} options={[["all", "All packages"], ["early-bird", "Early bird"], ["regular", "Regular"]]} />
        <Select
          label="Referral source"
          value={source}
          onChange={setSource}
          options={[
            ["all", "All sources"],
            ["direct", "Direct"],
            ["unmatched", "Unmatched code"],
            ...state.influencers.map((item) => [`inf:${item.id}`, item.name] as [string, string]),
          ]}
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/65">{rows.length} shown · {state.bookings.length} in the book</p>
        <button type="button" className={navyButtonClass} onClick={() => exportBookings(state, rows)}>
          <Download className="h-4 w-4" aria-hidden="true" /> Download these rows
        </button>
      </div>
      {rows.length === 0 ? (
        <p className="mt-6 border border-dashed border-line bg-white px-5 py-10 text-sm text-ink/70">No bookings match. Clear the search or set every filter back to all.</p>
      ) : (
        <>
          <ul className="mt-4 space-y-3 md:hidden">
            {rows.map((booking) => (
              <li key={booking.id}>
                <button type="button" onClick={() => onSelect(booking.id)} className="w-full border border-line bg-white px-4 py-4 text-left">
                  <span className="flex items-start justify-between gap-3">
                    <span>
                      <span className="block font-semibold text-navy-950">{booking.fullName}</span>
                      <span className="text-sm text-ink/60">{booking.id} · {formatPhone(booking.phone)}</span>
                    </span>
                    <StatusPill status={booking.status} />
                  </span>
                  <span className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <span>{packageLabel(booking.packageTier)}</span>
                    <span>{referralLabel(state, booking)}</span>
                    <span className="tabular-nums">{booking.advancePaid ? inr(booking.advanceAmount) : "No advance"}</span>
                    <span className="tabular-nums">Balance {inr(booking.balance)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 hidden overflow-x-auto border border-line bg-white md:block">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-ivory text-xs tracking-[0.12em] text-gold-800 uppercase">
                <tr>
                  <th scope="col" className="px-3 py-3 font-semibold">Booking ID</th>
                  <Sortable label="Customer" active={sort.key === "fullName"} dir={sort.dir} onClick={() => toggle("fullName")} />
                  <th scope="col" className="px-3 py-3 font-semibold">Phone</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Package</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Referral source</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Advance payment</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Balance</th>
                  <Sortable label="Booking status" active={sort.key === "status"} dir={sort.dir} onClick={() => toggle("status")} />
                </tr>
              </thead>
              <tbody>
                {rows.map((booking) => (
                  <tr key={booking.id} className={`border-t border-line ${selectedId === booking.id ? "bg-gold-100/60" : ""}`}>
                    <td className="px-3 py-3 font-semibold text-navy-950">
                      <button type="button" className="underline-offset-2 hover:underline" onClick={() => onSelect(booking.id)}>{booking.id}</button>
                    </td>
                    <td className="px-3 py-3">{booking.fullName}</td>
                    <td className="px-3 py-3 tabular-nums">{formatPhone(booking.phone)}</td>
                    <td className="px-3 py-3">{packageLabel(booking.packageTier)}</td>
                    <td className="px-3 py-3">{referralLabel(state, booking)}</td>
                    <td className="px-3 py-3 tabular-nums">{booking.advancePaid ? inr(booking.advanceAmount) : "—"}</td>
                    <td className="px-3 py-3 tabular-nums">{inr(booking.balance)}</td>
                    <td className="px-3 py-3"><StatusPill status={booking.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function Sortable({ label, active, dir, onClick }: { label: string; active: boolean; dir: "asc" | "desc"; onClick: () => void }) {
  return (
    <th scope="col" aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"} className="px-3 py-3 font-semibold">
      <button type="button" onClick={onClick} className="inline-flex min-h-11 items-center gap-1">
        {label}
        <span aria-hidden="true">{active ? (dir === "asc" ? "↑" : "↓") : ""}</span>
      </button>
    </th>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: [string, string][] }) {
  const id = `filter-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select id={id} aria-label={label} className={`${fieldClass} mt-0`} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>{optionLabel}</option>
        ))}
      </select>
    </div>
  );
}

function BookingDialog({ booking, state, onClose }: { booking: Booking; state: AppState; onClose: () => void }) {
  const [status, setStatus] = useState<BookingStatus>(booking.status);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setStatus(booking.status);
    setSaved(false);
    // Reset only when a different booking is opened. Saving status must keep the confirmation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booking.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const rows: [string, string][] = [
    ["Email", booking.email],
    ["Phone", formatPhone(booking.phone)],
    ["City", booking.city],
    ["Travellers", String(booking.travellers)],
    ["Package", `${packageLabel(booking.packageTier)} · ${inr(booking.pricePerPerson)} per person`],
    ["Subtotal", inr(booking.subtotal)],
    ["GST", inr(booking.gstAmount)],
    ["Total", inr(booking.total)],
    ["Advance", booking.advancePaid ? `${inr(booking.advanceAmount)} · demo` : "Not recorded"],
    ["Balance", inr(booking.balance)],
    ["Referral", referralLabel(state, booking)],
    ["Coupon", booking.couponCode ?? "—"],
    ["Payment reference", booking.paymentRef ?? "—"],
    ["Created", formatDate(booking.createdAt)],
  ];

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-navy-950/50" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="booking-title" className="h-full w-full max-w-md overflow-y-auto bg-paper px-5 py-6 shadow-2xl sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold-800 uppercase">{booking.id}</p>
            <h2 id="booking-title" className="mt-1 font-display text-4xl text-navy-950">{booking.fullName}</h2>
          </div>
          <button type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center border border-line bg-white" aria-label="Close booking details">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2.5 text-sm">
              <dt className="text-ink/60">{label}</dt>
              <dd className="text-right font-medium text-navy-950">{value}</dd>
            </div>
          ))}
        </dl>
        <form
          className="mt-6"
          onSubmit={(event) => {
            event.preventDefault();
            updateBookingStatus(booking.id, status);
            setSaved(true);
          }}
        >
          <label htmlFor="booking-status" className="text-sm font-semibold text-navy-950">Booking status</label>
          <select id="booking-status" className={fieldClass} value={status} onChange={(event) => { setStatus(event.target.value as BookingStatus); setSaved(false); }}>
            {(["enquiry", "advance-paid", "confirmed", "completed", "cancelled"] as BookingStatus[]).map((item) => (
              <option key={item} value={item}>{statusLabel(item)}</option>
            ))}
          </select>
          <p className="mt-2 text-sm leading-6 text-ink/65">
            Moving a seat to advance paid, confirmed, or completed records a demo advance if one is not already there. Cancelling an early-bird booking frees that early place.
          </p>
          <button type="submit" className={`${goldButtonClass} mt-4`}>Save status</button>
          {saved ? <p role="status" className="mt-3 text-sm font-semibold text-navy-800">Status saved in this browser.</p> : null}
        </form>
      </div>
    </div>
  );
}

function Influencers({ state }: { state: AppState }) {
  const [form, setForm] = useState<InfluencerInput>({ name: "", email: "", city: "", focus: "", couponCode: "" });
  const [error, setError] = useState("");
  const [created, setCreated] = useState("");
  const ranked = state.influencers.map((influencer) => ({ influencer, stats: influencerStats(state, influencer) }));
  const maxBookings = Math.max(...ranked.map((item) => item.stats.bookings), 1);
  const known = new Set(state.influencers.map((item) => item.couponCode));
  const stray = state.clicks.filter((click) => !known.has(click.code) && click.count > 0);

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-ivory text-xs tracking-[0.12em] text-gold-800 uppercase">
              <tr>
                {["Partner", "Code", "Clicks", "Leads", "Bookings", "Advance", "Conversion"].map((heading) => (
                  <th key={heading} scope="col" className="px-3 py-3 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ranked.map(({ influencer, stats }) => (
                <tr key={influencer.id} className="border-t border-line">
                  <td className="px-3 py-3">
                    <span className="block font-semibold text-navy-950">{influencer.name}</span>
                    <span className="text-ink/60">{influencer.city}</span>
                  </td>
                  <td className="px-3 py-3 font-semibold">{influencer.couponCode}</td>
                  <td className="px-3 py-3 tabular-nums">{stats.clicks}</td>
                  <td className="px-3 py-3 tabular-nums">{stats.leads}</td>
                  <td className="px-3 py-3 tabular-nums">{stats.bookings}</td>
                  <td className="px-3 py-3 tabular-nums">{inr(stats.advance)}</td>
                  <td className="px-3 py-3 tabular-nums">{formatPercent(stats.conversion)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <section className="mt-8" aria-labelledby="compare-title">
          <h2 id="compare-title" className="font-display text-3xl text-navy-950">Compare performance</h2>
          <p className="mt-2 text-sm text-ink/65">Bar length is successful bookings. The figure beside the name is demo advance collected.</p>
          <ul className="mt-4 space-y-4">
            {ranked.map(({ influencer, stats }) => (
              <li key={influencer.id}>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-navy-950">{influencer.name}</span>
                  <span className="tabular-nums text-ink/70">{stats.bookings} bookings · {inr(stats.advance)}</span>
                </div>
                <div className="mt-1 h-2 bg-white">
                  <div className="h-2 bg-navy-800" style={{ width: `${(stats.bookings / maxBookings) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
        {stray.length > 0 ? (
          <p className="mt-6 text-sm text-ink/70">
            Clicks on codes with no partner yet: {stray.map((click) => `${click.code} (${click.count})`).join(", ")}.
          </p>
        ) : null}
      </div>
      <form
        className="h-fit border border-line bg-white px-5 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (form.name.trim().length < 2) return setError("Enter the partner’s name.");
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter a valid email.");
          if (form.city.trim().length < 2) return setError("Enter a city.");
          const code = form.couponCode.trim().toUpperCase();
          if (!/^[A-Z0-9]{4,16}$/.test(code)) return setError("Use 4 to 16 letters or numbers for the code.");
          const result = addInfluencer({ ...form, couponCode: code });
          if (!result.ok) return setError(result.reason);
          setCreated(result.influencer.couponCode);
          setError("");
          setForm({ name: "", email: "", city: "", focus: "", couponCode: "" });
        }}
      >
        <h2 className="font-display text-3xl text-navy-950">Add a partner</h2>
        <p className="mt-2 text-sm leading-6 text-ink/65">The login password will be {PARTNER_PASSWORD}. The referral link uses the code you set.</p>
        <label className="mt-4 block text-sm font-semibold" htmlFor="inf-name">Name</label>
        <input id="inf-name" className={fieldClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} onBlur={() => { if (!form.couponCode) setForm((current) => ({ ...current, couponCode: suggestCoupon(current.name, state.influencers.map((item) => item.couponCode)) })); }} />
        <label className="mt-3 block text-sm font-semibold" htmlFor="inf-email">Email</label>
        <input id="inf-email" type="email" className={fieldClass} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <label className="mt-3 block text-sm font-semibold" htmlFor="inf-city">City</label>
        <input id="inf-city" className={fieldClass} value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
        <label className="mt-3 block text-sm font-semibold" htmlFor="inf-focus">Focus</label>
        <input id="inf-focus" className={fieldClass} value={form.focus} onChange={(event) => setForm({ ...form, focus: event.target.value })} />
        <label className="mt-3 block text-sm font-semibold" htmlFor="inf-code">Coupon code</label>
        <input id="inf-code" className={fieldClass} value={form.couponCode} onChange={(event) => setForm({ ...form, couponCode: event.target.value.toUpperCase() })} />
        {error ? <p role="alert" className="mt-3 text-sm text-crimson">{error}</p> : null}
        <button type="submit" className={`${goldButtonClass} mt-5`}>Create partner</button>
        {created ? (
          <div className="mt-5">
            <p role="status" className="text-sm font-semibold text-navy-800">Partner {created} can sign in on the influencer desk.</p>
            <div className="mt-3"><CopyLink code={created} /></div>
          </div>
        ) : null}
      </form>
    </div>
  );
}

function Payments({ state }: { state: AppState }) {
  const paid = state.bookings.filter((booking) => booking.advancePaid && booking.status !== "cancelled");
  const waiting = state.bookings.filter((booking) => booking.status === "enquiry");
  const collected = paid.reduce((sum, booking) => sum + booking.advanceAmount, 0);
  const pending = state.bookings
    .filter((booking) => (booking.status === "advance-paid" || booking.status === "confirmed") && booking.advancePaid)
    .reduce((sum, booking) => sum + booking.balance, 0);
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Demo advances" value={inr(collected)} hint={`${paid.length} payments recorded.`} />
        <StatCard label="Still to collect" value={inr(pending)} hint="Balances on active paid seats." />
        <StatCard label="Open enquiries" value={String(waiting.length)} hint="No demo advance yet." />
      </div>
      <h2 className="mt-8 font-display text-3xl text-navy-950">Recorded demo payments</h2>
      <div className="mt-4 overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-ivory text-xs tracking-[0.12em] text-gold-800 uppercase">
            <tr>
              {["Reference", "Booking", "Customer", "Amount", "Date", "Mode"].map((heading) => (
                <th key={heading} scope="col" className="px-3 py-3 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paid.map((booking) => (
              <tr key={booking.id} className="border-t border-line">
                <td className="px-3 py-3 font-semibold">{booking.paymentRef}</td>
                <td className="px-3 py-3">{booking.id}</td>
                <td className="px-3 py-3">{booking.fullName}</td>
                <td className="px-3 py-3 tabular-nums">{inr(booking.advanceAmount)}</td>
                <td className="px-3 py-3">{booking.paidAt ? formatDate(booking.paidAt) : "—"}</td>
                <td className="px-3 py-3">Demo payment</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Reports({ state }: { state: AppState }) {
  const byStatus = (["enquiry", "advance-paid", "confirmed", "completed", "cancelled"] as BookingStatus[]).map((status) => ({
    label: statusLabel(status),
    value: state.bookings.filter((booking) => booking.status === status).length,
  }));
  const cities = Object.entries(
    state.bookings.reduce<Record<string, number>>((map, booking) => {
      map[booking.city] = (map[booking.city] ?? 0) + 1;
      return map;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const clicks = state.clicks.reduce((sum, click) => sum + click.count, 0);
  const referred = state.bookings.filter((booking) => booking.influencerId && booking.status !== "cancelled");
  const referredPaid = referred.filter((booking) => booking.advancePaid);
  const directPaid = state.bookings.filter((booking) => !booking.influencerId && booking.advancePaid && booking.status !== "cancelled");
  const maxStatus = Math.max(...byStatus.map((item) => item.value), 1);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="border border-line bg-white px-5 py-5">
        <h2 className="font-display text-3xl text-navy-950">Booking analytics</h2>
        <ul className="mt-4 space-y-3">
          {byStatus.map((item) => (
            <li key={item.label}>
              <div className="flex justify-between text-sm"><span>{item.label}</span><span className="tabular-nums font-semibold">{item.value}</span></div>
              <div className="mt-1 h-2 bg-ivory"><div className="h-2 bg-gold-500" style={{ width: `${(item.value / maxStatus) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 text-sm font-semibold tracking-[0.14em] text-gold-800 uppercase">By city</h3>
        <ul className="mt-2 space-y-1 text-sm">
          {cities.map(([city, count]) => (
            <li key={city} className="flex justify-between border-b border-line py-1.5"><span>{city}</span><span className="tabular-nums">{count}</span></li>
          ))}
        </ul>
      </section>
      <section className="border border-line bg-white px-5 py-5">
        <h2 className="font-display text-3xl text-navy-950">Payment analytics</h2>
        <p className="mt-3 text-sm leading-6 text-ink/70">Collected means demo advances. Pending is the balance still showing on advance-paid and confirmed seats.</p>
        <dl className="mt-4 grid grid-cols-2 gap-4">
          <div><dt className="text-xs tracking-[0.14em] text-gold-800 uppercase">Collected</dt><dd className="mt-1 font-display text-3xl tabular-nums">{inr(summarize(state).collected)}</dd></div>
          <div><dt className="text-xs tracking-[0.14em] text-gold-800 uppercase">Pending</dt><dd className="mt-1 font-display text-3xl tabular-nums">{inr(summarize(state).pending)}</dd></div>
        </dl>
        <h3 className="mt-6 text-sm font-semibold tracking-[0.14em] text-gold-800 uppercase">Referral conversions</h3>
        <ul className="mt-2 space-y-1 text-sm">
          <li className="flex justify-between border-b border-line py-1.5"><span>Clicks</span><span className="tabular-nums">{clicks}</span></li>
          <li className="flex justify-between border-b border-line py-1.5"><span>Referred leads</span><span className="tabular-nums">{referred.length}</span></li>
          <li className="flex justify-between border-b border-line py-1.5"><span>Referred advances</span><span className="tabular-nums">{referredPaid.length}</span></li>
          <li className="flex justify-between border-b border-line py-1.5"><span>Direct advances</span><span className="tabular-nums">{directPaid.length}</span></li>
          <li className="flex justify-between py-1.5"><span>Click to referred advance</span><span className="tabular-nums">{formatPercent(clicks ? referredPaid.length / clicks : null)}</span></li>
        </ul>
      </section>
      <section className="border border-line bg-white px-5 py-5 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl text-navy-950">Influencer performance</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={navyButtonClass} onClick={() => exportBookings(state, state.bookings)}>
              <Download className="h-4 w-4" aria-hidden="true" /> Booking report
            </button>
            <button type="button" className={goldButtonClass} onClick={() => exportInfluencers(state)}>
              <Download className="h-4 w-4" aria-hidden="true" /> Influencer report
            </button>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="text-xs tracking-[0.12em] text-gold-800 uppercase">
              <tr>
                {["Partner", "Clicks", "Leads", "Bookings", "Advance", "Conversion"].map((heading) => (
                  <th key={heading} scope="col" className="px-2 py-2 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {state.influencers.map((influencer) => {
                const stats = influencerStats(state, influencer);
                return (
                  <tr key={influencer.id} className="border-t border-line">
                    <td className="px-2 py-2 font-semibold">{influencer.name}</td>
                    <td className="px-2 py-2 tabular-nums">{stats.clicks}</td>
                    <td className="px-2 py-2 tabular-nums">{stats.leads}</td>
                    <td className="px-2 py-2 tabular-nums">{stats.bookings}</td>
                    <td className="px-2 py-2 tabular-nums">{inr(stats.advance)}</td>
                    <td className="px-2 py-2 tabular-nums">{formatPercent(stats.conversion)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SettingsPanel({ state }: { state: AppState }) {
  const [early, setEarly] = useState(String(state.settings.earlyBirdPrice));
  const [regular, setRegular] = useState(String(state.settings.regularPrice));
  const [gst, setGst] = useState(String(Math.round(state.settings.gstRate * 100)));
  const [advance, setAdvance] = useState(String(Math.round(state.settings.advanceRate * 100)));
  const [limit, setLimit] = useState(String(state.settings.earlyBirdLimit));
  const [phone, setPhone] = useState(state.settings.phone);
  const [email, setEmail] = useState(state.settings.email);
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    setEarly(String(state.settings.earlyBirdPrice));
    setRegular(String(state.settings.regularPrice));
    setGst(String(Math.round(state.settings.gstRate * 100)));
    setAdvance(String(Math.round(state.settings.advanceRate * 100)));
    setLimit(String(state.settings.earlyBirdLimit));
    setPhone(state.settings.phone);
    setEmail(state.settings.email);
  }, [state.settings]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form
        className="border border-line bg-white px-5 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          const next: CommercialSettings = {
            earlyBirdPrice: Number(early),
            regularPrice: Number(regular),
            gstRate: Number(gst) / 100,
            advanceRate: Number(advance) / 100,
            earlyBirdLimit: Number(limit),
            phone: phone.trim(),
            email: email.trim(),
          };
          if (!(next.earlyBirdPrice > 0) || !(next.regularPrice > 0)) return setMessage("Prices need to be greater than zero.");
          if (!(next.gstRate >= 0 && next.gstRate <= 0.28)) return setMessage("GST should be between 0 and 28%.");
          if (!(next.advanceRate >= 0.1 && next.advanceRate <= 0.9)) return setMessage("The advance should be between 10% and 90%.");
          if (!Number.isInteger(next.earlyBirdLimit) || next.earlyBirdLimit < 1) return setMessage("The early-bird limit should be a whole number.");
          if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) return setMessage("The desk email does not look valid.");
          saveSettings(next);
          setMessage("Saved. New bookings use these figures. Seats already quoted keep their original price.");
        }}
      >
        <h2 className="font-display text-3xl text-navy-950">Commercial rules</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField id="set-early" label="Early bird price (₹)" value={early} onChange={setEarly} />
          <NumberField id="set-regular" label="Regular price (₹)" value={regular} onChange={setRegular} />
          <NumberField id="set-gst" label="GST %" value={gst} onChange={setGst} />
          <NumberField id="set-advance" label="Advance %" value={advance} onChange={setAdvance} />
          <NumberField id="set-limit" label="Early bird bookings" value={limit} onChange={setLimit} />
          <div>
            <label htmlFor="set-phone" className="text-sm font-semibold">Desk phone</label>
            <input id="set-phone" className={fieldClass} value={phone} onChange={(event) => setPhone(event.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="set-email" className="text-sm font-semibold">Desk email</label>
            <input id="set-email" type="email" className={fieldClass} value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink/65">The Manjeri address on the public site stays as printed on the announcement. Phone and email, once saved, appear beside it.</p>
        <button type="submit" className={`${goldButtonClass} mt-5`}>Save rules</button>
        {message ? <p role="status" className="mt-3 text-sm text-navy-800">{message}</p> : null}
      </form>
      <section className="border border-crimson/30 bg-white px-5 py-6">
        <h2 className="font-display text-3xl text-navy-950">Reset the demonstration</h2>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          Restores the original sample book. Bookings, partners, and click counts saved in this browser are removed. The referral code stored for this visitor is cleared too.
        </p>
        {confirming ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 items-center bg-crimson px-5 text-sm font-semibold text-white"
              onClick={() => {
                resetDemo();
                setConfirming(false);
                setMessage("Sample book restored.");
              }}
            >
              Yes, restore sample data
            </button>
            <button type="button" className={navyButtonClass} onClick={() => setConfirming(false)}>Keep current data</button>
          </div>
        ) : (
          <button type="button" className="mt-5 inline-flex min-h-11 items-center border border-crimson px-5 text-sm font-semibold text-crimson" onClick={() => setConfirming(true)}>
            Reset demo data
          </button>
        )}
      </section>
    </div>
  );
}

function NumberField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <input id={id} inputMode="decimal" className={fieldClass} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function exportBookings(state: AppState, rows: Booking[]) {
  downloadCsv("exploza-canton-fair-bookings.csv", [
    ["Booking ID", "Customer", "Email", "Phone", "City", "Travellers", "Package", "Price per person", "Subtotal", "GST", "Total", "Advance", "Balance", "Advance paid", "Status", "Referral code", "Referral source", "Created", "Paid at", "Payment reference"],
    ...rows.map((booking) => [
      booking.id,
      booking.fullName,
      booking.email,
      formatPhone(booking.phone),
      booking.city,
      booking.travellers,
      packageLabel(booking.packageTier),
      booking.pricePerPerson,
      booking.subtotal,
      booking.gstAmount,
      booking.total,
      booking.advanceAmount,
      booking.balance,
      booking.advancePaid ? "Yes" : "No",
      statusLabel(booking.status),
      booking.couponCode ?? "",
      referralLabel(state, booking),
      formatDate(booking.createdAt),
      booking.paidAt ? formatDate(booking.paidAt) : "",
      booking.paymentRef ?? "",
    ]),
  ]);
}

function exportInfluencers(state: AppState) {
  downloadCsv("exploza-canton-fair-influencers.csv", [
    ["Name", "Email", "City", "Code", "Referral link", "Clicks", "Leads", "Successful bookings", "Advance collected", "Conversion"],
    ...state.influencers.map((influencer) => {
      const stats = influencerStats(state, influencer);
      return [influencer.name, influencer.email, influencer.city, influencer.couponCode, referralLink(influencer.couponCode), stats.clicks, stats.leads, stats.bookings, stats.advance, formatPercent(stats.conversion)];
    }),
  ]);
}
