"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { RequestButton } from "./ServiceRequest/RequestButton";

/**
 * Phones only: [Call] [Text] [Request]. Waits until the page's own call buttons ([data-hero-cta])
 * have scrolled away, so the same three actions never show twice. html has matching
 * scroll-padding-bottom so the bar never covers the focused element.
 */
export function StickyBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.querySelector("[data-hero-cta]");
    if (!el) {
      const t = window.setTimeout(() => setShow(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      data-sticky-bar
      inert={!show}
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_oklch(20.9%_0.059_265.9/0.35)] backdrop-blur-md transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-2">
        <a href={business.phone.tel} className="btn btn-primary min-h-12 px-3 text-[0.9375rem]" aria-label={`Call ${business.phone.display}`}>
          <Phone size={18} strokeWidth={1.75} aria-hidden /> Call
        </a>
        <a href={smsHref(SMS_GREETING)} className="btn btn-ghost min-h-12 px-3 text-[0.9375rem]">
          <MessageSquareText size={18} strokeWidth={1.75} aria-hidden /> Text
        </a>
        <RequestButton className="btn btn-ghost min-h-12 px-3 text-[0.9375rem]">Request</RequestButton>
      </div>
    </div>
  );
}
