// Line illustrations for the System Finder and service pages.
// Same 1.75px stroke as the brand icons. Main lines use currentColor; accents use --art-accent.
import type { ReactNode } from "react";

type ArtProps = { className?: string; title?: string; width?: number; height?: number };

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
  pathLength: 1,
  className: "draw",
};
const a = { ...s, stroke: "var(--art-accent, currentColor)" };

function Art({ children, className, title, width = 160, height = 120 }: ArtProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 120"
      width={width}
      height={height}
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

function radiatorColumns(x0: number, n: number, top = 34, bottom = 90, w = 12, gap = 4) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (w + gap);
    d += `M${x} ${bottom}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bottom}`;
  }
  return d;
}

/** Cast-iron radiator, the step 1 card */
export function RadiatorArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d={radiatorColumns(28, 7)} {...s} />
      <path d="M24 90H140M30 90v8M134 90v8" {...s} />
      <path d="M8 104H152" {...s} />
      <path d="M14 98v-14h10M10 84h8" {...a} />
    </Art>
  );
}

/** One pipe in, air vent on the side */
export function OnePipeArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d={radiatorColumns(30, 6)} {...s} />
      <path d="M26 90H128M32 90v8M122 90v8" {...s} />
      <path d="M8 104H152" {...s} />
      <path d="M30 84H18v20" {...a} />
      <path d="M14 78h8M18 78v6" {...a} />
      <path d="M126 50h8v-6h6v14h-6v-8" {...a} />
      <path d="M144 40c4-3 4-7 0-10M148 44c6-5 6-12 0-17" {...a} />
    </Art>
  );
}

/** Supply in at the top, return out at the bottom */
export function TwoPipeArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d={radiatorColumns(36, 6)} {...s} />
      <path d="M32 90H134M38 90v8M128 90v8" {...s} />
      <path d="M8 104H152" {...s} />
      <path d="M36 44H16v60" {...a} />
      <path d="M10 38h10M16 38v6" {...a} />
      <path d="M130 84h10v20" {...a} />
      <circle cx="140" cy="80" r="4" {...a} />
    </Art>
  );
}

/** The small air vent on the side of a radiator, hissing */
export function AirVentArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d={radiatorColumns(18, 4, 30, 96, 14, 4)} {...s} />
      <path d="M90 58h14" {...s} />
      <path d="M104 46h18v24h-18zM108 46v-6h10v6" {...a} />
      <path d="M128 40c5-4 5-10 0-14M134 46c8-7 8-18 0-25M140 52c11-10 11-26 0-36" {...a} />
    </Art>
  );
}

export function BaseboardArt(p: ArtProps) {
  let fins = "";
  for (let x = 22; x <= 138; x += 6) fins += `M${x} 74v14`;
  return (
    <Art {...p}>
      <path d="M8 104H152M8 20V104" {...s} />
      <path d="M14 66h132v26H14z" {...s} />
      <path d={fins} {...a} />
      <path d="M40 54c-4-5 4-8 0-14M80 54c-4-5 4-8 0-14M120 54c-4-5 4-8 0-14" {...a} />
    </Art>
  );
}

export function FloorVentArt(p: ArtProps) {
  let slats = "";
  for (let y = 80; y <= 96; y += 4) slats += `M46 ${y}H114`;
  return (
    <Art {...p}>
      <path d="M4 104H156M4 74H156" {...s} opacity={0.5} />
      <path d="M40 76h80v24H40z" {...s} />
      <path d={slats} {...s} />
      <path d="M56 64c-5-6 5-10 0-18M80 64c-5-6 5-10 0-18M104 64c-5-6 5-10 0-18" {...a} />
    </Art>
  );
}

export function WarmFloorArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d="M4 70H156M4 78H156M36 70v8M76 70v8M116 70v8" {...s} />
      <path d="M12 88h128a5 5 0 0 1 0 10H20a5 5 0 0 0 0 10h128" {...a} />
      <path d="M40 58c-4-5 4-8 0-14M80 58c-4-5 4-8 0-14M120 58c-4-5 4-8 0-14" {...a} />
    </Art>
  );
}

export function TanklessArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d="M56 12h48a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" {...s} />
      <path d="M66 28h28v12H66z" {...s} />
      <path d="M70 52h20M70 60h20" {...s} opacity={0.5} />
      <path d="M64 88v24M80 88v24M96 88v24" {...a} />
      <path d="M128 70c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" {...a} />
    </Art>
  );
}

export function BoilerArt(p: ArtProps) {
  return (
    <Art {...p}>
      <path d="M48 26h64v74H48z" {...s} />
      <path d="M60 40h40v20H60z" {...s} />
      <circle cx="80" cy="78" r="8" {...a} />
      <path d="M80 78l4-4" {...a} />
      <path d="M62 26V10h-24M98 26V10h24M8 104H152" {...s} />
    </Art>
  );
}

export const systemArt = {
  radiator: RadiatorArt,
  onePipe: OnePipeArt,
  twoPipe: TwoPipeArt,
  airVent: AirVentArt,
  baseboard: BaseboardArt,
  floorVent: FloorVentArt,
  warmFloor: WarmFloorArt,
  tankless: TanklessArt,
  boiler: BoilerArt,
};
export type ArtKey = keyof typeof systemArt;
