import { business } from "@/lib/business";

/** His warranty line, word for word. */
export function WarrantyNote() {
  return (
    <section aria-labelledby="warranty-title" className="pb-16 md:pb-24">
      <div className="container-x">
        <div className="card grid gap-4 p-6 md:grid-cols-12 md:items-center md:p-10">
          <h2 id="warranty-title" className="font-display text-h3 font-semibold md:col-span-4">
            Warranty
          </h2>
          <p className="text-lead text-ink md:col-span-8">{business.warranty}</p>
        </div>
      </div>
    </section>
  );
}
