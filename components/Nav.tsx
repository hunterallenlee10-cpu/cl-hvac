import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { navLinks } from "@/lib/nav";
import { Wordmark } from "./Wordmark";
import { RequestButton } from "./ServiceRequest/RequestButton";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-paper/90 backdrop-blur-md supports-[backdrop-filter]:bg-paper/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[68px] max-w-[1400px] items-center justify-between gap-6 md:h-[76px]">
        <Wordmark />
        <nav aria-label="Main" className="hidden min-[1360px]:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap text-ink no-underline transition-colors hover:bg-navy-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <a
            href={business.phone.tel}
            className="hidden items-center gap-2 rounded-full px-2 py-2 font-semibold whitespace-nowrap text-ink no-underline tabular md:inline-flex"
          >
            <Phone size={18} strokeWidth={1.75} aria-hidden className="text-aqua-deep" />
            {business.phone.display}
          </a>
          <RequestButton className="btn btn-primary hidden min-h-11 px-5 md:inline-flex">Request service</RequestButton>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
