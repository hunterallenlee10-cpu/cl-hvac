import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/raw/00-logo-logo-oval-sun-drop-snowflake.png";
import { business } from "@/lib/business";

/** Oval logo mark (never wider than its 482px native size) plus the wordmark set in type. */
export function Wordmark({ dark = false, size = "nav" }: { dark?: boolean; size?: "nav" | "footer" }) {
  const h = size === "nav" ? 40 : 72;
  const w = Math.round((h * 482) / 340);
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-lg no-underline"
      aria-label={`${business.shortName}, home`}
    >
      <Image src={logo} alt="" width={w} height={h} sizes={`${w}px`} className="h-auto shrink-0" style={{ width: w }} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.375rem] font-semibold tracking-[-0.01em] ${dark ? "text-paper" : "text-ink"}`}
        >
          {business.shortName}
        </span>
        <span className={`mt-1 text-[0.75rem] font-medium tracking-[0.01em] whitespace-nowrap max-[400px]:text-[0.6875rem] max-[359px]:hidden ${dark ? "text-navy-300" : "text-muted"}`}>
          {business.tagline}
        </span>
      </span>
    </Link>
  );
}
