"use client";

import { useEffect, useId, useRef } from "react";
import { ServiceRequestForm } from "./ServiceRequestForm";
import type { Prefill } from "./options";

type Props = { open: boolean; prefill?: Prefill; onClose: () => void };

// Native modal <dialog>: the page behind is inert (focus stays inside), Esc closes it,
// body scroll is locked while open, and focus goes back to the button that opened it.
export default function ServiceRequestDialog({ open, prefill, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    if (!open) document.documentElement.style.overflow = "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-0 h-dvh max-h-dvh w-full max-w-none bg-transparent p-0 backdrop:bg-navy/60 backdrop:backdrop-blur-[2px] sm:m-auto sm:h-auto sm:max-h-[min(860px,92dvh)] sm:max-w-[620px]"
    >
      <div className="card flex h-full max-h-dvh flex-col overflow-hidden rounded-none sm:max-h-[min(860px,92dvh)] sm:rounded-[18px]">
        <ServiceRequestForm prefill={prefill} variant="modal" onClose={onClose} titleId={titleId} />
      </div>
    </dialog>
  );
}
