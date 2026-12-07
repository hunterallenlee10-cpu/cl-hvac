// Every fact on the site comes from this file (BUILD-SPEC.md section 1).
// Nothing on the site may state a fact that is not here.

export const business = {
  legalName: "C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.",
  shortName: "C.L. Hibbard",
  tagline: "Plumbing, Heating & Air Conditioning",
  owner: "Charlie Hibbard",

  phone: {
    display: "(301) 864-4646",
    e164: "+13018644646",
    tel: "tel:+13018644646",
    // DRAFT: confirm the office line takes texts
    sms: "sms:+13018644646",
  },

  email: "info@clhibbard.com",
  // DRAFT: charlie@clhibbard.com appears only on a directory listing. Left off until Charlie confirms.

  address: {
    street: "3913 Longfellow St",
    city: "Hyattsville",
    region: "MD",
    postalCode: "20781",
    country: "US",
    line2: "Hyattsville, MD 20781",
    full: "3913 Longfellow St, Hyattsville, MD 20781",
  },

  // Coordinates for 3913 Longfellow St, Hyattsville, MD 20781.
  // Source: OpenStreetMap Nominatim building match (way 615365507), looked up 7 Dec 2026:
  // https://nominatim.openstreetmap.org/search?q=3913+Longfellow+Street,+Hyattsville,+MD+20781&format=json
  // Cross-checked with the U.S. Census Bureau geocoder (38.95647, -76.95253):
  // https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=3913+Longfellow+St%2C+Hyattsville%2C+MD+20781&benchmark=Public_AR_Current&format=json
  geo: { latitude: 38.9564044, longitude: -76.9512901 },

  hours: {
    days: "Monday to Friday",
    short: "Mon to Fri, 8 to 5",
    long: "Monday to Friday, 8 a.m. to 5 p.m.",
    medium: "Mon to Fri, 8 a.m. to 5 p.m.",
    closed: "Closed weekends",
    opens: "08:00",
    closes: "17:00",
    // DRAFT: confirm after-hours policy
  },

  links: {
    // DRAFT: Hunter supplies the exact Google Business Profile URL. Maps search until then.
    google:
      "https://www.google.com/maps/search/?api=1&query=C.L.+Hibbard+Plumbing%2C+Heating%2C+%26+Air+Conditioning%2C+Inc.+3913+Longfellow+St+Hyattsville+MD+20781",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=3913+Longfellow+St%2C+Hyattsville%2C+MD+20781",
    mapEmbed:
      "https://www.google.com/maps?q=3913+Longfellow+St,+Hyattsville,+MD+20781&z=15&output=embed",
  },

  rating: {
    value: "4.2",
    count: 10,
    source: "Google",
    checked: "6 December 2026",
    short: "4.2 on Google, 10 reviews",
  },

  experience:
    "Owner Charlie Hibbard has more than 50 years of experience and personally trains every staff member.",
  ownerYears: "more than 50 years",
  // DRAFT: confirm year (a directory lists 1992; his site says the company opened "more than 30 years ago")
  since: "In business since 1992",

  licences: {
    hvac: "MD HVAC #02-10493",
    // DRAFT: confirm spelling, probably WSSC (Washington Suburban Sanitary Commission)
    plumbing: "WSSD #680",
  },
  // DRAFT: confirm membership is current
  membership: "Washington Suburban Master Plumbers Association member",

  payments: ["Visa", "Mastercard", "Discover"],
  paymentsText: "Visa, Mastercard, Discover",

  warranty:
    "All new parts and equipment come with a 30-day labor warranty and manufacturer's warranty on parts.",
  estimates: "Estimates are free.",
  // DRAFT: confirm financing terms
  financing: "Estimates and financing are available.",

  tanklessBrands: ["Takagi", "Rinnai", "A.O. Smith"],
  hvacBrands: ["Carrier", "Trane", "Rheem", "Ruud"],

  towns: [
    "Hyattsville",
    "Prince George's County",
    "Montgomery County",
    "Washington, DC",
    "Chevy Chase",
    "Bethesda",
    "Rockville",
    "Silver Spring",
    "College Park",
    "Beltsville",
    "Burtonsville",
    "Laurel",
    "Riverdale",
    "Lanham",
  ],

  lines: {
    hero: "We will fix it after others have tried.",
    heroA: "We will fix it",
    heroB: "after others have tried.",
    repeat: "Our customer base is full of repeat clients and referrals.",
    fair: "Quality products and services at fair prices.",
    building: "Keep your building running at its best.",
    boiler:
      "We are boiler experts and do installation, replacement and repair for boiler systems of all kinds.",
    allBrands: "We work on all brands.",
  },

  // DRAFT: confirm reply time
  replyNote:
    "If you do not hear back by the next business day, call (301) 864-4646.",

  credit: "Built and operated by Lee Enterprises Unlimited.",
  copyright: "© 2026 C.L. Hibbard Plumbing, Heating, & Air Conditioning, Inc.",
} as const;

export const SMS_GREETING = "Hi C.L. Hibbard, I need help with ";

export function smsHref(body: string): string {
  return `${business.phone.sms}?&body=${encodeURIComponent(body)}`;
}

export function mailtoHref(subject: string, body: string): string {
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
