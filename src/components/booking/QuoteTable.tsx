import type { Booking } from "@/lib/types";
import { inr, packageLabel } from "@/lib/format";

export function QuoteTable({ booking }: { booking: Booking }) {
  const gst = Math.round(booking.gstRate * 100);
  const rows = [
    ["Journey", "Canton Fair 2027 · 6 days, 5 nights"],
    ["Package", packageLabel(booking.packageTier)],
    ["Travellers", String(booking.travellers)],
    [`${inr(booking.pricePerPerson)} × ${booking.travellers}`, inr(booking.subtotal)],
    [`GST @ ${gst}%`, inr(booking.gstAmount)],
    ["Total", inr(booking.total)],
    ["Advance", inr(booking.advanceAmount)],
    ["Balance after advance", inr(booking.balance)],
  ];
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
          <dt className="text-ink/70">{label}</dt>
          <dd className="text-right font-semibold text-navy-950 tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
