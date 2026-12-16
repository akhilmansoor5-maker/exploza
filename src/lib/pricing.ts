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
  advanceAmount: number;
  balance: number;
}

export function quote(
  pricePerPerson: number,
  travellers: number,
  gstRate: number,
  advanceAmount: number,
): Quote {
  const subtotal = pricePerPerson * travellers;
  const gstAmount = Math.round(subtotal * gstRate);
  const total = subtotal + gstAmount;
  const advance = Math.min(advanceAmount, total);
  const balance = total - advance;
  return {
    pricePerPerson,
    travellers,
    subtotal,
    gstRate,
    gstAmount,
    total,
    advanceAmount: advance,
    balance,
  };
}
