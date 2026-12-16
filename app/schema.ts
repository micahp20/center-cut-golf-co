import { siteUrl, type RichText } from "./events/catalog";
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

export function cityBreadcrumbJsonLd(loc: { slug: string; city: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/locations` },
      { "@type": "ListItem", position: 3, name: loc.city, item: `${siteUrl}/locations/${loc.slug}` },
    ],
  };
}

export function cityServiceJsonLd(loc: { slug: string; city: string; angle: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Mobile golf simulator rental in ${loc.city}, Colorado`,
    serviceType: "Mobile golf simulator rental",
    description: `Mobile golf simulator rental for events in ${loc.city}, Colorado. ${loc.angle}. Each event is quoted individually.`,
    url: `${siteUrl}/locations/${loc.slug}`,
    provider: { "@id": organizationId },
    areaServed: {
      "@type": "City",
      name: loc.city,
      containedInPlace: { "@type": "State", name: "Colorado" },
    },
  };
}

export function locationsItemListJsonLd(items: readonly { slug: string; city: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mobile golf simulator rental service areas by county",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${item.city}, Colorado`,
      url: `${siteUrl}/locations/${item.slug}`,
    })),
  };
}

function faqAnswerText(answer: string | RichText) {
  return typeof answer === "string" ? answer : answer.map(part => typeof part === "string" ? part : part.label).join("");
}

export function faqJsonLd(groups: { items: readonly (readonly (string | RichText)[])[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap(group => group.items.map(item => {
      const question = item[0];
      const answer = item[1];
      if (typeof question !== "string" || (typeof answer !== "string" && !Array.isArray(answer))) {
        throw new Error("FAQ entries need a question and an answer");
      }
      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: faqAnswerText(answer) },
      };
    })),
  };
}
