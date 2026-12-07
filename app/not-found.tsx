import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { SnowflakeIcon } from "@/components/icons/brand";

export const metadata: Metadata = {
  title: { absolute: "Page not found | C.L. Hibbard" },
  description: "That page is not here. Call C.L. Hibbard in Hyattsville, MD at (301) 864-4646 or go back to the home page.",
};

export default function NotFound() {
  return (
    <section className="container-x section-y">
      <div className="max-w-2xl">
        <SnowflakeIcon size={56} className="text-ink" />
        <p className="label mt-8">Error 404</p>
        <h1 className="mt-4 text-h1">This page went cold.</h1>
        <p className="measure mt-5 text-lead">
          The page you asked for is not here. The office is, {business.hours.short}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={business.phone.tel} className="btn btn-primary">
            <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
          </a>
          <Link href="/" className="btn btn-ghost">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
