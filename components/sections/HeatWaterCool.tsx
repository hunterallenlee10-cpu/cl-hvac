import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DropIcon, SnowflakeIcon, SunIcon } from "@/components/icons/brand";

const columns = [
  {
    id: "heat",
    Icon: SunIcon,
    color: "text-brass",
    kicker: "Heat",
    title: "Boilers and steam heat.",
    body: "Single-pipe and two-pipe steam, hot water radiators, baseboard and radiant floors. Boiler systems of all kinds.",
    links: [{ href: "/boilers-steam-heat", label: "Boiler and steam heat service" }],
  },
  {
    id: "water",
    Icon: DropIcon,
    color: "text-aqua-deep",
    kicker: "Water",
    title: "Hot water and plumbing.",
    body: "Factory authorized for Takagi, Rinnai and A.O. Smith tankless heaters. Pipes, faucets, drains and new kitchens and baths.",
    links: [
      { href: "/tankless-water-heaters", label: "Tankless water heaters" },
      { href: "/plumbing", label: "Plumbing service" },
    ],
  },
  {
    id: "cool",
    Icon: SnowflakeIcon,
    color: "text-ink",
    kicker: "Cool",
    title: "Heating and air conditioning.",
    body: "We sell, install and repair all brands, and carry Carrier, Trane and Rheem.",
    links: [{ href: "/heating-cooling", label: "Heating and AC service" }],
  },
];

export function HeatWaterCool() {
  return (
    <section aria-labelledby="hwc-title" className="border-y border-border bg-surface">
      <div className="container-x py-16 md:py-20">
        <h2 id="hwc-title" className="label font-sans">
          Heat, Water, Cool. Three trades, one office.
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {columns.map(({ id, Icon, color, kicker, title, body, links }) => (
            <div key={id} id={id} className="reveal md:px-10 md:first:pl-0 md:last:pr-0">
              <Icon size={64} className={color} />
              <p className="mt-6 text-label font-semibold text-muted">{kicker}</p>
              <h3 className="mt-1 text-h3">{title}</h3>
              <p className="mt-3 text-ink">{body}</p>
              <ul className="mt-5 space-y-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link inline-flex min-h-11 items-center gap-1.5">
                      {l.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
