// System Finder content. General wording only: no prices, no efficiency numbers except his own "up to 98%".
//
// Sources (fetched 7 Dec 2026). Note: the energy.gov/energysaver HTML pages now return 404, so the
// DOE material is cited from DOE-hosted documents that still resolve.
//  DOE home heating infographic (Energy Saver): https://www.energy.gov/sites/default/files/2014/01/f6/homeHeating.pdf
//  DOE Energy Saver Guide 2022, heating section: https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf
//  DOE Building America Solution Center, Gas-Fired Boilers: https://basc.pnnl.gov/resource-guides/gas-fired-boilers
//  One-pipe steam:
//   https://www.thisoldhouse.com/heating-cooling/open-house-is-steam-heat-a-dealbreaker
//   https://www.contractormag.com/hydronics/article/55018923/things-at-the-end-of-a-one-pipe-steam-radiator
//   https://heatinghelp.com/systems-help-center/spitting-or-hissing-air-vents/
//  Two-pipe steam:
//   https://www.contractormag.com/hydronics/article/55040922/things-at-the-end-of-a-two-pipe-steam-radiator
//   https://heatinghelp.com/systems-help-center/steam-heating-system-piping/
//   https://heatinghelp.com/news-and-media/dead-men-tales/old-radiator-tips/
//  Hot water radiators:
//   https://www.thisoldhouse.com/plumbing/21509350/how-to-bleed-a-radiator
//   https://basc.pnnl.gov/resource-guides/gas-fired-boilers
//  Hot water baseboard (and electric baseboard):
//   https://www.jlconline.com/how-to/hvac/hydronic-baseboard-basics_o
//   https://www.energy.gov/sites/default/files/2014/01/f6/homeHeating.pdf
//   https://www.bobvila.com/articles/baseboard-heat-101/ (electric wiring and thermostat points only)
//  Forced air:
//   https://www.thisoldhouse.com/heating-cooling/the-basics-of-home-heating-systems
//   https://www.thisoldhouse.com/heating-cooling/types-of-heating-systems
//   https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf
//  Radiant in-floor:
//   https://www.thisoldhouse.com/heating-cooling/retrofitting-radiant-heating
//   https://www.finehomebuilding.com/project-guides/heating-cooling/hydronic-radiant-floor-heating
//   https://basc.pnnl.gov/resource-guides/gas-fired-boilers
import type { ArtKey } from "@/components/icons/systems";
import type { CategoryId } from "@/components/ServiceRequest/options";

export type SystemId =
  | "one-pipe-steam"
  | "two-pipe-radiators"
  | "radiator-heat"
  | "hot-water-baseboard"
  | "forced-air"
  | "radiant-floor";

export type SystemResult = {
  id: SystemId;
  /** used in "Request service for my {name}" and passed to the Service Request */
  name: string;
  headline: string;
  explanation: string;
  note?: string;
  doesForIt: string[];
  art: ArtKey;
  category: CategoryId;
  page: { href: string; label: string };
};

