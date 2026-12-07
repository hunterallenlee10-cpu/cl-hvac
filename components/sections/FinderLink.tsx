import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RadiatorArt } from "@/components/icons/systems";

/** A way into the System Finder on the home page. */
export function FinderLink() {
  return (
    <section aria-labelledby="finder-link-title" className="pb-16 md:pb-24">
      <div className="container-x">
        <div className="on-dark grid items-center gap-8 rounded-[20px] bg-navy p-6 text-paper md:grid-cols-[1fr_240px] md:p-12">
          <div>
            <p className="label">System Finder</p>
            <h2 id="finder-link-title" className="mt-4 text-h2 text-paper">
              Not sure what heats your home?
            </h2>
            <p className="mt-3 text-navy-200">Tap what you see in your rooms. We will tell you what system you likely have.</p>
            <Link href="/#system-finder" className="link mt-4 inline-flex min-h-11 items-center gap-1.5">
              Find your heating system <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
          <RadiatorArt className="h-auto w-full max-w-[240px] text-brass [--art-accent:var(--color-aqua)]" />
        </div>
      </div>
    </section>
  );
}
