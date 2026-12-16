export const PLACES = [
  {
    title: "Canton Fair, Pazhou",
    detail: "Source manufacturers face to face at the world’s largest trade fair complex.",
    image: "/images/fair-hall.jpg",
  },
  {
    title: "Guangzhou trade markets",
    detail: "Follow up in the city’s wholesale and commercial districts after the fair halls.",
    image: "/images/city-guangzhou.jpg",
  },
  {
    title: "Shenzhen electronics markets",
    detail: "Read the technology and electronics supply chain in Shenzhen before you fly home.",
    image: "/images/shenzhen-day.jpg",
  },
  {
    title: "Hong Kong arrival",
    detail: "Land smoothly, meet the desk, and start the buying trip rested.",
    image: "/images/city-hong-kong.jpg",
  },
] as const;

export const HIGHLIGHTS = [
  {
    title: "Factory-floor sourcing",
    detail: "Meet suppliers with samples, MOQs, and pricing on the table.",
    image: "/images/fair-hall.jpg",
  },
  {
    title: "B2B negotiations",
    detail: "English-speaking translator support for clear commercial conversations.",
    image: "/images/translator-meeting.jpg",
  },
  {
    title: "Guangzhou markets",
    detail: "Trade hubs around the fair for follow-up visits and product discovery.",
    image: "/images/city-guangzhou.jpg",
  },
  {
    title: "Shenzhen electronics",
    detail: "Technology and commercial hubs for electronics and finished goods.",
    image: "/images/shenzhen-day.jpg",
  },
] as const;

export const INCLUDED = [
  { title: "International flight tickets", detail: "Round-trip tickets from India. Departure airport confirmed when the seat is held." },
  { title: "Visa assistance", detail: "Guidance for Chinese visa paperwork. Visa fees sit outside the package price." },
  { title: "Hotel accommodation", detail: "Comfortable hotel stays across Hong Kong, Guangzhou, and Shenzhen." },
  { title: "Daily meals", detail: "Programme meals with Indian and Chinese food options." },
  { title: "English-speaking translator", detail: "On-floor translation for supplier meetings and negotiations." },
  { title: "Airport pickup & transfers", detail: "Airport pickup, local rides, and intercity transfers between the three cities." },
  { title: "Comfortable travel", detail: "Hosted group movement so you focus on sourcing, not logistics." },
  { title: "Trip coordination", detail: "Desk support from Exploza Travels for the full business journey." },
] as const;

export const PROMISES = [
  { title: "Comfortable travel", detail: "Hosted transfers end to end." },
  { title: "Hotel stay", detail: "Quality hotels on the route." },
  { title: "Daily meals", detail: "Indian & Chinese options." },
  { title: "English translator", detail: "Fair-floor assistance." },
] as const;

export const IDEAL_FOR = [
  "Business owners",
  "Importers",
  "Exporters",
  "Entrepreneurs",
  "Wholesale buyers",
  "Brand builders",
] as const;

export const WHY = [
  {
    number: "01",
    title: "Direct manufacturer access",
    body: "Cut middlemen. Meet factories, compare samples, and negotiate commercial terms at Canton Fair Phase 1.",
  },
  {
    number: "02",
    title: "Three markets, one buying trip",
    body: "Hong Kong arrival, Guangzhou fair and trade markets, Shenzhen electronics and commercial hubs.",
  },
  {
    number: "03",
    title: "Hosted B2B travel",
    body: "Flights, hotels, meals, translator, and transfers arranged so your focus stays on sourcing and deals.",
  },
] as const;

export const CONTACT = {
  phone: "+91 95448 84654",
  phoneHref: "tel:+919544884654",
  email: "info@explozatravels.com",
  website: "www.explozatravels.com",
  websiteHref: "https://www.explozatravels.com",
} as const;

