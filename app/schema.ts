import { siteUrl } from "./events/catalog";
import { locations } from "./locations/catalog";

export const organizationId = `${siteUrl}/#organization`;

export const areaServed = locations.map(location => ({
  "@type": "City" as const,
  name: location.city,
  containedInPlace: { "@type": "State" as const, name: "Colorado" },
}));

const organization = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": organizationId,
  name: "Center Cut Golf Co",
  url: siteUrl,
  telephone: "+1-720-928-1208",
  email: "info@centercutgolfco.com",
  logo: `${siteUrl}/center-cut/emblem.png`,
  image: `${siteUrl}/center-cut/emblem.png`,
  areaServed,
};

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Center Cut Golf Co",
        url: siteUrl,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function serviceJsonLd(event: { slug: string; name: string; heading: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: event.heading,
    serviceType: event.name,
    description: event.description,
    url: `${siteUrl}/events/${event.slug}`,
    image: `${siteUrl}/center-cut/events/optimized/${event.slug}.webp`,
    provider: {
      "@type": "LocalBusiness",
      "@id": organizationId,
      name: "Center Cut Golf Co",
      url: siteUrl,
      telephone: "+1-720-928-1208",
      email: "info@centercutgolfco.com",
    },
    areaServed,
  };
}

export function faqJsonLd(groups: { items: readonly (readonly string[])[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap(group => group.items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    }))),
  };
}
