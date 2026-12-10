import { quote } from "@/lib/pricing";
import type { AppState, Booking, Settings } from "@/lib/types";

export const STORAGE_KEY = "exploza-canton-2027-v1";
export const STORE_EVENT = "exploza-store";
export const ADMIN_PASSWORD = "canton2027";
export const PARTNER_PASSWORD = "demo2027";

export const DEFAULT_SETTINGS: Settings = {
  earlyBirdPrice: 130000,
  regularPrice: 150000,
  gstRate: 0.05,
  advanceRate: 0.3,
  earlyBirdLimit: 6,
  phone: "",
  email: "",
};

function at(daysAgo: number, hour = 10) {
  const date = new Date("2026-12-10T10:00:00+05:30");
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, 15, 0, 0);
  return date.toISOString();
}

function booking(
  partial: Pick<
    Booking,
    | "id"
    | "fullName"
    | "email"
    | "phone"
    | "city"
    | "travellers"
    | "packageTier"
    | "status"
    | "createdAt"
  > &
    Partial<Pick<Booking, "couponCode" | "influencerId" | "advancePaid" | "paidAt">>,
): Booking {
  const price =
    partial.packageTier === "early-bird"
      ? DEFAULT_SETTINGS.earlyBirdPrice
      : DEFAULT_SETTINGS.regularPrice;
  const priced = quote(
    price,
    partial.travellers,
    DEFAULT_SETTINGS.gstRate,
    DEFAULT_SETTINGS.advanceRate,
  );
  const paid =
    partial.advancePaid ??
    (partial.status === "advance-paid" ||
      partial.status === "confirmed" ||
      partial.status === "completed");
  return {
    couponCode: partial.couponCode ?? null,
    influencerId: partial.influencerId ?? null,
    pricePerPerson: price,
    subtotal: priced.subtotal,
    gstRate: priced.gstRate,
    gstAmount: priced.gstAmount,
    total: priced.total,
    advanceAmount: priced.advanceAmount,
    balance: priced.balance,
    advancePaid: paid,
    paymentRef: paid ? `DEMO-${partial.id}` : null,
    paidAt: paid ? (partial.paidAt ?? partial.createdAt) : null,
    ...partial,
  };
}

