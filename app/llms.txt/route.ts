import { business } from "@/lib/business";
import { IS_LIVE, absoluteUrl } from "@/lib/site";

// Served in live mode only. Demo mode returns 404.
export function GET() {
  if (!IS_LIVE) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
  const b = business;
  const body = `# ${b.legalName}

> Plumber, boiler and HVAC contractor at ${b.address.full}. Owner ${b.owner}. Boiler and steam heat specialists. Call ${b.phone.display}.

## Facts

- Phone: ${b.phone.display}
- Email: ${b.email}
- Address: ${b.address.full}
- Hours: ${b.hours.long}. ${b.hours.closed}.
- ${b.experience}
- Licenses: ${b.licences.hvac}; plumbing ${b.licences.plumbing}
- Free estimates. ${b.financing} Payment: ${b.paymentsText}.
- Warranty: ${b.warranty}
- Factory authorized service representatives for ${b.tanklessBrands.join(", ")} tankless water heaters.
- Carries ${b.hvacBrands.join(", ")} heating and AC equipment. ${b.lines.allBrands}
- Service area: ${b.towns.join(", ")}.

## Pages

- [Home](${absoluteUrl("/")}): plumber, boiler and HVAC service in Hyattsville, MD
- [Services](${absoluteUrl("/services")}): all services
- [Boiler and steam heat repair](${absoluteUrl("/boilers-steam-heat")}): single-pipe and two-pipe steam, hot water boilers, radiant floors
- [Tankless water heater service](${absoluteUrl("/tankless-water-heaters")}): Takagi, Rinnai and A.O. Smith
- [Plumbing repair](${absoluteUrl("/plumbing")}): piping, faucets, drains, kitchens and baths
- [Heating and AC repair](${absoluteUrl("/heating-cooling")}): all brands
- [Contact](${absoluteUrl("/contact")}): call, text, email or request service
`;
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
