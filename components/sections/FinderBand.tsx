import { SystemFinder } from "@/components/SystemFinder/SystemFinder";

/** The show-stopper: a full-width navy band. Nobody else helps a homeowner identify their heating system. */
export function FinderBand() {
  return (
    <section id="system-finder" aria-labelledby="finder-title" className="on-dark bg-navy text-paper">
      <div className="container-x section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label">System Finder</p>
            <h2 id="finder-title" className="mt-4 text-h1 text-paper">
              What heats your home?
            </h2>
          </div>
          <p className="text-lead text-navy-200 lg:col-span-5">
            Tap what you see in your rooms. We will tell you what system you likely have, and what to ask us about it.
          </p>
        </div>
        <SystemFinder />
      </div>
    </section>
  );
}
