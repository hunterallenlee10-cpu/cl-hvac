"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, MessageSquareText, Phone, X } from "lucide-react";
import { business, smsHref, SMS_GREETING } from "@/lib/business";
import { navLinks } from "@/lib/nav";
import { useServiceRequest } from "./ServiceRequest/Provider";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const { open: openRequest } = useServiceRequest();

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-11 place-items-center rounded-full text-ink hover:bg-navy-100 min-[1360px]:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu size={24} strokeWidth={1.75} aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-navy p-0 text-paper backdrop:bg-navy"
      >
        <div className="flex h-full flex-col">
          <div className="container-x flex h-[68px] items-center justify-between md:h-[76px]">
            <span className="font-display text-[1.375rem] font-semibold">{business.shortName}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full hover:bg-navy-800"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pt-4">
            <ul className="divide-y divide-navy-700 border-y border-navy-700">
              <li>
                <Link href="/" className="flex min-h-16 items-center font-display text-h3 text-paper no-underline">
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex min-h-16 items-center font-display text-h3 text-paper no-underline aria-[current=page]:text-aqua"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 py-8">
              <a href={business.phone.tel} className="btn btn-primary w-full">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              <a href={smsHref(SMS_GREETING)} className="btn btn-ghost w-full">
                <MessageSquareText size={18} strokeWidth={1.75} aria-hidden /> Text us
              </a>
              <button
                type="button"
                className="btn btn-ghost w-full"
                onClick={() => {
                  setOpen(false);
                  openRequest();
                }}
              >
                Request service
              </button>
              <p className="pt-2 text-label text-navy-300">{business.hours.medium}</p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
