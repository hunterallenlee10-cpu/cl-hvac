// Google reviews, checked 6 December 2026. Quoted word for word (trims marked with "...").
// Plain text only. Never aggregateRating or review markup about the business on its own site.

export type Review = {
  id: "adia" | "paul" | "benjamin";
  name: string;
  year: string;
  quote: string;
  topic: string;
};

export const reviews: Record<Review["id"], Review> = {
  // DRAFT: confirm review month
  paul: {
    id: "paul",
    name: "Paul S.",
    year: "2025",
    quote:
      "Plumbing is a Triangle Tube system and TT website recommended CL Hibbard. ... Very reasonably priced.",
    topic: "Boiler referral",
  },
  // DRAFT: confirm review month
  adia: {
    id: "adia",
    name: "Adia",
    year: "2025",
    quote:
      "The scheduling manager was on top of it. We were able to get the technician to come out the next day in the morning.",
    topic: "Scheduling",
  },
  // DRAFT: confirm review month
  benjamin: {
    id: "benjamin",
    name: "Benjamin M.",
    year: "2023",
    quote:
      "My tankless hot water heater stopped working... Chris and Tony diagnosed the issue, got me a mfg. replacement and had me back in the hot water business in 2 business days.",
    topic: "Tankless water heater",
  },
};
