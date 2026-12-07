"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { business } from "@/lib/business";

/** The Google map loads only when asked for: no third-party requests until the tap. */
export function MapEmbed() {
  const [show, setShow] = useState(false);
  if (show) {
    return (
      <iframe
        src={business.links.mapEmbed}
        title={`Map of ${business.address.full}`}
        width={600}
        height={340}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[340px] w-full rounded-[14px] border border-border"
      />
    );
  }
  return (
    <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
      <div className="flex items-start gap-3">
        <MapPin size={20} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-muted" />
        <p className="text-ink">
          {business.address.street}
          <br />
          <span className="text-muted">{business.address.line2}</span>
        </p>
      </div>
      <button type="button" onClick={() => setShow(true)} className="btn btn-ghost min-h-12 px-5">
        Show map
      </button>
    </div>
  );
}
