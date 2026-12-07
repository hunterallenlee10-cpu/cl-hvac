import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { RequestButton } from "@/components/ServiceRequest/RequestButton";
import type { Prefill } from "@/components/ServiceRequest/options";

export type Crumb = { name: string; path: string };

export function Breadcrumb({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-label ${dark ? "text-navy-200" : "text-muted"}`}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="inline-flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`font-medium ${dark ? "text-paper" : "text-ink"}`}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="crumb inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {c.name}
                  </Link>
                  <ChevronRight size={14} strokeWidth={1.75} aria-hidden className="opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Inner page header: breadcrumb, the h1, one lead paragraph, Call and Request.
 * `tone="navy"` for pages without a photo (line art on navy); otherwise a paper header with a contained visual.
 */
export function ServiceHeader({
  crumbs,
  h1,
  lead,
  prefill,
  visual,
  tone = "paper",
}: {
  crumbs: Crumb[];
  h1: string;
  lead: ReactNode;
  prefill?: Prefill;
  visual?: ReactNode;
  tone?: "paper" | "navy";
}) {
  const dark = tone === "navy";
  return (
    <section aria-labelledby="page-title" className={dark ? "on-dark bg-navy text-paper" : "border-b border-border"}>
      <div className="container-x grid items-center gap-x-12 gap-y-10 pt-4 pb-14 md:pt-8 md:pb-20 lg:grid-cols-2 lg:pb-24">
        <div className={visual ? "" : "lg:col-span-2"}>
          <Breadcrumb items={crumbs} dark={dark} />
          <h1 id="page-title" className={`mt-6 max-w-[16ch] text-h1 font-semibold tracking-[-0.015em] md:mt-10 ${dark ? "text-paper" : "text-ink"}`}>
            {h1}
          </h1>
          <p className={`measure mt-5 text-lead md:mt-6 ${dark ? "text-navy-200" : "text-ink"}`}>{lead}</p>

          {/* Phones: call first, text beside it. The sticky bar waits until these scroll away. */}
          <div className="mt-8" data-hero-cta>
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-[1.4fr_1fr] md:hidden">
              <a href={business.phone.tel} className="btn btn-primary px-4">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              <a href={smsHref(SMS_GREETING)} className="btn btn-ghost px-4">
                <MessageSquareText size={18} strokeWidth={1.75} aria-hidden /> Text us
              </a>
            </div>
            <RequestButton prefill={prefill} className="link mt-3 inline-flex min-h-11 items-center gap-1.5 md:hidden">
              Or request service online <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </RequestButton>

            <div className="hidden flex-wrap items-center gap-3 md:flex">
              <a href={business.phone.tel} className="btn btn-primary min-h-14 px-7">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              <RequestButton prefill={prefill} className="btn btn-ghost min-h-14 px-7">
                Request service <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
              </RequestButton>
            </div>
          </div>
          <ul className={`mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-label sm:gap-x-3 ${dark ? "text-navy-300" : "text-muted"}`}>
            <li>
              <a
                href={business.links.google}
                className={`font-medium underline decoration-1 underline-offset-4 ${
                  dark ? "text-paper decoration-navy-400 hover:decoration-paper" : "text-ink decoration-border hover:decoration-ink"
                }`}
                target="_blank"
                rel="noopener"
              >
                {business.rating.short}
              </a>
            </li>
            <li aria-hidden className={`hidden sm:block ${dark ? "text-navy-600" : "text-border"}`}>
              |
            </li>
            <li>{business.licences.hvac}</li>
            <li aria-hidden className={`hidden sm:block ${dark ? "text-navy-600" : "text-border"}`}>
              |
            </li>
            <li>{business.hours.short}. Free estimates.</li>
          </ul>
        </div>
        {visual ? <div>{visual}</div> : null}
      </div>
    </section>
  );
}
