import type { ReactNode } from "react";
import type { Service } from "@/lib/services";
import { business } from "@/lib/business";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { ServiceHeader, type Crumb } from "@/components/sections/ServiceHeader";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Faq } from "@/components/sections/Faq";
import { ServiceReview } from "@/components/sections/ServiceReview";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FinalCall } from "@/components/sections/FinalCall";

/**
 * One template for the four service pages: breadcrumb, header, What we do, the page's own block(s),
 * its FAQ, its review, the town chips, the final call band. Calm: CSS polish only.
 */
export function ServicePage({
  service,
  visual,
  tone,
  children,
  whatAside,
}: {
  service: Service;
  visual?: ReactNode;
  tone?: "paper" | "navy";
  children?: ReactNode;
  whatAside?: ReactNode;
}) {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: service.path },
  ];
  const prefill = service.category ? { category: service.category } : undefined;
  return (
    <>
      <ServiceJsonLd name={service.h1} serviceType={service.serviceType} path={service.path} description={service.description} />
      <BreadcrumbJsonLd items={crumbs} />
      <ServiceHeader crumbs={crumbs} h1={service.h1} lead={service.lead} prefill={prefill} visual={visual} tone={tone} />
      <WhatWeDo items={service.whatWeDo} aside={whatAside ?? business.lines.fair} />
      {children}
      <Faq items={service.faq} id="faq" title={`Questions about ${service.name.charAt(0).toLowerCase()}${service.name.slice(1)}`} />
      {service.review ? <ServiceReview id={service.review} /> : null}
      <ServiceArea related={service.related} />
      <FinalCall photo={false} prefill={prefill} />
    </>
  );
}
