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
    <button
      type="button"
      onClick={() => setShow(true)}
      className="flex h-[200px] w-full flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-navy-400 bg-paper text-ink transition-colors hover:border-ink"
    >
      <MapPin size={24} strokeWidth={1.75} aria-hidden />
      <span className="font-semibold">Show map</span>
      <span className="text-label text-muted">Loads Google Maps</span>
    </button>
  );
}
