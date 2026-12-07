import { business } from "@/lib/business";
import { absoluteUrl } from "@/lib/site";

// Server-rendered structured data. Never aggregateRating or review markup about the business on its own site.

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const BUSINESS_ID = absoluteUrl("/#business");

const address = {
  "@type": "PostalAddress",
  streetAddress: business.address.street,
  addressLocality: business.address.city,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
  addressCountry: business.address.country,
};

const areaServed = business.towns.map((t) => ({
  "@type": /County/.test(t) ? "AdministrativeArea" : "City",
  name: t,
}));

export function businessNode() {
  return {
    "@type": ["Plumber", "HVACBusiness"],
    "@id": BUSINESS_ID,
    name: business.legalName,
    alternateName: business.shortName,
    telephone: business.phone.e164,
    email: business.email,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/raw/00-logo-logo-oval-sun-drop-snowflake.png"),
    image: absoluteUrl("/opengraph-image"),
    address,
    geo: { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    areaServed,
    paymentAccepted: business.paymentsText,
  };
}

export function BusinessJsonLd() {
  return <Script data={{ "@context": "https://schema.org", ...businessNode() }} />;
}

export function ServiceJsonLd({ name, serviceType, path, description }: { name: string; serviceType: string; path: string; description: string }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        serviceType,
        description,
        url: absoluteUrl(path),
        areaServed,
        provider: {
          "@type": ["Plumber", "HVACBusiness"],
          "@id": BUSINESS_ID,
          name: business.legalName,
          telephone: business.phone.e164,
          url: absoluteUrl("/"),
          address,
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: absoluteUrl(it.path),
        })),
      }}
    />
  );
}
