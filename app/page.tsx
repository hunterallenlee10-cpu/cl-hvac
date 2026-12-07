import { Hero } from "@/components/sections/Hero";
import { HeatWaterCool } from "@/components/sections/HeatWaterCool";
import { FinderBand } from "@/components/sections/FinderBand";
import { Proof } from "@/components/sections/Proof";
import { Reviews } from "@/components/sections/Reviews";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Faq } from "@/components/sections/Faq";
import { FinalCall } from "@/components/sections/FinalCall";
import { BusinessJsonLd } from "@/components/JsonLd";
import { homeFaq } from "@/lib/faq";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  title: "Plumber & Boiler Repair in Hyattsville, MD | C.L. Hibbard",
  description:
    "C.L. Hibbard fixes boilers, steam heat, tankless water heaters, plumbing and AC in Hyattsville, PG and Montgomery County and DC. Call (301) 864-4646.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <BusinessJsonLd />
      <Hero />
      <HeatWaterCool />
      <FinderBand />
      <Proof />
      <Reviews />
      <HowItWorks />
      <Faq items={homeFaq} />
      <FinalCall />
    </>
  );
}
