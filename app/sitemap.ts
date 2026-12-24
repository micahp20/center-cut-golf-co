import type { MetadataRoute } from "next";
import { events, siteUrl } from "./events/catalog";
import { locations } from "./locations/catalog";

const published = new Date("2026-12-01T00:00:00.000Z");
const refreshed = new Date("2026-12-02T00:00:00.000Z");
const expanded = new Date("2026-12-03T00:00:00.000Z");
const batch = new Date("2026-12-04T00:00:00.000Z");
const seasonal = new Date("2026-12-15T00:00:00.000Z");
const citySeo = new Date("2026-12-17T00:00:00.000Z");
const querySeo = new Date("2026-12-18T00:00:00.000Z");
const dailySeo = new Date("2026-12-19T00:00:00.000Z");
const frontRangeSeo = new Date("2026-12-20T00:00:00.000Z");
const batchSeo = new Date("2026-12-21T00:00:00.000Z");
const onpageSeo = new Date("2026-12-22T00:00:00.000Z");
const thinPageSeo = new Date("2026-12-24T00:00:00.000Z");
const thinPageSeoEvents = new Set(["tournaments-fundraisers"]);
const thinPageSeoCities = new Set([
  "lone-tree",
  "centennial",
  "arvada",
  "golden",
  "brighton",
  "windsor",
  "parker",
]);
const onpageSeoEvents = new Set(["weddings", "conferences-trade-shows", "corporate-events"]);
const onpageSeoCities = new Set([
  "windsor",
  "castle-rock",
  "denver",
  "loveland",
  "fort-collins",
  "timnath",
  "severance",
  "mead",
  "golden",
  "aurora",
  "boulder",
  "westminster",
  "arvada",
  "erie",
  "lafayette",
  "louisville",
  "frederick",
  "northglenn",
  "superior",
  "morrison",
  "milliken",
]);
const citySeoCities = new Set(["denver", "boulder"]);
const dailySeoCities = new Set(["fort-collins", "highlands-ranch"]);
const frontRangeSeoCities = new Set(["brighton", "loveland", "aurora"]);
const batchSeoCities = new Set(["brighton", "loveland", "aurora", "parker", "lakewood", "longmont"]);
const northernTowns = new Date("2026-12-07T00:00:00.000Z");
const addedTowns = new Date("2026-12-09T00:00:00.000Z");
const addedTownCities = new Set([
  "morrison",
  "wheat-ridge",
  "mead",
  "milliken",
  "greeley",
]);
const northernTownCities = new Set([
  "firestone",
  "timnath",
  "severance",
  "frederick",
  "englewood",
]);
const batchCities = new Set([
  "englewood",
  "cherry-hills-village",
  "northglenn",
  "superior",
  "commerce-city",
  "littleton",
  "lakewood",
  "greenwood-village",
  "thornton",
  "westminster",
  "broomfield",
  "denver",
  "brighton",
  "louisville",
]);
const expandedCities = new Set([
  "greenwood-village",
  "louisville",
  "berthoud",
  "johnstown",
  "frederick",
  "aurora",
  "centennial",
  "lone-tree",
  "boulder",
  "broomfield",
  "lafayette",
  "erie",
  "longmont",
  "loveland",
  "windsor",
  "greeley",
]);
const refreshedCities = new Set([
  "castle-pines",
  "thornton",
  "erie",
  "brighton",
  "lafayette",
  "castle-rock",
  "denver",
  "westminster",
  "longmont",
  "broomfield",
  "boulder",
  "golden",
  "fort-collins",
  "parker",
  "highlands-ranch",
  "lone-tree",
  "centennial",
  "littleton",
  "lakewood",
  "arvada",
  "greeley",
  "windsor",
]);

type Frequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

function entry(path: string, changeFrequency: Frequency, priority: number, lastModified = published): MetadataRoute.Sitemap[number] {
  return { url: siteUrl + path, lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("", "weekly", 1, onpageSeo),
    entry("/events", "weekly", 0.8, onpageSeo),
    entry("/locations", "weekly", 0.8, onpageSeo),
    entry("/book", "monthly", 0.7),
    entry("/faq", "monthly", 0.6),
    entry("/llms.txt", "monthly", 0.4, batch),
    entry("/contact", "monthly", 0.5),
    entry("/privacy", "yearly", 0.3),
    ...events.map(event => entry(
      `/events/${event.slug}`,
      "monthly",
      0.7,
      thinPageSeoEvents.has(event.slug) ? thinPageSeo : onpageSeoEvents.has(event.slug) ? onpageSeo : event.slug === "private-parties" ? querySeo : event.slug === "tournaments-fundraisers" ? seasonal : refreshed,
    )),
    ...locations.map(location => entry(
      `/locations/${location.slug}`,
      "monthly",
      0.7,
      thinPageSeoCities.has(location.slug) ? thinPageSeo : onpageSeoCities.has(location.slug) ? onpageSeo : batchSeoCities.has(location.slug) ? batchSeo : frontRangeSeoCities.has(location.slug) ? frontRangeSeo : dailySeoCities.has(location.slug) ? dailySeo : citySeoCities.has(location.slug) ? citySeo : addedTownCities.has(location.slug) ? addedTowns : northernTownCities.has(location.slug) ? northernTowns : batchCities.has(location.slug) ? batch : expandedCities.has(location.slug) ? expanded : refreshedCities.has(location.slug) ? refreshed : published,
    )),
  ];
}
