"use client";

import { useServiceRequest } from "./Provider";
import type { Prefill } from "./options";

type Props = {
  children: React.ReactNode;
  className?: string;
  prefill?: Prefill;
  "aria-label"?: string;
};

/** Anything that opens the Service Request is a <button>, never a link. */
export function RequestButton({ children, className, prefill, ...rest }: Props) {
  const { open } = useServiceRequest();
  return (
    <button type="button" className={className} onClick={() => open(prefill)} aria-haspopup="dialog" {...rest}>
      {children}
    </button>
  );
}
