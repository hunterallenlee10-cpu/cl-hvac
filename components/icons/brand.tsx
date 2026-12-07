// The site's whole icon language, taken from the logo: sun (Heat, brass), drop (Water, aqua), snowflake (Cool, ink).
// One 1.75px stroke everywhere (non-scaling). Paths carry pathLength=1 so CSS can draw them.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  /** delay in ms for the draw animation (only used inside a .draw-on parent) */
  delay?: number;
  title?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
  pathLength: 1,
  className: "draw",
};

function Svg({ size = 48, title, children, delay, style, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      style={{ ...(style || {}), ...(delay !== undefined ? ({ "--d": `${delay}ms` } as React.CSSProperties) : {}) }}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

const pt = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [24 + r * Math.cos(a), 24 + r * Math.sin(a)].map((n) => Math.round(n * 100) / 100);
};

export function SunIcon(props: IconProps) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const deg = i * 45;
    const outer = i % 2 === 0 ? 21 : 18.5;
    const [x2, y2] = pt(outer, deg);
    const [lx, ly] = pt(13, deg - 9);
    const [rx, ry] = pt(13, deg + 9);
    return `M${lx} ${ly}L${x2} ${y2}L${rx} ${ry}`;
  });
  return (
    <Svg {...props}>
      <circle cx="24" cy="24" r="8.25" {...stroke} />
      <path d={rays.join("")} {...stroke} />
    </Svg>
  );
}

export function DropIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M24 4.5C24 4.5 11 19.6 11 29.2a13 13 0 0 0 26 0C37 19.6 24 4.5 24 4.5Z" {...stroke} />
      <path d="M24 26.5c0 0-3.6 4.1-3.6 6.5a3.6 3.6 0 0 0 7.2 0c0-2.4-3.6-6.5-3.6-6.5Z" {...stroke} />
    </Svg>
  );
}

export function SnowflakeIcon(props: IconProps) {
  const arms: string[] = [];
  for (let i = 0; i < 6; i++) {
    const deg = i * 60;
    const [x0, y0] = pt(3.2, deg);
    const [x1, y1] = pt(20, deg);
    arms.push(`M${x0} ${y0}L${x1} ${y1}`);
    for (const r of [9.5, 15]) {
      const [bx, by] = pt(r, deg);
      const len = r === 9.5 ? 5 : 4;
      const a1 = ((deg - 90 - 40) * Math.PI) / 180;
      const a2 = ((deg - 90 + 40) * Math.PI) / 180;
      const ox = (n: number) => Math.round(n * 100) / 100;
      // branches angle outward from the arm
      const ex1 = ox(bx + len * Math.cos(a1));
      const ey1 = ox(by + len * Math.sin(a1));
      const ex2 = ox(bx + len * Math.cos(a2));
      const ey2 = ox(by + len * Math.sin(a2));
      arms.push(`M${ex1} ${ey1}L${bx} ${by}L${ex2} ${ey2}`);
    }
  }
  return (
    <Svg {...props}>
      <circle cx="24" cy="24" r="3.2" {...stroke} />
      <path d={arms.join("")} {...stroke} />
    </Svg>
  );
}

export const brandIcons = { heat: SunIcon, water: DropIcon, cool: SnowflakeIcon };
