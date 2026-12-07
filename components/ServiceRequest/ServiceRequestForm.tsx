"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MessageSquareText, Phone, X } from "lucide-react";
import { business, mailtoHref, smsHref } from "@/lib/business";
import {
  bestTimes,
  buildMessage,
  categories,
  categoryLabel,
  emptyState,
  issues,
  phoneDigits,
  towns,
  type CategoryId,
  type Prefill,
  type RequestState,
} from "./options";

type Props = {
  prefill?: Prefill;
  variant: "modal" | "inline";
  onClose?: () => void;
  titleId?: string;
};

type Step = 1 | 2 | 3 | 4;
type Sent = null | "sms" | "email" | "copy";

const PHONE_QUERY = "(max-width: 767px), (hover: none) and (pointer: coarse)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useIsPhone = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );

const tile =
  "flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left font-medium transition-colors duration-150";
const tileOff = "border-border bg-surface hover:border-ink";
const tileOn = "border-ink bg-aqua-100 text-ink";

export function ServiceRequestForm({ prefill, variant, onClose, titleId }: Props) {
  const [s, setS] = useState<RequestState>(() => emptyState(prefill));
  const [step, setStep] = useState<Step>(prefill?.category ? 2 : 1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Sent>(null);
  const isPhone = useIsPhone();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, sent]);

  const set = <K extends keyof RequestState>(k: K, v: RequestState[K]) => {
    setS((prev) => ({ ...prev, [k]: v }));
    setErrors((e) => {
      if (!e[k as string]) return e;
      const next = { ...e };
      delete next[k as string];
      return next;
    });
  };

  const message = buildMessage(s);

  function validate(st: Step) {
    const e: Record<string, string> = {};
    if (st === 2) {
      if (!s.issue) e.issue = "Pick the one closest to what is going on.";
      if (!s.town) e.town = "Pick your town, or choose Other.";
      if (s.town === "Other" && !s.townOther.trim()) e.townOther = "Type your town or neighborhood.";
    }
    if (st === 3) {
      if (!s.name.trim()) e.name = "Tell us who to ask for.";
      const d = phoneDigits(s.phone);
      if (!d) e.phone = "We need a phone number to reach you.";
      else if (d.length !== 10) e.phone = "That number looks short. Use 10 digits, like 301 555 0123.";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) requestAnimationFrame(() => document.getElementById(id(first))?.focus());
    return !first;
  }

  const next = () => {
    if (step === 2 || step === 3) {
      if (!validate(step)) return;
    }
    setStep((n) => Math.min(4, n + 1) as Step);
  };
  const back = () => setStep((n) => Math.max(1, n - 1) as Step);

  const chooseCategory = (c: CategoryId) => {
    setS((prev) => ({ ...prev, category: c, issue: prev.category === c ? prev.issue : undefined }));
    setStep(2);
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setSent("copy");
  }

  const stepTitle: Record<Step, string> = {
    1: "What needs help?",
    2: "What is going on, and where?",
    3: "How do we reach you?",
    4: "Check it, then send it",
  };
  const progress = sent ? 100 : step === 4 ? 100 : ((step - 1) / 3) * 100 + 12;

  const errorText = (k: string) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-2 text-label font-medium text-error">
        {errors[k]}
      </p>
    ) : null;

  const inputCls = (k: string) =>
    `mt-2 block w-full rounded-xl border bg-surface px-4 py-3 text-body text-ink placeholder:text-muted ${
      errors[k] ? "border-error" : "border-border focus:border-ink"
    }`;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-border px-5 pt-5 pb-4 sm:px-7">
        <div>
          {variant === "inline" ? (
            <h2 id={titleId} className="font-display text-h3 leading-tight font-semibold text-ink">
              Request service
            </h2>
          ) : (
            <p id={titleId} className="font-display text-h3 leading-tight font-semibold text-ink">
              Request service
            </p>
          )}
          <p className="mt-1 text-label text-muted">
            Office hours {business.hours.short}. Free estimates.
          </p>
        </div>
        {variant === "modal" && onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-navy-100"
            aria-label="Close the service request"
          >
            <X size={22} strokeWidth={1.75} aria-hidden />
          </button>
        ) : null}
      </div>

      {/* Progress */}
      <div className="px-5 pt-4 sm:px-7">
        <div className="flex items-center justify-between text-label text-muted">
          <span aria-live="polite">{sent ? "Done" : step === 4 ? "Ready to send" : `Step ${step} of 3`}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-navy-100" aria-hidden>
          <div
            className="h-full rounded-full bg-aqua transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
        {sent ? (
          <div className="finder-step">
            <div className="grid size-12 place-items-center rounded-full bg-aqua-100 text-aqua-deep">
              <Check size={26} strokeWidth={1.75} aria-hidden />
            </div>
            <h3 ref={headingRef} tabIndex={-1} className="mt-4 text-h3 outline-none">
              {sent === "sms" ? "Sent from your phone." : sent === "email" ? "Your email is ready to send." : "Copied."}
            </h3>
            <p className="mt-3 text-body text-ink">
              {sent === "sms" && <>{business.replyNote}</>}
              {sent === "email" && (
                <>
                  Send it from your email app to {business.email}. {business.replyNote}
                </>
              )}
              {sent === "copy" && (
                <>
                  Paste it into a text to {business.phone.display} or an email to {business.email}. {business.replyNote}
                </>
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={business.phone.tel} className="btn btn-primary">
                <Phone size={18} strokeWidth={1.75} aria-hidden /> Call {business.phone.display}
              </a>
              {sent !== "sms" ? (
                <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>
                  Back to my request
                </button>
              ) : null}
            </div>
          </div>
        ) : (
          <div key={step} className="finder-step">
            <h3 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              {stepTitle[step]}
            </h3>

            {step === 1 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2" role="group" aria-label="What needs help?">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={s.category === c.id}
                    onClick={() => chooseCategory(c.id)}
                    className={`${tile} ${s.category === c.id ? tileOn : tileOff}`}
                  >
                    {c.label}
                    <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="text-muted" />
                  </button>
                ))}
              </div>
            )}

            {step === 2 && s.category && (
              <div className="mt-5 space-y-6">
                <p className="text-label text-muted">
                  {categoryLabel(s.category)}.{" "}
                  <button type="button" className="link" onClick={() => setStep(1)}>
                    Change
                  </button>
                </p>
                <fieldset>
                  <legend className="font-semibold">What is going on?</legend>
                  <div
                    id={id("issue")}
                    tabIndex={-1}
                    className="mt-3 grid gap-2 sm:grid-cols-2"
                    aria-describedby={errors.issue ? id("issue-err") : undefined}
                  >
                    {issues[s.category].map((i) => (
                      <button
                        key={i}
                        type="button"
                        aria-pressed={s.issue === i}
                        onClick={() => set("issue", i)}
                        className={`${tile} min-h-12 py-2.5 ${s.issue === i ? tileOn : tileOff}`}
                      >
                        {i}
                        {s.issue === i ? <Check size={18} strokeWidth={1.75} aria-hidden /> : null}
                      </button>
                    ))}
                  </div>
                  {errorText("issue")}
                </fieldset>

                {s.system ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-label font-semibold">Your system:</span>
                    <span className="chip bg-aqua-50">{s.system}</span>
                    <button type="button" className="link text-label" onClick={() => set("system", undefined)}>
                      Remove
                    </button>
                  </div>
                ) : null}

                <div>
                  <label htmlFor={id("town")} className="font-semibold">
                    Where is the job?
                  </label>
                  <select
                    id={id("town")}
                    value={s.town ?? ""}
                    onChange={(e) => set("town", e.target.value || undefined)}
                    className={inputCls("town")}
                    aria-invalid={!!errors.town}
                    aria-describedby={errors.town ? id("town-err") : undefined}
                  >
                    <option value="">Choose your town</option>
                    {towns.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errorText("town")}
                  {s.town === "Other" ? (
                    <div className="mt-3">
                      <label htmlFor={id("townOther")} className="text-label font-semibold">
                        Your town or neighborhood
                      </label>
                      <input
                        id={id("townOther")}
                        value={s.townOther}
                        onChange={(e) => set("townOther", e.target.value)}
                        className={inputCls("townOther")}
                        autoComplete="address-level2"
                        aria-invalid={!!errors.townOther}
                        aria-describedby={errors.townOther ? id("townOther-err") : undefined}
                      />
                      {errorText("townOther")}
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-5 space-y-5">
                <div>
                  <label htmlFor={id("name")} className="font-semibold">
                    Your name
                  </label>
                  <input
                    id={id("name")}
                    value={s.name}
                    onChange={(e) => set("name", e.target.value)}
                    className={inputCls("name")}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? id("name-err") : undefined}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor={id("phone")} className="font-semibold">
                    Phone number <span className="font-normal text-muted">(required)</span>
                  </label>
                  <input
                    id={id("phone")}
                    type="tel"
                    inputMode="tel"
                    value={s.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className={inputCls("phone")}
                    autoComplete="tel"
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? id("phone-err") : undefined}
                  />
                  {errorText("phone")}
                </div>
                <fieldset>
                  <legend className="font-semibold">Best time to call</legend>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {bestTimes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={s.bestTime === t}
                        onClick={() => set("bestTime", t)}
                        className={`${tile} min-h-12 justify-center px-2 text-center ${s.bestTime === t ? tileOn : tileOff}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor={id("notes")} className="font-semibold">
                    Anything else? <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id={id("notes")}
                    rows={3}
                    value={s.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    className={inputCls("notes")}
                  />
                  <p className="mt-2 text-label text-muted">
                    Please do not send private or payment details in a text or email.
                  </p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="mt-5">
                <p className="text-body">
                  Nothing reaches the office until you send it. Here is your request:
                </p>
                <div className="mt-4 rounded-xl border border-border bg-paper p-4">
                  <p className="text-body leading-relaxed text-ink">{message}</p>
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  {isPhone ? (
                    <a
                      href={smsHref(message)}
                      onClick={() => setSent("sms")}
                      className="btn btn-primary w-full whitespace-normal text-center"
                    >
                      <MessageSquareText size={18} strokeWidth={1.75} aria-hidden />
                      Text my request to C.L. Hibbard
                    </a>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button type="button" onClick={copy} className="btn btn-primary w-full">
                        <Copy size={18} strokeWidth={1.75} aria-hidden /> Copy my request
                      </button>
                      <a
                        href={mailtoHref("Service request", message)}
                        onClick={() => setSent("email")}
                        className="btn btn-ghost w-full"
                      >
                        <Mail size={18} strokeWidth={1.75} aria-hidden /> Email my request
                      </a>
                    </div>
                  )}
                  <a href={business.phone.tel} className="btn btn-ghost w-full">
                    <Phone size={18} strokeWidth={1.75} aria-hidden /> Call instead
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer: back / next and the phone row on every step */}
      <div className="border-t border-border px-5 py-4 sm:px-7">
        {!sent && step > 1 ? (
          <div className="mb-3 flex items-center justify-between gap-3">
            <button type="button" onClick={back} className="btn btn-ghost min-h-12 px-5">
              <ArrowLeft size={18} strokeWidth={1.75} aria-hidden /> Back
            </button>
            {step < 4 ? (
              <button type="button" onClick={next} className="btn btn-primary min-h-12 px-6">
                {step === 3 ? "Review" : "Next"} <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
              </button>
            ) : null}
          </div>
        ) : null}
        <p className="text-label text-muted">
          Rather talk? Call or text{" "}
          <a href={business.phone.tel} className="link">
            {business.phone.display}
          </a>
          {" "}
          <span aria-hidden>·</span>{" "}
          <a href={smsHref("Hi C.L. Hibbard, I need help with ")} className="link">
            Text us
          </a>
        </p>
      </div>
    </div>
  );
}
