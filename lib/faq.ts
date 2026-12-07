import { business } from "./business";

export type QA = { q: string; a: string; id: string };

// Answered only from section 1 of BUILD-SPEC.md.
export const homeFaq: QA[] = [
  {
    id: "steam",
    q: "Do you work on old steam heat?",
    a: "Yes. We service single-pipe and two-pipe steam systems, and install, replace and repair boilers of all kinds.",
  },
  {
    id: "tankless",
    q: "Which tankless water heaters do you service?",
    a: "We are factory authorized service representatives for Takagi, Rinnai and A.O. Smith, and we install and service tankless water heaters.",
  },
  {
    id: "estimates",
    q: "Are estimates free?",
    a: "Yes. Call or text the office and we will set up a free estimate.",
  },
  {
    id: "financing",
    q: "Do you offer financing?",
    // DRAFT: financing terms
    a: "Estimates and financing are available. Ask the office about current options.",
  },
  {
    id: "cost",
    q: "What do you charge?",
    a: "It depends on the system and the job, so we give you a free estimate first. We accept Visa, Mastercard and Discover.",
  },
  {
    id: "areas",
    q: "What areas do you serve?",
    a: `${business.towns.join(", ")}.`,
  },
  {
    id: "warranty",
    q: "What warranty do I get?",
    a: "All new parts and equipment come with a 30-day labor warranty and the manufacturer's warranty on parts.",
  },
  {
    id: "hours",
    q: "What are your hours?",
    // DRAFT: confirm after-hours policy
    a: "Monday to Friday, 8 a.m. to 5 p.m.",
  },
];
