import { Camera } from "lucide-react";

/** A clean, labelled stand-in for a real photo Charlie has not supplied yet. Never a generated person or truck. */
export function PlaceholderPhoto({ label, className = "" }: { label: string; className?: string }) {
  return (
    // TODO: swap for the owner's real photo
    <div role="img" aria-label={`Placeholder for a real photo. ${label}`} className={`placeholder p-8 ${className}`}>
      <div className="flex max-w-[26ch] flex-col items-center gap-4">
        <span className="grid size-14 place-items-center rounded-full border border-border bg-paper text-muted">
          <Camera size={24} strokeWidth={1.75} aria-hidden />
        </span>
        <p className="text-label font-semibold text-ink">{label}</p>
        <p className="text-label text-muted">Real photo to come. No stock, no stand-ins.</p>
      </div>
    </div>
  );
}
