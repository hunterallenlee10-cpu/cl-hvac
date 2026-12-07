// The four service pages and the /services hub. Every line comes from lib/business.ts (BUILD-SPEC.md section 1).
// Steam and hot water wording is taken from the sourced System Finder text in lib/systems.ts.
import { business } from "./business";
import { homeFaq, type QA } from "./faq";
import type { Review } from "./reviews";
import type { CategoryId } from "@/components/ServiceRequest/options";

export type ServiceSlug = "boilers" | "tankless" | "plumbing" | "hvac";

export type Service = {
  slug: ServiceSlug;
  path: string;
  /** short name for breadcrumbs, cards and links */
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** "What we do" list */
  whatWeDo: string[];
  faq: QA[];
  review?: Review["id"];
  category?: CategoryId;
  serviceType: string;
  /** hub card copy */
  card: string;
  icon: "sun" | "drop" | "snowflake";
  related: { href: string; label: string }[];
};

const faqById = (id: string) => homeFaq.find((q) => q.id === id)!;

export const services: Record<ServiceSlug, Service> = {
  boilers: {
    slug: "boilers",
    path: "/boilers-steam-heat",
    name: "Boilers and steam heat",
    title: "Boiler & Steam Heat Repair in Hyattsville, MD | C.L. Hibbard",
    description:
      "C.L. Hibbard installs, replaces and repairs boilers and single-pipe and two-pipe steam heat in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
    h1: "Boiler and steam heat repair in Hyattsville, MD",
    lead: business.lines.boiler,
    whatWeDo: [
      "Boiler installation, replacement and repair, for boiler systems of all kinds",
      "Single-pipe steam systems",
      "Two-pipe steam systems",
      "Hot water systems with radiant in-floor heating",
      "Hot water baseboard radiators and hot water coils",
    ],
    faq: [
      faqById("steam"),
      {
        id: "new-boiler",
        q: "Do you install new boilers?",
        a: "Yes. We do installation, replacement and repair for boiler systems of all kinds, and the estimate is free.",
      },
      {
        id: "hot-water",
        q: "What kinds of hot water heat do you work on?",
        a: "Hot water systems with radiant in-floor heating, baseboard radiators and hot water coils.",
      },
      faqById("warranty"),
    ],
    review: "paul",
    category: "boiler",
    serviceType: "Boiler and steam heat repair",
    card: "Single-pipe and two-pipe steam, hot water radiators, baseboard and radiant floors. Boilers of all kinds.",
    icon: "sun",
    related: [
      { href: "/heating-cooling", label: "Heating and AC repair" },
      { href: "/services", label: "All services" },
    ],
  },

  tankless: {
    slug: "tankless",
    path: "/tankless-water-heaters",
    name: "Tankless water heaters",
    title: "Tankless Water Heater Service, Hyattsville MD | C.L. Hibbard",
    description:
      "C.L. Hibbard installs and services tankless water heaters in Hyattsville, PG and Montgomery County and DC. Factory authorized for Takagi, Rinnai and A.O. Smith.",
    h1: "Tankless water heater service in Hyattsville, MD",
    lead: "We install and service tankless water heaters, and we are factory authorized service representatives for Takagi, Rinnai and A.O. Smith.",
    whatWeDo: ["Install", "Service", "Repair"],
    faq: [
      faqById("tankless"),
      {
        id: "tankless-install",
        q: "Do you install new tankless water heaters?",
        a: "Yes. We install and service tankless water heaters, and the estimate is free.",
      },
      faqById("warranty"),
      {
        id: "tankless-plumbing",
        q: "Do you handle the rest of the plumbing too?",
        a: "Yes. Our technicians repair piping, waste disposers, faucets and instant hot equipment.",
      },
    ],
    review: "benjamin",
    category: "water",
    serviceType: "Tankless water heater installation and service",
    card: "Factory authorized service representatives for Takagi, Rinnai and A.O. Smith. Install and service.",
    icon: "drop",
    related: [
      { href: "/plumbing", label: "Plumbing repair" },
      { href: "/services", label: "All services" },
    ],
  },

  plumbing: {
    slug: "plumbing",
    path: "/plumbing",
    name: "Plumbing",
    title: "Plumbing Repair in Hyattsville, MD | C.L. Hibbard",
    description:
      "C.L. Hibbard repairs pipes, faucets and drains, cleans sewers and plumbs new kitchens and baths in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
    h1: "Plumbing repair in Hyattsville, MD",
    lead: "Service and repair, new kitchen and bathroom plumbing, complete remodeling, and sewer and drain cleaning, for homes and commercial buildings.",
    whatWeDo: [
      "Plumbing service and repair",
      "New kitchen and bathroom plumbing installation",
      "Complete remodeling",
      "Sewer and drain cleaning",
      "Residential and commercial buildings",
    ],
    faq: [
      {
        id: "commercial",
        q: "Do you work on commercial buildings?",
        a: "Yes. We do plumbing for residential and commercial buildings.",
      },
      {
        id: "remodel",
        q: "Do you plumb kitchen and bathroom remodels?",
        a: "Yes. We install new kitchen and bathroom plumbing and take on complete remodeling.",
      },
      {
        id: "drains",
        q: "Do you clean sewers and drains?",
        a: "Yes. Sewer and drain cleaning is part of our plumbing service.",
      },
      faqById("estimates"),
    ],
    review: "adia",
    category: "plumbing",
    serviceType: "Plumbing repair",
    card: "Piping, faucets, waste disposers and drains. New kitchen and bath plumbing. Homes and commercial buildings.",
    icon: "drop",
    related: [
      { href: "/tankless-water-heaters", label: "Tankless water heater service" },
      { href: "/services", label: "All services" },
    ],
  },

  hvac: {
    slug: "hvac",
    path: "/heating-cooling",
    name: "Heating and AC",
    title: "Heating & AC Repair in Hyattsville, MD | C.L. Hibbard",
    description:
      "C.L. Hibbard sells, installs, replaces and repairs heating and AC systems of all brands in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
    h1: "Heating and AC repair in Hyattsville, MD",
    lead: "We sell, install, replace and repair heating and air conditioning systems. We work on all brands.",
    whatWeDo: [
      "Heating systems: sell, install, replace and repair",
      "Air conditioning: sell, install, replace and repair",
      "All brands repaired",
      "Carrier, Trane, Rheem and Ruud equipment, with the manufacturer's warranty",
    ],
    faq: [
      {
        id: "brands",
        q: "Which brands do you work on?",
        a: "All brands. We carry equipment from Carrier, Trane, Rheem and Ruud, with the manufacturer's warranty.",
      },
      {
        id: "replace",
        q: "Can you replace my old system?",
        a: "Yes. We sell, install, replace and repair heating and AC systems, and the estimate is free.",
      },
      faqById("warranty"),
      faqById("financing"),
    ],
    category: "ac",
    serviceType: "Heating and air conditioning repair",
    card: "We sell, install, replace and repair heating and AC. All brands, and we carry Carrier, Trane, Rheem and Ruud.",
    icon: "snowflake",
    related: [
      { href: "/boilers-steam-heat", label: "Boiler and steam heat repair" },
      { href: "/services", label: "All services" },
    ],
  },
};

export const serviceList: Service[] = [services.boilers, services.tankless, services.plumbing, services.hvac];

export const hub = {
  path: "/services",
  title: "Plumbing, Heating & AC Services in Hyattsville, MD | C.L. Hibbard",
  description:
    "Boilers and steam heat, tankless water heaters, plumbing, and heating and AC from C.L. Hibbard in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
  h1: "Plumbing, boilers and HVAC in Hyattsville, MD",
  lead: "One office in Hyattsville for heat, hot water, plumbing and cooling. Owner Charlie Hibbard has more than 50 years of experience and personally trains every staff member.",
};
