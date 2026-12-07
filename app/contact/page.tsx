import { BreadcrumbJsonLd, BusinessJsonLd } from "@/components/JsonLd";
import { ContactHeader } from "@/components/sections/ContactHeader";
import { ContactBody } from "@/components/sections/ContactBody";
import { FinalCall } from "@/components/sections/FinalCall";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  title: "Contact C.L. Hibbard | Plumber in Hyattsville, MD",
  description:
    "Call or text C.L. Hibbard at (301) 864-4646, email the office or send a service request. 3913 Longfellow St, Hyattsville, MD 20781. Mon to Fri, 8 to 5.",
  path: "/contact",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <BusinessJsonLd />
      <BreadcrumbJsonLd items={crumbs} />
      <ContactHeader crumbs={crumbs} />
      <ContactBody />
      <FinalCall photo={false} />
    </>
  );
}
