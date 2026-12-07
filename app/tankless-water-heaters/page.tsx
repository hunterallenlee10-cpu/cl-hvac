import { ServicePage } from "@/components/ServicePage";
import { TanklessPanel } from "@/components/sections/HeaderVisuals";
import { BrandStrip } from "@/components/sections/BrandStrip";
import { WarrantyNote } from "@/components/sections/WarrantyNote";
import { pageMetadata } from "@/lib/meta";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

const service = services.tankless;
export const metadata = pageMetadata(service);

export default function TanklessPage() {
  return (
    <ServicePage service={service} tone="navy" visual={<TanklessPanel />}>
      <BrandStrip
        id="factory-authorized"
        label="Factory authorized for"
        brands={business.tanklessBrands}
        note="We are factory authorized service representatives for all three."
      />
      <div className="pt-16 md:pt-24">
        <WarrantyNote />
      </div>
    </ServicePage>
  );
}
