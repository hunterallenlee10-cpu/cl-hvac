import Image from "next/image";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { RequestButton } from "@/components/ServiceRequest/RequestButton";
import type { Prefill } from "@/components/ServiceRequest/options";
// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.
import frost from "@/public/media/generated/gen-04-frost-on-window-warm-light.jpg";

export function FinalCall({ photo = true, prefill }: { photo?: boolean; prefill?: Prefill }) {
  return (
    <section aria-labelledby="final-title" className="pb-16 md:pb-24">
      <div className="container-x">
        <div className="on-dark relative mx-auto max-w-[1344px] overflow-hidden rounded-[20px] bg-navy">
          {photo ? (
            <>
              {/* AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it. */}
              <Image
                src={frost}
                alt=""
                width={1344}
                height={752}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-navy/[0.78]" />
            </>
          ) : null}
          <div className="relative px-6 py-16 text-center md:px-12 md:py-24">
            <h2 id="final-title" className="mx-auto max-w-[18ch] text-h1 text-paper">
              Cold house? Call the boiler people.
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-lead text-navy-200">
              {business.hours.long} Free estimates.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={business.phone.tel} className="btn btn-primary min-h-14 px-7">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              <RequestButton prefill={prefill} className="btn btn-ghost min-h-14 px-7">
                Request service
              </RequestButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
