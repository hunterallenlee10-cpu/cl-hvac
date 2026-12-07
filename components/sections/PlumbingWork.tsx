import { business } from "@/lib/business";

const repairs = ["Piping", "Waste disposers", "Faucets", "Instant hot equipment"];

const blocks = [
  {
    id: "kitchens-baths",
    title: "Kitchens and baths",
    body: "New kitchen and bathroom plumbing installation, and complete remodeling.",
  },
  {
    id: "sewer-drain",
    title: "Sewer and drain cleaning",
    body: "Sewer and drain cleaning for homes and buildings.",
  },
  {
    id: "residential-commercial",
    title: "Residential and commercial",
    body: `Homes and commercial buildings. ${business.lines.building}`,
  },
];

/** Plumbing page: what the technicians repair, then kitchens and baths, sewer and drain, and building types. */
export function PlumbingWork() {
  return (
    <>
      <section id="repairs" aria-labelledby="repairs-title" className="border-y border-border bg-surface">
        <div className="container-x py-14 md:py-20">
          <h2 id="repairs-title" className="label font-sans">
            Our technicians repair
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {repairs.map((r) => (
              <li key={r} className="border-t border-ink pt-4 font-display text-h2 leading-tight font-medium text-ink">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="More plumbing work" className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {blocks.map((b) => (
            <div key={b.id} id={b.id} className="reveal md:px-10 md:first:pl-0 md:last:pr-0">
              <h2 className="text-h3">{b.title}</h2>
              <p className="mt-3 text-ink">{b.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
