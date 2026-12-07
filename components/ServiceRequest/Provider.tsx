"use client";

import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Prefill } from "./options";

// The dialog (and the whole form) loads the first time someone asks for it.
const ServiceRequestDialog = lazy(() => import("./ServiceRequestDialog"));

type Ctx = { open: (prefill?: Prefill) => void };
const RequestContext = createContext<Ctx>({ open: () => {} });

export function useServiceRequest() {
  return useContext(RequestContext);
}

export function ServiceRequestProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill | undefined>();
  const [session, setSession] = useState(0);
  const opener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  const open = useCallback((p?: Prefill) => {
    opener.current = (document.activeElement as HTMLElement) ?? null;
    setPrefill(p);
    setSession((n) => n + 1);
    setMounted(true);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    const el = opener.current;
    if (el && document.contains(el)) requestAnimationFrame(() => el.focus());
  }, []);

  // Routes stay mounted (Cache Components), so close on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsOpen(false);
  }

  const value = useMemo(() => ({ open }), [open]);

  return (
    <RequestContext.Provider value={value}>
      {children}
      {mounted ? (
        <Suspense fallback={null}>
          <ServiceRequestDialog key={session} open={isOpen} prefill={prefill} onClose={close} />
        </Suspense>
      ) : null}
    </RequestContext.Provider>
  );
}
