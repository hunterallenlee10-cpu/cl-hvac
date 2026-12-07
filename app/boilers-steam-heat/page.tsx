import { ServicePage } from "@/components/ServicePage";
import { FrostPanel } from "@/components/sections/HeaderVisuals";
import { SteamHeat } from "@/components/sections/SteamHeat";
import { FinderCompact } from "@/components/sections/FinderCompact";
import { pageMetadata } from "@/lib/meta";
import { services } from "@/lib/services";

const service = services.boilers;
export const metadata = pageMetadata(service);

export default function BoilersPage() {
  return (
    <ServicePage service={service} visual={<FrostPanel />}>
      <SteamHeat />
      <FinderCompact />
    </ServicePage>
  );
}
