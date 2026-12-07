"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.
import poster from "@/public/media/generated/gen-02-radiator-steam-winter-window-hero-poster.jpg";

const REDUCE = "(prefers-reduced-motion: reduce)";
const PHONE = "(max-width: 767px)";
const sub = (q: string) => (cb: () => void) => {
  const m = window.matchMedia(q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useMedia = (q: string, server: boolean) =>
  useSyncExternalStore(sub(q), () => window.matchMedia(q).matches, () => server);

const SIZES = "(min-width: 1024px) 540px, (min-width: 768px) 688px, 100vw";

/**
 * The arched rowhouse window. The poster is the LCP image (preloaded).
 * The video mounts after the page has loaded (on phones, after the first interaction), plays once and holds its last frame.
 * Reduced motion: the poster only.
 */
export function HeroWindow() {
  const reduce = useMedia(REDUCE, true);
  const isPhone = useMedia(PHONE, false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Desktop: mount the video once the page has loaded.
  // Phones: wait for the visitor's first touch, scroll or key, then play once the window is half in view. On a phone
  // connection the first video frame would otherwise land seconds later and count as the page's largest paint,
  // and a visitor who never interacts saves the download.
  useEffect(() => {
    const go = () => setReady(true);
    if (window.matchMedia(PHONE).matches) {
      const box = boxRef.current;
      let visible = false;
      let interacted = false;
      const events = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.intersectionRatio >= 0.5;
          check();
        },
        { threshold: [0, 0.5, 1] },
      );
      const stop = () => {
        io.disconnect();
        events.forEach((ev) => window.removeEventListener(ev, onFirst));
      };
      function check() {
        if (interacted && visible) {
          stop();
          go();
        }
      }
      function onFirst() {
        interacted = true;
        events.forEach((ev) => window.removeEventListener(ev, onFirst));
        check();
      }
      if (box) io.observe(box);
      events.forEach((ev) => window.addEventListener(ev, onFirst, { passive: true }));
      return stop;
    }
    if (document.readyState === "complete") {
      const t = window.setTimeout(go, 150);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !ready || reduce) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [ready, reduce]);

  const posterSrc = getImageProps({ src: poster, alt: "", width: 1280, height: 720, sizes: SIZES }).props.src;

  return (
    <div ref={boxRef} className="arch mx-auto aspect-[16/9] w-full max-w-[688px] md:aspect-[16/10] lg:mr-0 lg:aspect-[560/680] lg:max-w-[560px]">
      {/* AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it. */}
      <Image
        src={poster}
        alt="A cast-iron radiator under a frosted rowhouse window, steam rising from its valve"
        width={1280}
        height={720}
        sizes={SIZES}
        preload
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[45%_50%] brightness-[1.1] saturate-[1.05]"
      />
      {ready && !reduce ? (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover object-[45%_50%] brightness-[1.1] saturate-[1.05] transition-opacity duration-700 ease-out ${
            playing ? "opacity-100" : "opacity-0"
          }`}
          width={1280}
          height={720}
          muted
          playsInline
          autoPlay
          preload={isPhone ? "none" : "auto"}
          poster={posterSrc}
          onPlaying={() => setPlaying(true)}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          {/* AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it. */}
          <source src="/media/generated/gen-01-radiator-steam-winter-window-hero.webm" type="video/webm" />
          <source src="/media/generated/gen-01-radiator-steam-winter-window-hero.mp4" type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
