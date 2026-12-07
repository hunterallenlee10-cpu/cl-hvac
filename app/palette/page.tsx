import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IS_LIVE } from "@/lib/site";
import { HeroWindow } from "@/components/sections/HeroWindow";
import { DropIcon, SnowflakeIcon, SunIcon } from "@/components/icons/brand";

// Palette board: demo mode only. Excluded from the sitemap, 404 in live mode.
export const metadata: Metadata = {
  title: { absolute: "Palette board | C.L. Hibbard concept" },
  robots: { index: false, follow: false },
};

const swatches = [
  ["paper", "#F5F1E8", "bg-paper", "Page background, about 60%"],
  ["surface", "#FFFDF8", "bg-surface", "Cards, builder, FAQ"],
  ["ink", "#13213F", "bg-ink", "Body and headings"],
  ["muted", "#55607A", "bg-muted", "Captions, meta lines"],
  ["border", "#DDD5C4", "bg-border", "1px lines (decorative)"],
  ["navy", "#0B1633", "bg-navy", "Dark bands, window frame, footer"],
  ["aqua", "#2EC1A7", "bg-aqua", "Primary button, active states"],
  ["aqua-deep", "#0E7C6B", "bg-aqua-deep", "Links and focus on paper"],
  ["brass", "#E2A93B", "bg-brass", "Heat icon, hairlines. Never text on paper"],
  ["success", "#1E7A46", "bg-success", "Builder validation"],
  ["error", "#B3261E", "bg-error", "Builder validation"],
] as const;

const scales = ["aqua", "navy", "brass"] as const;
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
const scaleClass: Record<string, string> = {
  "aqua-50": "bg-aqua-50", "aqua-100": "bg-aqua-100", "aqua-200": "bg-aqua-200", "aqua-300": "bg-aqua-300", "aqua-400": "bg-aqua-400",
  "aqua-500": "bg-aqua-500", "aqua-600": "bg-aqua-600", "aqua-700": "bg-aqua-700", "aqua-800": "bg-aqua-800", "aqua-900": "bg-aqua-900",
  "navy-50": "bg-navy-50", "navy-100": "bg-navy-100", "navy-200": "bg-navy-200", "navy-300": "bg-navy-300", "navy-400": "bg-navy-400",
  "navy-500": "bg-navy-500", "navy-600": "bg-navy-600", "navy-700": "bg-navy-700", "navy-800": "bg-navy-800", "navy-900": "bg-navy-900",
  "brass-50": "bg-brass-50", "brass-100": "bg-brass-100", "brass-200": "bg-brass-200", "brass-300": "bg-brass-300", "brass-400": "bg-brass-400",
  "brass-500": "bg-brass-500", "brass-600": "bg-brass-600", "brass-700": "bg-brass-700", "brass-800": "bg-brass-800", "brass-900": "bg-brass-900",
};

export default function PalettePage() {
  if (IS_LIVE) notFound();
  return (
    <div className="container-x section-y">
      <h1 className="text-h1">Enamel and Brass palette</h1>
      <p className="measure mt-4 text-lead text-muted">Every token with its name. Built from the logo: navy oval, aqua drop, gold sun.</p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {swatches.map(([name, hex, cls, use]) => (
          <div key={name} className="card overflow-hidden">
            <div className={`h-24 ${cls} border-b border-border`} />
            <div className="p-4">
              <p className="font-semibold">{name}</p>
              <p className="text-label text-muted tabular">{hex}</p>
              <p className="mt-1 text-label text-muted">{use}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-3">
        {scales.map((sc) => (
          <div key={sc} className="grid grid-cols-10 overflow-hidden rounded-xl border border-border">
            {steps.map((st) => (
              <div key={st} className={`h-14 ${scaleClass[`${sc}-${st}`]}`} title={`${sc}-${st}`} />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="label">Section label beside a brass hairline</p>
          <h2 className="text-h2">The same standard on every job.</h2>
          <p className="measure">
            Owner Charlie Hibbard has more than 50 years of experience and personally trains every staff member. Our
            customer base is full of repeat clients and referrals. <Link href="/contact" className="link">Contact the office</Link>.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary">Request service</button>
            <button type="button" className="btn btn-ghost">Text us</button>
          </div>
          <div className="card p-6">
            <p className="font-display text-h3 font-semibold">An enamel card</p>
            <p className="mt-2 text-muted">Surface fill, 1px border, 14px radius, inner highlight, long navy shadow.</p>
          </div>
          <div className="on-dark flex items-center gap-6 rounded-2xl bg-navy p-6 text-paper">
            <SunIcon size={48} className="text-brass" />
            <DropIcon size={48} className="text-aqua" />
            <SnowflakeIcon size={48} className="text-paper" />
            <Link href="/contact" className="link">A link on navy</Link>
          </div>
        </div>
        <HeroWindow />
      </div>
    </div>
  );
}
