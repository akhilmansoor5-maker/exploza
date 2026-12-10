export const ITINERARY = [
  {
    day: "01",
    city: "Hong Kong",
    title: "Arrival in Hong Kong · airport pickup · hotel transfer",
    body: "The group lands in Hong Kong. You are met at the airport and taken to a four-star hotel. The evening is a briefing and a first meal — Indian or Chinese, as you prefer — so the next morning starts clear.",
  },
  {
    day: "02",
    city: "Guangzhou",
    title: "Transfer to Guangzhou · Canton Fair visit",
    body: "Morning transfer from Hong Kong to Guangzhou and check-in near the fair. In the afternoon the translator joins you at the Canton Fair Complex in Pazhou for a first structured walk of the halls.",
  },
  {
    day: "03",
    city: "Guangzhou",
    title: "Canton Fair · supplier sourcing · business networking",
    body: "A full working day on the floor. Supplier meetings, sample review, and negotiation with the translator beside you. The evening is kept for the conversations that start between appointments.",
  },
  {
    day: "04",
    city: "Guangzhou",
    title: "Guangzhou trade hubs · Pearl River cruise",
    body: "Morning in the trade districts around the fair, where follow-up visits often sit a short ride from the complex. Evening on the Pearl River — the city, seen slowly, after three days of halls.",
  },
  {
    day: "05",
    city: "Shenzhen",
    title: "Shenzhen technology district · innovation and commercial hubs",
    body: "Transfer to Shenzhen. The day is for the technology district and the commercial hubs that sit beside the fair: useful context if you buy electronics, components, or finished goods.",
  },
  {
    day: "06",
    city: "Departure",
    title: "Breakfast · checkout · airport transfer",
    body: "Breakfast, checkout, and the airport transfer. The international ticket home is part of the package. The desk confirms the departure airport with you when the seat is reserved.",
  },
] as const;

export const INCLUDED = [
  {
    title: "International flight tickets",
    detail: "The journey begins and ends on an international ticket. Your India departure airport is confirmed when the seat is held.",
  },
  {
    title: "Four-star hotel accommodation",
    detail: "Five nights in four-star hotels across Hong Kong, Guangzhou, and Shenzhen. Properties are named when the group dates are closed.",
  },
  {
    title: "Indian and Chinese food options",
    detail: "Meals on the programme are arranged so the group can eat Indian food or Chinese food. You are not left to negotiate a menu after a long day in the halls.",
  },
  {
    title: "English-speaking translator and trip assistance",
    detail: "A translator stays with the group for fair-floor conversations, supplier meetings, and the practical work of the day.",
  },
  {
    title: "Airport pickup, local transfers, and intercity transfers",
    detail: "You are met on arrival. Movement between Hong Kong, Guangzhou, and Shenzhen, and the rides to the fair, are part of the package.",
  },
] as const;

export const WHY = [
  {
    number: "01",
    title: "The manufacturers are in one building",
    body: "The 141st Canton Fair is planned for 15 April to 5 May 2027 at the Pazhou complex. Phase 1 opens 15–19 April. This journey is built around those opening days, when the halls are for electronics, machinery, lighting, hardware, and the industrial ranges that sit beside them.",
  },
  {
    number: "02",
    title: "Three cities, one buying purpose",
    body: "Hong Kong is the calm arrival. Guangzhou is the fair and the trade districts. Shenzhen is the technology and commercial context. The route is on the poster because the sourcing does not stop at the badge gate.",
  },
  {
    number: "03",
    title: "Language should not decide the price",
    body: "An English-speaking translator is in the package so a first conversation with a factory can go past the catalogue. The point of the seat is the meeting, not the transfer.",
  },
  {
    number: "04",
    title: "The table is part of the work",
    body: "Indian and Chinese food are both arranged. A buying group that cannot eat properly does not last to day three of a fair. This is planned, not left to the hotel buffet by chance.",
  },
  {
    number: "05",
    title: "You are hosted, not handed a map",
    body: "Airport pickup, four-star hotels, local rides, and the intercity transfers are included. The group moves together. You do not assemble the journey from six separate bookings.",
  },
  {
    number: "06",
    title: "The desk is in Manjeri",
    body: "Exploza Travel & Leisure LLP is the host. The office is on Pandikkad Road, Manjeri. The person who takes the seat request is the desk you can return to after Guangzhou.",
  },
] as const;

export const FAQS = [
  {
    q: "Is ₹1,30,000 the price per person?",
    a: "Yes. The early bird and the regular price are both per traveller, before GST. A party of three on one booking is three times the per-person price. GST is added on the booking summary.",
  },
  {
    q: "How does the early bird work?",
    a: "The early price is open for the first six bookings, not the first six travellers. One form holds one early place, however many colleagues are named on it. A cancelled booking releases that place. After six active bookings, the regular price of ₹1,50,000 + GST applies.",
  },
  {
    q: "Which days will we travel?",
    a: "The poster dates the journey to April 2027: six days and five nights. The planned window is 14–19 April 2027, set against Phase 1 of the 141st session (15–19 April). Exploza confirms flight timings before any ticket is issued. This website is a presentation prototype and does not issue tickets.",
  },
  {
    q: "What is not included?",
    a: "The Chinese visa fee, TCS, travel insurance, personal shopping, and anything beyond the arranged meals and transfers. The desk will say so again before you pay a real advance. GST is shown separately on every quote.",
  },
  {
    q: "How do part payments and EMI work?",
    a: "A seat is held with an advance. The balance can be settled in part payments before departure, or by an EMI arrangement discussed with the desk. On this prototype the Pay advance button is a demo payment. No card is charged and no money moves.",
  },
  {
    q: "Do Indian passport holders need a visa?",
    a: "Yes. A Chinese visa is required. Exploza guides the paperwork. The visa fee is not inside the package price, and this page is not visa advice.",
  },
  {
    q: "Can I use a referral code?",
    a: "Yes. If you open a partner link such as /?ref=AKHIL10, the code is kept on this browser and filled in on the booking form. You can also type a code yourself. The booking is then attributed to that partner.",
  },
  {
    q: "Where is Exploza?",
    a: "Exploza Travel & Leisure LLP, 24/376, Pandikkad Road, Manjeri, Manjeri Bazar, Manjeri Police Station, Emad, Malappuram – 676121, Kerala, India.",
  },
] as const;
