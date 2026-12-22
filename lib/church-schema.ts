import { CONTACT_EMAIL, LEGAL_NAME, NIPC, SOCIALS } from "@/components/site/contact";
import { visibleLocations } from "@/components/site/locations";
import { getSiteUrl } from "@/lib/site";

const DAYS: Record<string, string> = { Dom: "Sunday", Seg: "Monday", Ter: "Tuesday", Qua: "Wednesday", Qui: "Thursday", Sex: "Friday", Sáb: "Saturday" };

// schema.org `Church` description, built from the same data the page shows.
export function churchJsonLd(showMvp: boolean) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    // `Church` is only a Place in schema.org; `Organization` is what allows `email` and `location`.
    "@type": ["Organization", "Church"],
    name: "Assembleia de Deus Vila Chã",
    legalName: LEGAL_NAME,
    taxID: NIPC,
    url,
    logo: `${url}/logo-icon.png`,
    image: `${url}/opengraph-image.jpg`,
    email: CONTACT_EMAIL,
    sameAs: SOCIALS.map((s) => s.href),
    location: visibleLocations(showMvp).map((loc) => ({
      "@type": "Church",
      name: `Assembleia de Deus Vila Chã — ${loc.name}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.street,
        ...(loc.postalCode && { postalCode: loc.postalCode }),
        addressLocality: loc.city,
        addressCountry: "PT",
      },
      hasMap: loc.maps,
      // A weekly opening-hours spec cannot express "first Sunday of the month", so monthly services stay off it.
      openingHoursSpecification: loc.services.filter((s) => !s.monthly).map((s) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAYS[s.day],
        opens: s.time,
        description: s.type,
      })),
    })),
  };
}
