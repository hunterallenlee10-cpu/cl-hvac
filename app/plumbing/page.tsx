import { ServicePage } from "@/components/ServicePage";
import { CopperPanel } from "@/components/sections/HeaderVisuals";
import { PlumbingWork } from "@/components/sections/PlumbingWork";
import { pageMetadata } from "@/lib/meta";
import { services } from "@/lib/services";

const service = services.plumbing;
export const metadata = pageMetadata(service);

export default function PlumbingPage() {
  return (
    <ServicePage service={service} visual={<CopperPanel />}>
      <PlumbingWork />
    </ServicePage>
  );
}
