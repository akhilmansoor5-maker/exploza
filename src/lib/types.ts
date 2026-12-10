export type PackageTier = "early-bird" | "regular";

export type BookingStatus =
  | "enquiry"
  | "advance-paid"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Settings {
  earlyBirdPrice: number;
  regularPrice: number;
  gstRate: number;
  advanceRate: number;
  earlyBirdLimit: number;
  phone: string;
  email: string;
}

export interface Influencer {
  id: string;
  name: string;
  email: string;
  password: string;
  couponCode: string;
  city: string;
  focus: string;
  joinedAt: string;
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  travellers: number;
  couponCode: string | null;
  influencerId: string | null;
  packageTier: PackageTier;
  pricePerPerson: number;
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  advanceAmount: number;
  balance: number;
  advancePaid: boolean;
  status: BookingStatus;
  paymentRef: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface ClickStat {
  code: string;
  count: number;
  lastAt: string;
}

export interface AppState {
  version: 1;
  settings: Settings;
  influencers: Influencer[];
  bookings: Booking[];
  clicks: ClickStat[];
  activeReferral: string | null;
}

export interface BookingInput {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  travellers: number;
  couponCode: string;
}

export interface InfluencerInput {
  name: string;
  email: string;
  city: string;
  focus: string;
  couponCode: string;
}
