import { business } from "@/lib/business";

const steps = [
  { n: "1", title: "Call or text the office.", body: `${business.phone.display}, ${business.hours.short}.` },
  { n: "2", title: "We come out and look.", body: "Steam, hot water, forced air, tankless or plumbing. We see it for ourselves." },
  { n: "3", title: "You get a free estimate before any work.", body: "You know what we will do before we do it." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section-y">
      <div className="container-x">
        <p className="label">How it works</p>
        <h2 id="how-title" className="mt-4 text-h2">
          How a visit works.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.n} className="reveal border-t border-ink pt-6">
              <span className="font-display text-[3.5rem] leading-none font-medium text-ink tabular">{s.n}</span>
              <h3 className="mt-5 text-h3">{s.title}</h3>
              <p className="mt-2 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
