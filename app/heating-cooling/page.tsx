import { ServicePage } from "@/components/ServicePage";
import { SunSnowPanel } from "@/components/sections/HeaderVisuals";
import { BrandStrip } from "@/components/sections/BrandStrip";
import { HvacWork } from "@/components/sections/HvacWork";
import { WarrantyNote } from "@/components/sections/WarrantyNote";
import { pageMetadata } from "@/lib/meta";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

const service = services.hvac;
export const metadata = pageMetadata(service);

export default function HeatingCoolingPage() {
  return (
    <ServicePage service={service} tone="navy" visual={<SunSnowPanel />} whatAside={business.lines.allBrands}>
      <BrandStrip
        id="brands"
        label="All brands repaired. Equipment we carry:"
        brands={business.hvacBrands}
        note="New equipment comes with the manufacturer's warranty."
      />
      <HvacWork />
      <WarrantyNote />
    </ServicePage>
  );
}
