import Link from "next/link";
import { ArrowRight, MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { reviews } from "@/lib/reviews";
import { DropIcon, SnowflakeIcon, SunIcon } from "@/components/icons/brand";
import { RequestButton } from "@/components/ServiceRequest/RequestButton";
import { HeroWindow } from "./HeroWindow";

// Signature motion "Sun, Drop, Snowflake": strokes draw in sequence (400ms each, 150ms apart, from 300ms).
const heroIcons = [
  { Icon: SunIcon, label: "Heat", href: "/boilers-steam-heat", color: "text-brass", delay: 300, name: "Heat: boiler and steam heat service" },
  { Icon: DropIcon, label: "Water", href: "/tankless-water-heaters", color: "text-aqua-deep", delay: 850, name: "Water: tankless water heater service" },
  { Icon: SnowflakeIcon, label: "Cool", href: "/heating-cooling", color: "text-ink", delay: 1400, name: "Cool: heating and AC service" },
];

function HeroIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`draw-on flex flex-wrap items-center gap-x-7 gap-y-3 ${className}`} aria-label="Heat, Water, Cool">
      {heroIcons.map(({ Icon, label, href, color, delay, name }) => (
        <li key={label}>
          <Link
            href={href}
            aria-label={name}
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full pr-2 font-semibold text-ink no-underline"
          >
            <Icon size={36} delay={delay} className={`${color} transition-transform duration-200 group-hover:-translate-y-0.5`} />
            <span className="border-b border-transparent group-hover:border-ink">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_78%_38%,oklch(94%_0.041_80/0.7),transparent_70%)]"
      />
      <div className="container-x relative grid items-center gap-x-10 gap-y-8 pt-6 pb-16 md:pt-14 lg:grid-cols-12 lg:pt-16 lg:pb-28">
        <div className="flex flex-col lg:col-span-6">
          <h1 id="hero-title" className="font-display">
            <span className="label font-sans">Plumber, boiler and HVAC service in Hyattsville, MD</span>
            <span className="mt-4 block text-display font-semibold tracking-[-0.02em] text-ink md:mt-6">
              <span className="block">{business.lines.heroA}</span>
              <span className="block font-medium italic">{business.lines.heroB}</span>
            </span>
          </h1>
          <p className="measure mt-5 text-lead text-ink md:mt-7">
            Charlie Hibbard has spent <strong className="font-semibold">more than 50 years in the trade</strong>. Steam heat, boilers, tankless water heaters,
            plumbing and AC for homes and buildings across Prince George&apos;s, Montgomery and DC.
          </p>

          <HeroIcons className="order-last mt-5 md:order-none md:mt-8" />

          {/* Phones: call first, text beside it */}
          <div className="mt-6 md:hidden" data-hero-cta>
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-[1.4fr_1fr]">
              <a href={business.phone.tel} className="btn btn-primary px-4">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              <a href={smsHref(SMS_GREETING)} className="btn btn-ghost px-4">
                <MessageSquareText size={18} strokeWidth={1.75} aria-hidden /> Text us
              </a>
            </div>
            <RequestButton className="link mt-3 inline-flex min-h-11 items-center gap-1.5">
              Or request service online <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </RequestButton>
          </div>

          {/* Desktop: request service, the number printed large beside it */}
          <div className="mt-9 hidden flex-wrap items-center gap-x-7 gap-y-4 md:flex">
            <RequestButton className="btn btn-primary min-h-14 px-7 text-[1.0625rem]">
              Request service <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
            </RequestButton>
            <a
              href={business.phone.tel}
              className="group inline-flex items-baseline gap-2 font-display text-[2rem] leading-none font-semibold text-ink no-underline tabular"
            >
              <span className="sr-only">Call </span>
              {business.phone.display}
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-label text-muted sm:gap-x-3 md:mt-8">
            <li>
              <a
                href={business.links.google}
                className="font-medium text-ink underline decoration-border decoration-1 underline-offset-4 hover:decoration-ink"
                target="_blank"
                rel="noopener"
              >
                {business.rating.short}
              </a>
            </li>
            <li aria-hidden className="hidden text-border sm:block">
              |
            </li>
            <li>{business.licences.hvac}</li>
            <li aria-hidden className="hidden text-border sm:block">
              |
            </li>
            <li>{business.hours.short}</li>
          </ul>

          {/* Real proof on the first phone screens: one line of a real Google review, word for word. */}
          <figure className="mt-4 text-label md:mt-5">
            <blockquote className="inline font-display text-[1.0625rem] text-ink italic">
              <span aria-hidden className="mr-1 font-display text-[1.5rem] leading-none text-brass not-italic">
                &ldquo;
              </span>
              {reviews.adia.quote.split(". ")[0]}.&rdquo;
            </blockquote>{" "}
            <figcaption className="inline text-muted">
              {reviews.adia.name}, Google review, {reviews.adia.year}
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6">
          <HeroWindow />
        </div>
      </div>
    </section>
  );
}
