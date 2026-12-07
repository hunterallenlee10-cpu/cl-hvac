import { business } from "@/lib/business";

export type CategoryId = "heat" | "boiler" | "water" | "plumbing" | "ac" | "other";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "heat", label: "Heat or radiators" },
  { id: "boiler", label: "Boiler" },
  { id: "water", label: "Hot water or tankless" },
  { id: "plumbing", label: "Plumbing, leak or drain" },
  { id: "ac", label: "Air conditioning" },
  { id: "other", label: "Something else" },
];

export const issues: Record<CategoryId, string[]> = {
  heat: ["No heat", "Some rooms cold", "Noisy or knocking", "Leaking", "New system or replacement estimate"],
  boiler: ["No heat", "Some rooms cold", "Noisy or knocking", "Leaking", "New boiler or replacement estimate"],
  water: ["No hot water", "Error code", "Leaking", "New install estimate"],
  plumbing: ["Leak", "Clogged or slow drain", "Sewer line", "Faucet or fixture", "Kitchen or bath plumbing", "Waste disposer"],
  ac: ["Not cooling", "Noisy", "Leaking water", "New system or replacement estimate"],
  other: ["Repair", "Free estimate", "A question for the office"],
};

export const bestTimes = ["Morning", "Afternoon", "Any time"] as const;

export const towns = [...business.towns, "Other"];

export type Prefill = { category?: CategoryId; system?: string };

export type RequestState = {
  category?: CategoryId;
  issue?: string;
  system?: string;
  town?: string;
  townOther: string;
  name: string;
  phone: string;
  bestTime?: (typeof bestTimes)[number];
  notes: string;
};

export const emptyState = (prefill?: Prefill): RequestState => ({
  category: prefill?.category,
  system: prefill?.system,
  issue: undefined,
  town: undefined,
  townOther: "",
  name: "",
  phone: "",
  bestTime: undefined,
  notes: "",
});

export function categoryLabel(id?: CategoryId) {
  return categories.find((c) => c.id === id)?.label ?? "";
}

export function phoneDigits(v: string) {
  const d = v.replace(/\D/g, "");
  return d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
}

export function formatPhone(v: string) {
  const d = phoneDigits(v);
  if (d.length !== 10) return v.trim();
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function buildMessage(s: RequestState) {
  const where = s.town === "Other" ? s.townOther.trim() : s.town;
  const parts = [categoryLabel(s.category), s.issue, s.system, where].filter(Boolean);
  let msg = `Service request: ${parts.join(", ")}.`;
  msg += ` Name: ${s.name.trim()}. Phone: ${formatPhone(s.phone)}.`;
  if (s.bestTime) msg += ` Best time: ${s.bestTime}.`;
  if (s.notes.trim()) msg += ` Notes: ${s.notes.trim()}`;
  return msg;
}
