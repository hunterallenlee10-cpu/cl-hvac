import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { ServiceHeader } from "@/components/sections/ServiceHeader";
import { HeatWaterCoolPanel } from "@/components/sections/HeaderVisuals";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { FinderLink } from "@/components/sections/FinderLink";
import { Faq } from "@/components/sections/Faq";
import { FinalCall } from "@/components/sections/FinalCall";
import { homeFaq } from "@/lib/faq";
import { pageMetadata } from "@/lib/meta";
import { hub } from "@/lib/services";

export const metadata = pageMetadata(hub);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <ServiceHeader crumbs={crumbs} h1={hub.h1} lead={hub.lead} visual={<HeatWaterCoolPanel />} />
      <ServiceCards />
      <FinderLink />
      <Faq items={homeFaq.slice(0, 3)} />
      <FinalCall photo={false} />
    </>
  );
}
