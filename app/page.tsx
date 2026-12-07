import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: { absolute: "Plumber & Boiler Repair in Hyattsville, MD | C.L. Hibbard" },
  description:
    "C.L. Hibbard fixes boilers, steam heat, tankless water heaters, plumbing and AC in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
    </>
  );
}
