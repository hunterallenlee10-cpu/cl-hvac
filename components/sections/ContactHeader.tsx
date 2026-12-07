import { Mail, MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { Breadcrumb, type Crumb } from "./ServiceHeader";

/** /contact header: the h1 and three ways to reach the office. */
export function ContactHeader({ crumbs }: { crumbs: Crumb[] }) {
  const tiles = [
    {
      id: "call",
      href: business.phone.tel,
      Icon: Phone,
      title: "Call",
      value: business.phone.display,
      note: business.hours.medium,
      primary: true,
    },
    {
      id: "text",
      href: smsHref(SMS_GREETING),
      Icon: MessageSquareText,
      title: "Text",
      value: business.phone.display,
      // DRAFT: confirm the office line takes texts
      note: "The same number takes texts.",
    },
    {
      id: "email",
      href: `mailto:${business.email}`,
      Icon: Mail,
      title: "Email",
      value: business.email,
      note: "Questions and free estimates.",
    },
  ];
  return (
    <section aria-labelledby="page-title" className="border-b border-border">
      <div className="container-x pt-4 pb-14 md:pt-8 md:pb-20">
        <Breadcrumb items={crumbs} />
        <h1 id="page-title" className="mt-6 max-w-[18ch] text-h1 font-semibold tracking-[-0.015em] text-ink md:mt-10">
          Contact C.L. Hibbard in Hyattsville, MD
        </h1>
        <p className="measure mt-5 text-lead text-ink md:mt-6">
          Call, text or email the office, or send a service request below. Estimates are free.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-4" data-hero-cta>
          {tiles.map(({ id, href, Icon, title, value, note, primary }) => (
            <li key={id} className={id === "email" ? "col-span-2 md:col-span-1" : ""}>
              <a
                href={href}
                className={`group flex h-full items-start gap-4 rounded-[14px] border p-4 no-underline md:p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 md:p-6 ${
                  primary ? "border-aqua bg-aqua text-ink shadow-[var(--shadow-lift)]" : "card text-ink hover:shadow-[var(--shadow-lift)]"
                }`}
              >
                <span
                  className={`hidden size-11 shrink-0 place-items-center rounded-full md:grid ${primary ? "bg-ink/10" : "bg-paper"}`}
                >
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-label font-semibold">{title}</span>
                  <span className="mt-0.5 block font-display text-[1.125rem] leading-tight font-semibold break-words min-[400px]:text-[1.25rem] md:text-h3">{value}</span>
                  <span className={`mt-1 hidden text-label md:block ${primary ? "text-ink" : "text-muted"}`}>{note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