export function createSeed(): AppState {
  return {
    version: 1,
    settings: { ...DEFAULT_SETTINGS },
    activeReferral: null,
    clicks: [
      { code: "AKHIL10", count: 186, lastAt: at(1, 18) },
      { code: "PRIYA15", count: 142, lastAt: at(1, 16) },
      { code: "ROHAN20", count: 97, lastAt: at(2, 12) },
    ],
    influencers: [
      {
        id: "inf-akhil",
        name: "Akhil Rahman",
        email: "akhil@partners.exploza.demo",
        password: PARTNER_PASSWORD,
        couponCode: "AKHIL10",
        city: "Manjeri",
        focus: "Malabar trading circles",
        joinedAt: at(80),
      },
      {
        id: "inf-priya",
        name: "Priya Shah",
        email: "priya@partners.exploza.demo",
        password: PARTNER_PASSWORD,
        couponCode: "PRIYA15",
        city: "Ahmedabad",
        focus: "Textile and home buyers",
        joinedAt: at(74),
      },
      {
        id: "inf-rohan",
        name: "Rohan Kapoor",
        email: "rohan@partners.exploza.demo",
        password: PARTNER_PASSWORD,
        couponCode: "ROHAN20",
        city: "Delhi",
        focus: "Electronics importers",
        joinedAt: at(66),
      },
    ],
    bookings: [
      booking({
        id: "CF27-4N8K2P",
        fullName: "Meera Iyer",
        email: "meera.iyer@example.com",
        phone: "9000000011",
        city: "Kochi",
        travellers: 2,
        packageTier: "early-bird",
        couponCode: "AKHIL10",
        influencerId: "inf-akhil",
        status: "advance-paid",
        createdAt: at(18, 11),
      }),
      booking({
        id: "CF27-7Q2M9L",
        fullName: "Kavita Nair",
        email: "kavita.nair@example.com",
        phone: "9000000012",
        city: "Manjeri",
        travellers: 1,
        packageTier: "early-bird",
        couponCode: "AKHIL10",
        influencerId: "inf-akhil",
        status: "confirmed",
        createdAt: at(16, 15),
      }),
      booking({
        id: "CF27-1H6P44",
        fullName: "Ananya Reddy",
        email: "ananya.reddy@example.com",
        phone: "9000000013",
        city: "Kozhikode",
        travellers: 1,
        packageTier: "early-bird",
        couponCode: "AKHIL10",
        influencerId: "inf-akhil",
        status: "enquiry",
        createdAt: at(2, 9),
      }),
      booking({
        id: "CF27-8R4F02",
        fullName: "Joseph Mathew",
        email: "joseph.mathew@example.com",
        phone: "9000000014",
        city: "Thrissur",
        travellers: 2,
        packageTier: "regular",
        couponCode: "AKHIL10",
        influencerId: "inf-akhil",
        status: "advance-paid",
        createdAt: at(22, 13),
      }),
      booking({
        id: "CF27-5M9E27",
        fullName: "Fathima Sherin",
        email: "fathima.sherin@example.com",
        phone: "9000000015",
        city: "Malappuram",
        travellers: 1,
        packageTier: "regular",
        couponCode: "AKHIL10",
        influencerId: "inf-akhil",
        status: "cancelled",
        advancePaid: false,
        createdAt: at(28, 12),
      }),
      booking({
        id: "CF27-2W8C55",
        fullName: "Arjun Desai",
        email: "arjun.desai@example.com",
        phone: "9000000021",
        city: "Ahmedabad",
        travellers: 1,
        packageTier: "early-bird",
        couponCode: "PRIYA15",
        influencerId: "inf-priya",
        status: "advance-paid",
        createdAt: at(14, 10),
      }),
      booking({
        id: "CF27-6B1D73",
        fullName: "Sneha Patel",
        email: "sneha.patel@example.com",
        phone: "9000000022",
        city: "Surat",
        travellers: 2,
        packageTier: "regular",
        couponCode: "PRIYA15",
        influencerId: "inf-priya",
        status: "enquiry",
        createdAt: at(1, 17),
      }),
      booking({
        id: "CF27-0P2K84",
        fullName: "Ishita Bose",
        email: "ishita.bose@example.com",
        phone: "9000000023",
        city: "Kolkata",
        travellers: 1,
        packageTier: "early-bird",
        couponCode: "PRIYA15",
        influencerId: "inf-priya",
        status: "confirmed",
        createdAt: at(9, 11),
      }),
      booking({
        id: "CF27-3Y7A61",
        fullName: "Vikram Singh",
        email: "vikram.singh@example.com",
        phone: "9000000031",
        city: "Delhi",
        travellers: 3,
        packageTier: "regular",
        couponCode: "ROHAN20",
        influencerId: "inf-rohan",
        status: "advance-paid",
        createdAt: at(19, 16),
      }),
      booking({
        id: "CF27-9L3T18",
        fullName: "Nikhil Jain",
        email: "nikhil.jain@example.com",
        phone: "9000000032",
        city: "Jaipur",
        travellers: 1,
        packageTier: "regular",
        couponCode: "ROHAN20",
        influencerId: "inf-rohan",
        status: "confirmed",
        createdAt: at(7, 12),
      }),
      booking({
        id: "CF27-4T8H39",
        fullName: "Rahul Khanna",
        email: "rahul.khanna@example.com",
        phone: "9000000033",
        city: "Chandigarh",
        travellers: 2,
        packageTier: "regular",
        couponCode: "ROHAN20",
        influencerId: "inf-rohan",
        status: "enquiry",
        createdAt: at(3, 14),
      }),
      booking({
        id: "CF27-7C5N16",
        fullName: "Farhan Qureshi",
        email: "farhan.qureshi@example.com",
        phone: "9000000041",
        city: "Mumbai",
        travellers: 2,
        packageTier: "regular",
        status: "advance-paid",
        createdAt: at(11, 9),
      }),
      booking({
        id: "CF27-8K4Q2M",
        fullName: "Harish Gupta",
        email: "harish.gupta@example.com",
        phone: "9000000042",
        city: "Ludhiana",
        travellers: 4,
        packageTier: "regular",
        status: "confirmed",
        createdAt: at(25, 15),
      }),
    ],
  };
}
