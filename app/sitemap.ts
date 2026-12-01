import type { MetadataRoute } from "next";
import { events, siteUrl } from "./events/catalog";
import { locations } from "./locations/catalog";

const lastModified = new Date("2026-12-01T00:00:00.000Z");

type Frequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

function entry(path: string, changeFrequency: Frequency, priority: number): MetadataRoute.Sitemap[number] {
  return { url: siteUrl + path, lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("", "weekly", 1),
    entry("/events", "weekly", 0.8),
    entry("/locations", "weekly", 0.8),
    entry("/book", "monthly", 0.7),
    entry("/faq", "monthly", 0.6),
    entry("/contact", "monthly", 0.5),
    entry("/privacy", "yearly", 0.3),
    ...events.map(event => entry(`/events/${event.slug}`, "monthly", 0.7)),
    ...locations.map(location => entry(`/locations/${location.slug}`, "monthly", 0.7)),
  ];
}