export const FAQS = [
  {
    q: "Is the price per person?",
    a: "Yes. The package price is per traveller before GST. GST is added on the booking summary.",
  },
  {
    q: "How much is the initial payment?",
    a: "The advance is a fixed ₹30,000 for every booking — the same for everybody. The remaining balance is settled with the desk before departure.",
  },
  {
    q: "What places does the journey cover?",
    a: "Hong Kong arrival, Canton Fair and Guangzhou trade markets, plus Shenzhen electronics and commercial hubs. Exact day timings are confirmed with the group before ticketing — this site does not publish a fixed day-by-day schedule.",
  },
  {
    q: "What is included?",
    a: "Flights, visa assistance, hotels, daily meals, English translator, airport pickup, and intercity transfers. Visa fee, TCS, insurance, and personal shopping sit outside the price.",
  },
  {
    q: "How do payments and referrals work?",
    a: "Accept the refund terms, then hold the seat with a demo advance of ₹30,000 (nothing is charged on this prototype). Partner links like /?ref=AKHIL10 auto-fill a referral code.",
  },
  {
    q: "What is the refund policy?",
    a: "Cancellations follow documented third-party costs and applicable Indian law. Accept the terms at the end of this page before you continue to booking and payment.",
  },
] as const;

export const REFUND_SECTIONS = [
  {
    title: "1. Booking and payment",
    points: [
      "A booking is confirmed after the prescribed payment and confirmation from Exploza Travels.",
      "Payments are used for flights, hotels, visa assistance, transport, event coordination, and related commitments.",
      "International travel involves advance commitments to independent service providers.",
      "Cancellation and refund conditions are shared before payment.",
    ],
  },
  {
    title: "2. Voluntary cancellation by customer",
    points: [
      "Refunds are calculated after airline, hotel, and other supplier cancellation charges.",
      "Non-recoverable third-party payments already made may be deducted.",
      "Reasonable administrative costs actually incurred may be deducted.",
      "No disproportionate penalty is imposed. Any remaining refundable balance is returned, with a statement of deductions on request.",
    ],
  },
  {
    title: "3. Non-recoverable third-party expenses",
    points: [
      "May include flights, hotel cancellation charges, visa fees, insurance, transport, fair registration, translator services already arranged, and payment-gateway charges.",
      "Exploza takes reasonable steps to recover available refunds from suppliers and accounts for amounts later recovered.",
    ],
  },
  {
    title: "4. Visa rejection",
    points: [
      "Visa approval is decided by government authorities and is not guaranteed.",
      "On rejection, recoverable amounts are refunded after documented expenses already incurred.",
      "Visa processing charges and services already supplied follow their own refund conditions.",
    ],
  },
  {
    title: "5. Force majeure",
    points: [
      "Covers war, pandemics, natural disasters, travel bans, airline disruptions, fair suspension or postponement, and similar events beyond reasonable control.",
      "Exploza may reschedule, offer an alternative package or credit note (with agreement), or refund the eligible balance after documented non-recoverable costs.",
      "A credit note is not forced as the only remedy where law requires a monetary refund.",
    ],
  },
  {
    title: "6. Canton Fair cancellation or postponement",
    points: [
      "The fair is run by an independent organiser. Exploza does not control its dates or continuation.",
      "If the fair is cancelled, postponed, or materially changed, alternatives are communicated.",
      "Where the package cannot be delivered, rescheduling, an alternative, or an appropriate refund is offered under applicable law.",
    ],
  },
  {
    title: "7. Cancellation by Exploza Travels",
    points: [
      "If Exploza cancels for reasons within its control and not the customer’s fault, an appropriate refund is due for services not provided.",
      "No customer penalty for Exploza’s own unjustified failure to perform.",
      "Statutory rights for deficiency of service, negligence, or breach remain protected.",
    ],
  },
  {
    title: "8. Customer responsibilities",
    points: [
      "Provide accurate passport details, hold valid travel documents, obtain the visa, follow immigration rules, and report on time.",
    ],
  },
  {
    title: "9. Non-transferability",
    points: [
      "Bookings cannot be transferred without prior written approval. Approved substitutions may attract airline, hotel, visa, and admin charges.",
    ],
  },
  {
    title: "10. Refund procedure",
    points: [
      "Submit refund requests in writing. Exploza acknowledges them and states applicable deductions.",
      "Approved refunds are ordinarily processed within 30 working days after the amount is fixed and supplier settlements are received.",
      "Refunds are ordinarily made by the original payment method. A credit note is not required to receive a legitimate refund.",
    ],
  },
  {
    title: "11–13. Liability, consumer rights & acceptance",
    points: [
      "Airlines, hotels, visa authorities, and organisers remain responsible for their own services.",
      "Nothing excludes Exploza’s liability for its own negligence, fraud, misrepresentation, or statutory consumer rights under Indian law (including the Consumer Protection Act, 2019).",
      "By registering and paying, the customer confirms they have read and understood this policy, subject to statutory rights.",
    ],
  },
] as const;
