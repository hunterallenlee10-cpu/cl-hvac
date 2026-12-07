import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RadiatorArt } from "@/components/icons/systems";

const verbs = [
  { id: "sell", title: "Sell", body: "Heating and AC equipment from Carrier, Trane, Rheem and Ruud." },
  { id: "install", title: "Install", body: "New heating and air conditioning systems." },
  { id: "replace", title: "Replace", body: "Old systems swapped out, after a free estimate." },
  { id: "repair", title: "Repair", body: "Heating and AC repair on all brands." },
];

/** Heating and AC page: sell, install, replace, repair, and the way to the boiler page for radiator homes. */
export function HvacWork() {
  return (
    <>
      <section id="sell-install-replace-repair" aria-labelledby="verbs-title" className="section-y border-t border-border">
        <div className="container-x">
          <p className="label">Heating and air conditioning</p>
          <h2 id="verbs-title" className="mt-4 text-h2">
            Sell, install, replace, repair.
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {verbs.map((v, i) => (
              <li key={v.id} id={v.id} className="reveal border-t border-ink pt-6">
                <span className="text-label font-semibold text-muted tabular">0{i + 1}</span>
                <h3 className="mt-2 font-display text-h2 font-medium">{v.title}</h3>
                <p className="mt-2 text-ink">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="radiator-homes-title" className="pb-16 md:pb-24">
        <div className="container-x">
          <div className="on-dark grid items-center gap-8 rounded-[20px] bg-navy p-6 text-paper md:grid-cols-[220px_1fr] md:p-10">
            <RadiatorArt className="h-auto w-full max-w-[220px] text-brass [--art-accent:var(--color-aqua)]" />
            <div>
              <h2 id="radiator-homes-title" className="text-h2 text-paper">
                Radiators or a boiler at home?
              </h2>
              <p className="mt-3 text-navy-200">
                Radiators run on steam or hot water from a boiler, and boilers are what we know best.
              </p>
              <Link href="/boilers-steam-heat" className="link mt-4 inline-flex min-h-11 items-center gap-1.5">
                Boiler and steam heat repair <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
