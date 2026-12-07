import { MessageSquareText, Phone } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { RequestButton } from "./ServiceRequest/RequestButton";

/** Phones only: [Call] [Text] [Request]. html has matching scroll-padding-bottom so focus is never hidden. */
export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_oklch(20.9%_0.059_265.9/0.35)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-2">
        <a href={business.phone.tel} className="btn btn-primary min-h-12 px-3 text-[0.9375rem]">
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
