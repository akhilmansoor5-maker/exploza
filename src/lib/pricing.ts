export const JOURNEY_NAME = "Canton Fair 2027 — The Business Discovery Journey";

export const OFFICE = [
  "24/376, Pandikkad Road, Manjeri,",
  "Manjeri Bazar, Manjeri Police Station,",
  "Emad, Malappuram – 676121,",
  "Kerala, India.",
];

export interface Quote {
  pricePerPerson: number;
  travellers: number;
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  advanceRate: number;
  advanceAmount: number;
  balance: number;
}

export function quote(
  pricePerPerson: number,
  travellers: number,
  gstRate: number,
  advanceRate: number,
): Quote {
  const subtotal = pricePerPerson * travellers;
  const gstAmount = Math.round(subtotal * gstRate);
  const total = subtotal + gstAmount;
  const advanceAmount = Math.round(total * advanceRate);
  const balance = total - advanceAmount;
  return {
    pricePerPerson,
    travellers,
    subtotal,
    gstRate,
    gstAmount,
    total,
    advanceRate,
    advanceAmount,
    balance,
  };
}

export function paymentSplit(advanceRate: number) {
  const advance = Math.round(advanceRate * 100);
  if (advance === 30) return [30, 40, 30];
  const rest = Math.max(0, 100 - advance);
  const second = Math.round(rest / 2);
  return [advance, second, rest - second];
}
