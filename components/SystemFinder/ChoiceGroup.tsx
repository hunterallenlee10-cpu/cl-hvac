"use client";

import { useRef, useState } from "react";
import type { ComponentType } from "react";

type Option = { id: string; label: string; Art?: ComponentType<{ className?: string }> };

type Props = {
  labelledBy: string;
  options: Option[];
  value?: string;
  onChoose: (id: string) => void;
  columns: string;
};

/**
 * A radiogroup of large buttons. Arrow keys move focus (roving tabindex), Enter or Space chooses.
 * The chosen card lifts and the others fade, then the finder moves on.
 */
export function ChoiceGroup({ labelledBy, options, value, onChoose, columns }: Props) {
  const [picked, setPicked] = useState<string | undefined>();
  const [focusIdx, setFocusIdx] = useState(() => Math.max(0, options.findIndex((o) => o.id === value)));
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (id: string) => {
    if (picked) return;
    setPicked(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => onChoose(id), reduce ? 0 : 280);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = options.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setFocusIdx(next);
      refs.current[next]?.focus();
    }
  };

  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className={`mt-6 grid gap-3 md:gap-4 ${columns}`}>
      {options.map((o, i) => {
        const checked = (picked ?? value) === o.id;
        const faded = picked && picked !== o.id;
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={i === focusIdx ? 0 : -1}
            onClick={() => choose(o.id)}
            onKeyDown={(e) => onKey(e, i)}
            onFocus={() => setFocusIdx(i)}
            className={`finder-card group flex min-h-14 flex-col items-center justify-center gap-3 rounded-2xl border px-3 py-4 text-center font-semibold text-paper hover:-translate-y-0.5 hover:border-navy-400 focus-visible:outline-aqua ${
              o.Art ? "md:px-5 md:py-6" : ""
            } ${checked ? "-translate-y-1.5 border-aqua bg-navy-700 shadow-[0_18px_40px_-18px_oklch(73%_0.125_177.5/0.45)]" : "border-navy-700 bg-navy-800"} ${
              faded ? "opacity-30" : ""
            }`}
          >
            {o.Art ? (
              <span className="block w-full text-brass [--art-accent:var(--color-aqua)]">
                <o.Art className="mx-auto h-auto w-full max-w-[180px]" />
              </span>
            ) : null}
            <span className="text-[1.0625rem] leading-snug">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
