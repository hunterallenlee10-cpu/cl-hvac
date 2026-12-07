import Image, { type StaticImageData } from "next/image";
import { DropIcon, SnowflakeIcon, SunIcon } from "@/components/icons/brand";
import { TanklessArt } from "@/components/icons/systems";
// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.
import frost from "@/public/media/generated/gen-04-frost-on-window-warm-light.jpg";
// AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it.
import copper from "@/public/media/generated/gen-03-copper-elbow-water-beads.jpg";

/** A generated still, contained at half width on desktop. Mood only: never shown as his own work. */
function PhotoPanel({ src, position = "50% 50%" }: { src: StaticImageData; position?: string }) {
  return (
    <div className="relative overflow-hidden rounded-[20px] border-[10px] border-navy bg-navy shadow-[0_28px_56px_-36px_oklch(20%_0.06_265/0.3)]">
      {/* AI-generated visual (Higgsfield), approved by Hunter. Swap for real footage when the owner supplies it. */}
      <Image
        src={src}
        alt=""
        width={1344}
        height={752}
        preload
        sizes="(min-width: 1440px) 620px, (min-width: 1024px) 45vw, 100vw"
        className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[5/4]"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export function FrostPanel() {
  return <PhotoPanel src={frost} position="55% 50%" />;
}

export function CopperPanel() {
  return <PhotoPanel src={copper} position="50% 50%" />;
}

/** Tankless page: a large line-drawn drop and a tankless unit on navy. */
export function TanklessPanel() {
  return (
    <div className="grid grid-cols-[0.8fr_1.2fr] items-end gap-4 rounded-[20px] border border-navy-700 bg-navy-800 p-8 md:p-12">
      <DropIcon size={200} className="h-auto w-full max-w-[200px] text-aqua" />
      <TanklessArt className="h-auto w-full max-w-[320px] text-paper [--art-accent:var(--color-aqua)]" />
    </div>
  );
}

/** Heating and AC page: the sun and the snowflake on navy. */
export function SunSnowPanel() {
  return (
    <div className="flex items-center justify-center gap-6 rounded-[20px] border border-navy-700 bg-navy-800 p-8 md:gap-12 md:p-14">
      <SunIcon size={200} className="h-auto w-full max-w-[200px] text-brass" />
      <SnowflakeIcon size={200} className="h-auto w-full max-w-[200px] text-paper" />
    </div>
  );
}

/** Services hub: Heat, Water, Cool as the three line icons on navy. */
export function HeatWaterCoolPanel() {
  return (
    <div className="grid grid-cols-3 items-center gap-4 rounded-[20px] bg-navy p-8 md:gap-8 md:p-12">
      <SunIcon size={160} className="h-auto w-full max-w-[160px] justify-self-center text-brass" />
      <DropIcon size={160} className="h-auto w-full max-w-[160px] justify-self-center text-aqua" />
      <SnowflakeIcon size={160} className="h-auto w-full max-w-[160px] justify-self-center text-paper" />
    </div>
  );
}
