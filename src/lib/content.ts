export const ITINERARY = [
  {
    day: "01",
    city: "Hong Kong",
    title: "Arrival · airport pickup · hotel",
    body: "Land in Hong Kong, meet the team, and settle into a four-star hotel before the fair begins.",
  },
  {
    day: "02",
    city: "Guangzhou",
    title: "Transfer · Canton Fair visit",
    body: "Move to Guangzhou, check in near Pazhou, and walk the halls with your translator.",
  },
  {
    day: "03",
    city: "Guangzhou",
    title: "Sourcing · supplier meetings",
    body: "A full day of supplier meetings, samples, and networking on the fair floor.",
  },
  {
    day: "04",
    city: "Guangzhou",
    title: "Trade hubs · Pearl River cruise",
    body: "Morning visits in the trade districts, then an evening cruise on the Pearl River.",
  },
  {
    day: "05",
    city: "Shenzhen",
    title: "Technology & commercial hubs",
    body: "Transfer to Shenzhen for the technology district and commercial context.",
  },
  {
    day: "06",
    city: "Departure",
    title: "Breakfast · checkout · airport",
    body: "Breakfast, checkout, and airport transfer. Your international flight home is included.",
  },
] as const;

export const INCLUDED = [
  {
    title: "International flights",
    detail: "Round-trip tickets from India. Departure airport confirmed when your seat is held.",
  },
  {
    title: "4-star hotels",
    detail: "Five nights across Hong Kong, Guangzhou, and Shenzhen.",
  },
  {
    title: "Indian & Chinese meals",
    detail: "Programme meals arranged so the group can eat well after long fair days.",
  },
  {
    title: "English translator",
    detail: "On-floor translation and trip assistance for supplier conversations.",
  },
  {
    title: "All transfers",
    detail: "Airport pickup, local rides, and intercity moves between the three cities.",
  },
] as const;

export const WHY = [
  {
    number: "01",
    title: "One fair. Thousands of factories.",
    body: "Phase 1 of the 141st Canton Fair (15–19 April 2027) puts manufacturers in one place for electronics, machinery, lighting, and hardware.",
  },
  {
    number: "02",
    title: "Three cities, one buying line.",
    body: "Hong Kong for arrival, Guangzhou for the fair, Shenzhen for technology and commercial context.",
  },
  {
    number: "03",
    title: "Hosted from start to finish.",
    body: "Flights, hotels, meals, translator, and transfers are arranged. You focus on sourcing — not logistics.",
  },
] as const;

export const FAQS = [
  {
    q: "Is the price per person?",
    a: "Yes. Early bird and regular rates are per traveller before GST. GST is added on the booking summary.",
  },
  {
    q: "How does early bird work?",
    a: "The first 6 bookings get ₹1,30,000 + GST. One form takes one early place. After that, ₹1,50,000 + GST applies.",
  },
  {
    q: "What dates are planned?",
    a: "Six days / five nights in April 2027. Planned window: 14–19 April, aligned with Phase 1 of the fair. Flights are confirmed before ticketing.",
  },
  {
    q: "What is not included?",
    a: "Visa fee, TCS, insurance, and personal shopping. GST is shown separately on every quote.",
  },
  {
    q: "How do payments and referrals work?",
    a: "Hold a seat with a demo advance (nothing is charged). Use EMI or part payments with the desk for the balance. Partner links like /?ref=AKHIL10 auto-fill a referral code on the booking form.",
  },
] as const;
