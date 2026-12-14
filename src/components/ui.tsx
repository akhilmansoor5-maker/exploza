import type { BookingStatus } from "@/lib/types";
import { statusLabel } from "@/lib/format";

export const goldButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-gold-400 px-5 text-[0.95rem] font-semibold text-navy-950 transition duration-200 hover:bg-gold-300 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 disabled:cursor-not-allowed disabled:opacity-50";

export const navyButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 bg-navy-900 px-5 text-[0.95rem] font-semibold text-white transition duration-200 hover:bg-navy-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 disabled:cursor-not-allowed disabled:opacity-50";

export const ghostButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 border border-navy-800/20 bg-white/70 px-5 text-[0.95rem] font-semibold text-navy-900 backdrop-blur transition duration-200 hover:border-gold-500 hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";

export const fieldClass =
  "mt-2 min-h-11 w-full border border-line bg-white px-3 text-base text-ink outline-none transition focus:border-navy-700 focus:ring-2 focus:ring-gold-400/70";

export function StatusPill({ status }: { status: BookingStatus }) {
  const tone: Record<BookingStatus, string> = {
    enquiry: "bg-gold-100 text-gold-800",
    "advance-paid": "bg-mist text-navy-900",
    confirmed: "bg-navy-900 text-white",
    completed: "bg-[#e7efe8] text-[#14532d]",
    cancelled: "bg-[#f8e8eb] text-crimson",
  };
  return (
    <span className={`inline-flex min-h-7 items-center px-2.5 text-xs font-semibold tracking-wide ${tone[status]}`}>
      {statusLabel(status)}
    </span>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <article className="border border-line border-t-2 border-t-gold-400 bg-white px-5 py-5 shadow-[0_10px_30px_rgba(26,43,69,0.04)]">
      <h3 className="text-[0.72rem] font-semibold tracking-[0.16em] text-gold-800 uppercase">{label}</h3>
      <p className="mt-3 font-display text-[2.6rem] leading-none text-navy-950 tabular-nums">{value}</p>
      {hint ? <p className="mt-3 text-sm leading-6 text-ink/70">{hint}</p> : null}
    </article>
  );
}