export const systems: Record<SystemId, SystemResult> = {
  "one-pipe-steam": {
    id: "one-pipe-steam",
    name: "one-pipe steam heat",
    headline: "You likely have one-pipe steam heat.",
    explanation:
      "A boiler turns water into steam, which rises through a single pipe into each radiator while the air inside escapes through the small vent on its side. As the steam gives off its heat it turns back into water and drains down that same pipe to the boiler.",
    doesForIt: [
      "We service single-pipe and two-pipe steam systems.",
      "We install, replace and repair boilers of all kinds.",
    ],
    art: "onePipe",
    category: "heat",
    page: { href: "/boilers-steam-heat", label: "Boiler and steam heat service" },
  },
  "two-pipe-radiators": {
    id: "two-pipe-radiators",
    name: "two-pipe radiator heat",
    headline: "You likely have two-pipe steam or hot water radiators.",
    explanation:
      "In two-pipe steam, steam enters each radiator through one pipe and the cooled water leaves through the other, past a small trap, back to the boiler. Hot water radiators also have two pipes: boiler-heated water flows in one and out the other, and air is let out by hand through a small bleed valve.",
    doesForIt: [
      "We service two-pipe steam systems.",
      "We work on hot water systems with baseboard radiators and hot water coils.",
      "We install, replace and repair boilers of all kinds.",
    ],
    art: "twoPipe",
    category: "heat",
    page: { href: "/boilers-steam-heat", label: "Boiler and steam heat service" },
  },
  "radiator-heat": {
    id: "radiator-heat",
    name: "radiator heat",
    headline: "You have radiator heat, steam or hot water. Both are boiler systems, and boilers are what we know best.",
    explanation:
      "Radiators are heated either by steam or by hot water, and both come from a boiler. The number of pipes on each radiator and the kind of valve or vent it has tell the two apart, and that is the first thing we check.",
    doesForIt: [
      "We service single-pipe and two-pipe steam systems.",
      "We work on hot water systems of every kind.",
      "We install, replace and repair boilers of all kinds.",
    ],
    art: "radiator",
    category: "heat",
    page: { href: "/boilers-steam-heat", label: "Boiler and steam heat service" },
  },
  "hot-water-baseboard": {
    id: "hot-water-baseboard",
    name: "baseboard heat",
    headline: "You likely have hot water baseboard heat from a boiler.",
    explanation:
      "Boiler-heated water flows through a copper tube lined with thin metal fins, inside a low metal cover along the wall. Cool air enters at the bottom, warms as it passes over the fins, and rises out the top to heat the room.",
    note: "If there is no boiler or water heater feeding it, it may be electric baseboard.",
    doesForIt: [
      "We work on hot water systems with baseboard radiators.",
      "We install, replace and repair boilers of all kinds.",
    ],
    art: "baseboard",
    category: "boiler",
    page: { href: "/boilers-steam-heat", label: "Boiler and hot water heat service" },
  },
  "forced-air": {
    id: "forced-air",
    name: "forced air system",
    headline: "You likely have forced air from a furnace or heat pump.",
    explanation:
      "A furnace or heat pump warms the air, and a blower pushes it through ducts into each room through the vents. Cooler air is drawn back through larger return grilles to be heated again.",
    doesForIt: [
      "We sell, install, replace and repair heating and AC systems.",
      "We work on all brands, and carry Carrier, Trane and Rheem equipment.",
    ],
    art: "floorVent",
    category: "heat",
    page: { href: "/heating-cooling", label: "Heating and AC service" },
  },
  "radiant-floor": {
    id: "radiant-floor",
    name: "radiant floor heat",
    headline: "You likely have radiant in-floor heat from a boiler.",
    explanation:
      "A boiler warms water that is pumped through loops of tubing in or under the floor. The warm floor gives off steady, even heat, so there is nothing to see in the room, only a manifold of tubes near the boiler.",
    doesForIt: [
      "We work on hot water systems with radiant in-floor heating, with an efficiency rating of up to 98%.",
      "We install, replace and repair boilers of all kinds.",
    ],
    art: "warmFloor",
    category: "boiler",
    page: { href: "/boilers-steam-heat", label: "Boiler and radiant heat service" },
  },
};

export type Emitter = "radiators" | "baseboard" | "vents" | "floors";
export type Pipes = "one" | "two" | "unsure";
export type Hiss = "yes" | "no" | "unsure";

export const emitters: { id: Emitter; label: string; art: ArtKey }[] = [
  { id: "radiators", label: "Cast-iron radiators", art: "radiator" },
  { id: "baseboard", label: "Baseboard along the wall", art: "baseboard" },
  { id: "vents", label: "Vents in the floor or ceiling", art: "floorVent" },
  { id: "floors", label: "Warm floors, nothing visible", art: "warmFloor" },
];

export const pipeOptions: { id: Pipes; label: string; art: ArtKey }[] = [
  { id: "one", label: "One pipe", art: "onePipe" },
  { id: "two", label: "Two pipes", art: "twoPipe" },
  { id: "unsure", label: "Not sure", art: "radiator" },
];

export const hissOptions: { id: Hiss; label: string }[] = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
  { id: "unsure", label: "Not sure" },
];

/** One pipe to each radiator almost always means steam (sources above). */
export function resolve(e: Emitter, pipes?: Pipes, hiss?: Hiss): SystemId {
  if (e === "baseboard") return "hot-water-baseboard";
  if (e === "vents") return "forced-air";
  if (e === "floors") return "radiant-floor";
  if (pipes === "one") return "one-pipe-steam";
  if (pipes === "two") return hiss === "yes" ? "radiator-heat" : "two-pipe-radiators";
  return "radiator-heat";
}

/** Plain-words explainers for the boiler page. Same sources as the System Finder text above. */
export const steamExplainers = {
  onePipe:
    "A boiler turns water into steam, which rises through a single pipe into each radiator while the air inside escapes through the small vent on its side. As the steam gives off its heat it turns back into water and drains down that same pipe to the boiler.",
  twoPipe:
    "Steam enters each radiator through one pipe, and the cooled water leaves through the other, past a small trap, back to the boiler.",
};

export const hotWaterExplainers = {
  radiant:
    "A boiler warms water that is pumped through loops of tubing in or under the floor. The warm floor gives off steady, even heat.",
  baseboard:
    "Boiler-heated water flows through a finned copper tube inside a low cover along the wall. Air warms as it passes over the fins and rises into the room.",
};
