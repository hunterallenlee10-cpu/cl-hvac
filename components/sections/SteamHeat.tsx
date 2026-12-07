import { BaseboardArt, OnePipeArt, TwoPipeArt, WarmFloorArt } from "@/components/icons/systems";
import { hotWaterExplainers, steamExplainers } from "@/lib/systems";

const steam = [
  { id: "single-pipe", title: "Single-pipe steam", body: steamExplainers.onePipe, Art: OnePipeArt },
  { id: "two-pipe", title: "Two-pipe steam", body: steamExplainers.twoPipe, Art: TwoPipeArt },
];

/** Boiler page: steam heat and hot water heat in plain words. Wording sourced in lib/systems.ts. */
export function SteamHeat() {
  return (
    <>
      <section id="steam-heat" aria-labelledby="steam-title" className="section-y border-t border-border bg-surface">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label">Steam heat</p>
              <h2 id="steam-title" className="mt-4 text-h2">
                Single pipe and two pipe, in plain words.
              </h2>
            </div>
            <p className="text-ink lg:col-span-5">
              Steam heat comes in two layouts. We service both, and the boilers behind them.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {steam.map(({ id, title, body, Art }) => (
              <article key={id} id={id} className="card reveal grid gap-6 p-6 md:p-8">
                <div className="flex h-52 items-center justify-center rounded-xl bg-paper p-5 text-ink [--art-accent:var(--color-aqua-deep)] md:h-60">
                  <Art className="h-full w-auto max-w-full" />
                </div>
                <div>
                  <h3 className="text-h3">{title}</h3>
                  <p className="mt-3 text-ink">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hot-water-heat" aria-labelledby="hot-water-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label">Hot water heat</p>
            <h2 id="hot-water-title" className="mt-4 text-h2">
              Hot water systems.
            </h2>
            <p className="mt-5 text-ink">
              Radiant in-floor heating, baseboard radiators and hot water coils, all fed by a boiler.
            </p>
            <p className="mt-8 border-t border-border pt-6">
              <span className="block font-display text-[clamp(3.5rem,8vw,5.5rem)] leading-none font-medium text-ink tabular">98%</span>
              <span className="mt-3 block text-muted">
                Hot water systems with an &ldquo;efficiency rating of up to 98%&rdquo;.
              </span>
            </p>
          </div>
          <div className="grid gap-8 lg:col-span-7">
            {[
              { id: "radiant-floor", title: "Radiant in-floor heating", body: hotWaterExplainers.radiant, Art: WarmFloorArt },
              { id: "baseboard", title: "Baseboard radiators", body: hotWaterExplainers.baseboard, Art: BaseboardArt },
            ].map(({ id, title, body, Art }) => (
              <div key={id} id={id} className="reveal grid items-center gap-6 border-t border-border pt-8 sm:grid-cols-[180px_1fr]">
                <Art className="h-auto w-full max-w-[180px] text-ink [--art-accent:var(--color-aqua-deep)]" />
                <div>
                  <h3 className="text-h3">{title}</h3>
                  <p className="mt-2 text-ink">{body}</p>
                </div>
              </div>
            ))}
            <div id="coils" className="border-t border-border pt-8">
              <h3 className="text-h3">Hot water coils</h3>
              <p className="mt-2 text-ink">Part of the hot water systems we work on, with radiant floors and baseboard.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
