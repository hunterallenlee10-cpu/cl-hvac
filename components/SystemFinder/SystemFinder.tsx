"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Phone, RotateCcw } from "lucide-react";
import Link from "next/link";
import { systemArt, AirVentArt } from "@/components/icons/systems";
import { business } from "@/lib/business";
import {
  emitters,
  hissOptions,
  pipeOptions,
  resolve,
  systems,
  type Emitter,
  type Hiss,
  type Pipes,
} from "@/lib/systems";
import { useServiceRequest } from "@/components/ServiceRequest/Provider";
import { ChoiceGroup } from "./ChoiceGroup";

type Step = "emitter" | "pipes" | "hiss" | "result";

/**
 * "What heats your home?" Tap what you see; get an answer straight away. No contact details asked first.
 * Cards are buttons in a radiogroup (arrow keys move, Enter or Space chooses). Result announced politely.
 */
export function SystemFinder({ compact = false, headingLevel = 2 }: { compact?: boolean; headingLevel?: 2 | 3 }) {
  const [emitter, setEmitter] = useState<Emitter>();
  const [pipes, setPipes] = useState<Pipes>();
  const [hiss, setHiss] = useState<Hiss>();
  const [step, setStep] = useState<Step>("emitter");
  const { open } = useServiceRequest();
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const go = (s: Step) => {
    setStep(s);
    requestAnimationFrame(() => {
      if (s === "result") resultRef.current?.focus();
      else stepHeading.current?.focus();
    });
  };

  const chooseEmitter = (e: Emitter) => {
    setEmitter(e);
    setPipes(undefined);
    setHiss(undefined);
    go(e === "radiators" ? "pipes" : "result");
  };
  const choosePipes = (p: Pipes) => {
    setPipes(p);
    setHiss(undefined);
    go(p === "unsure" ? "result" : "hiss");
  };
  const chooseHiss = (h: Hiss) => {
    setHiss(h);
    go("result");
  };
  const reset = () => {
    setEmitter(undefined);
    setPipes(undefined);
    setHiss(undefined);
    go("emitter");
  };
  const back = () => {
    if (step === "hiss") go("pipes");
    else if (step === "pipes") go("emitter");
    else if (step === "result") go(emitter === "radiators" ? (pipes === "unsure" ? "pipes" : "hiss") : "emitter");
  };

  const result = step === "result" && emitter ? systems[resolve(emitter, pipes, hiss)] : undefined;
  const H = headingLevel === 2 ? "h3" : "h4";
  const current = step === "pipes" ? 2 : 3;

  const trail = [
    emitter && emitters.find((x) => x.id === emitter)?.label,
    pipes && pipeOptions.find((x) => x.id === pipes)?.label,
    hiss && `Hissing valve: ${hissOptions.find((x) => x.id === hiss)?.label}`,
  ].filter(Boolean) as string[];

  return (
    <div className={compact ? "" : "mt-12"}>
      {/* progress + trail */}
      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 text-label">
        <span className="font-semibold text-navy-200 tabular">
          {step === "result" ? "Your answer" : step === "emitter" ? "Step 1" : `Step ${current} of 3`}
        </span>
        {trail.length ? (
          <ol className="flex flex-wrap items-center gap-2" aria-label="Your answers so far">
            {trail.map((t) => (
              <li key={t} className="rounded-full border border-navy-700 px-3 py-1 text-navy-200">
                {t}
              </li>
            ))}
          </ol>
        ) : null}
        {step !== "emitter" ? (
          <span className="ml-auto flex gap-1">
            <button type="button" onClick={back} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold text-paper hover:bg-navy-800">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden /> Back
            </button>
            <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold text-paper hover:bg-navy-800">
              <RotateCcw size={16} strokeWidth={1.75} aria-hidden /> Start over
            </button>
          </span>
        ) : null}
      </div>

      <div className="mt-6">
        {step === "emitter" && (
          <div className="finder-step">
            <H ref={stepHeading} tabIndex={-1} id="finder-q1" className="font-display text-h3 text-paper outline-none">
              What do you see in your rooms?
            </H>
            <ChoiceGroup
              labelledBy="finder-q1"
              options={emitters.map((e) => ({ id: e.id, label: e.label, Art: systemArt[e.art] }))}
              value={emitter}
              onChoose={(id) => chooseEmitter(id as Emitter)}
              columns={compact ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-4"}
            />
          </div>
        )}

        {step === "pipes" && (
          <div className="finder-step">
            <H ref={stepHeading} tabIndex={-1} id="finder-q2" className="font-display text-h3 text-paper outline-none">
              How many pipes connect to each radiator?
            </H>
            <ChoiceGroup
              labelledBy="finder-q2"
              options={pipeOptions.map((p) => ({ id: p.id, label: p.label, Art: systemArt[p.art] }))}
              value={pipes}
              onChoose={(id) => choosePipes(id as Pipes)}
              columns="grid-cols-1 sm:grid-cols-3"
            />
          </div>
        )}

        {step === "hiss" && (
          <div className="finder-step grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl border border-navy-700 bg-navy-800 p-6 text-brass [--art-accent:var(--color-aqua)]">
              <AirVentArt className="mx-auto h-auto w-full max-w-[280px]" />
              <p className="mt-3 text-center text-label text-navy-300">The small valve sits partway up one end of the radiator.</p>
            </div>
            <div>
              <H ref={stepHeading} tabIndex={-1} id="finder-q3" className="font-display text-h3 text-paper outline-none">
                Is there a small valve on the side that hisses when the heat comes on?
              </H>
              <ChoiceGroup
                labelledBy="finder-q3"
                options={hissOptions.map((h) => ({ id: h.id, label: h.label }))}
                value={hiss}
                onChoose={(id) => chooseHiss(id as Hiss)}
                columns="grid-cols-3"
              />
            </div>
          </div>
        )}

        <div aria-live="polite" className="sr-only">
          {result ? result.headline : ""}
        </div>

        {result && (
          <div
            ref={resultRef}
            tabIndex={-1}
            id={`result-${result.id}`}
            className="finder-step finder-result card on-light grid gap-8 p-6 outline-none md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-10"
          >
            <div className="flex items-center justify-center rounded-xl bg-paper p-6 text-ink [--art-accent:var(--color-aqua-deep)]">
              {(() => {
                const Art = systemArt[result.art];
                return <Art key={result.id} className="finder-result-art h-auto w-full max-w-[360px]" />;
              })()}
            </div>
            <div>
              <p className="label">Your likely system</p>
              <H className="mt-3 text-h2 text-ink">{result.headline}</H>
              <p className="mt-4 text-ink">{result.explanation}</p>
              {result.note ? <p className="mt-3 text-muted">{result.note}</p> : null}
              <p className="mt-6 font-semibold text-ink">What C.L. Hibbard does for it</p>
              <ul className="mt-2 space-y-1.5">
                {result.doesForIt.map((d) => (
                  <li key={d} className="flex gap-3 text-ink">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-brass" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-label text-muted">General guide. We confirm on the visit.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  className="btn btn-primary whitespace-normal text-center"
                  aria-haspopup="dialog"
                  onClick={() => open({ category: result.category, system: result.name })}
                >
                  Request service for my {result.name}
                </button>
                <a href={business.phone.tel} className="link inline-flex min-h-11 items-center gap-2">
                  <Phone size={16} strokeWidth={1.75} aria-hidden /> Call about my {result.name}
                </a>
              </div>
              {compact ? null : (
              <p className="mt-4">
                <Link href={result.page.href} className="link inline-flex min-h-11 items-center gap-1.5">
                  {result.page.label} <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
                </Link>
              </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
