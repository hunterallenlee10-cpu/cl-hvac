import { SystemFinder } from "@/components/SystemFinder/SystemFinder";

/** The System Finder in a compact navy band, for the boiler page. */
export function FinderCompact() {
  return (
    <section id="system-finder" aria-labelledby="finder-title" className="on-dark bg-navy text-paper">
      <div className="container-x section-y grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label">System Finder</p>
          <h2 id="finder-title" className="mt-4 text-h2 text-paper">
            Not sure which you have?
          </h2>
          <p className="mt-5 text-navy-200">
            Tap what you see in your rooms. We will tell you what system you likely have, and what to ask us about it.
          </p>
        </div>
        <div className="lg:col-span-8">
          <SystemFinder compact />
        </div>
      </div>
    </section>
  );
}
