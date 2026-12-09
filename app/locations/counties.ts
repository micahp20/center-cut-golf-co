import { locations, type Location } from "./catalog";

/**
 * Primary county is the one that held most of the city in the 2020 Census
 * place-by-county counts. Cities that cross a line are listed once.
 * alsoServes is only set when the municipal limits actually enter that county.
 */
export type CountySection = {
  id: string;
  name: string;
  jump: string;
  intro: string;
  slugs: readonly string[];
};

export const countySections: readonly CountySection[] = [
  {
    id: "county-denver",
    name: "Denver County",
    jump: "Denver",
    intro: "Denver is the City and County of Denver and the capital of Colorado, in the middle of the metro area Center Cut Golf Co covers from Castle Rock to Wellington. Conference receptions, company celebrations, and private parties here are often in downtown hotels, office buildings, ballrooms, and neighborhood homes. Send the address on the quote form so load-in, the room, and the date can be reviewed before anyone is booked.",
    slugs: ["denver"],
  },
  {
    id: "county-douglas",
    name: "Douglas County",
    jump: "Douglas",
    intro: "Douglas County is the south end of the area we travel, from Castle Rock on I-25 through Castle Pines, Lone Tree, Highlands Ranch, and Parker. Wedding receptions, birthdays, HOA and neighborhood gatherings, and company receptions at hotels and offices are the events we review along this corridor. The quote confirms travel to that address, the setup, and the price for the date before booking.",
    slugs: ["castle-rock", "castle-pines", "lone-tree", "highlands-ranch", "parker"],
  },
  {
    id: "county-arapahoe",
    name: "Arapahoe County",
    jump: "Arapahoe",
    intro: "Arapahoe County runs from Aurora, east of Denver, through Centennial and Greenwood Village to Englewood, Cherry Hills Village, and Littleton, the county seat. Corporate outings, trade-show footprints, garden weddings, and home gatherings are the events we can review in these cities. The street address matters more than the city name, and availability, the space, and the price are confirmed on the quote before booking.",
    slugs: ["aurora", "centennial", "greenwood-village", "englewood", "cherry-hills-village", "littleton"],
  },
  {
    id: "county-jefferson",
    name: "Jefferson County",
    jump: "Jefferson",
    intro: "Golden is the Jefferson County seat, west of Denver where the plains meet the foothills. Morrison sits at the mouth of Bear Creek Canyon, and Wheat Ridge, Lakewood, and Arvada cover the neighborhoods between Denver and those foothills, with Edgewater included on the Wheat Ridge page. Golf outings, weddings, team events, and family parties are the gatherings we review, and the quote checks the space before the date is booked.",
    slugs: ["golden", "morrison", "wheat-ridge", "lakewood", "arvada"],
  },
  {
    id: "county-adams",
    name: "Adams County",
    jump: "Adams",
    intro: "Adams County covers Thornton, Westminster, Northglenn, and Commerce City north of Denver, plus Brighton, the county seat about 20 miles north along I-76. Office gatherings, family parties, and neighborhood celebrations are the usual requests. Put the street on the quote form so the drive, the carry-in, and availability can be confirmed before booking.",
    slugs: ["westminster", "northglenn", "thornton", "commerce-city", "brighton"],
  },
  {
    id: "county-broomfield",
    name: "Broomfield County",
    jump: "Broomfield",
    intro: "Broomfield is both a city and a county, between Denver and Boulder along U.S. 36, inside the area we travel from Castle Rock to Wellington. Office parks and residential neighborhoods sit close together, which is why gatherings here mix coworkers with family celebrations. Describe the site, the date, and the guest count on the quote form so access, the space, and the price can be reviewed before booking.",
    slugs: ["broomfield"],
  },
  {
    id: "county-boulder",
    name: "Boulder County",
    jump: "Boulder",
    intro: "Boulder is the Boulder County seat, against the Flatirons, and Louisville, Superior, Lafayette, and Longmont are the other cities with pages in this county. Company socials, weddings, backyard birthdays, and neighborhood parties are what people ask about, often with guests driving in from more than one town. The simulator is rented for that address, and travel, the room, and the date are confirmed on the quote before booking.",
    slugs: ["boulder", "louisville", "superior", "lafayette", "longmont"],
  },
  {
    id: "county-larimer",
    name: "Larimer County",
    jump: "Larimer",
    intro: "Fort Collins is the Larimer County seat and the largest city in this part of Northern Colorado. Loveland and Berthoud sit to the south, Timnath is east of Fort Collins along I-25, and Wellington, just north of Fort Collins, is the northern boundary of the drive from Castle Rock. Weddings, company parties, community celebrations, and backyard gatherings can be quoted here, and availability and the price are confirmed before anyone is booked.",
    slugs: ["berthoud", "loveland", "fort-collins", "timnath", "wellington"],
  },
  {
    id: "county-weld",
    name: "Weld County",
    jump: "Weld",
    intro: "Greeley is the Weld County seat, east of Fort Collins and Loveland. Windsor, Severance, Johnstown, Milliken, Mead, Frederick, Firestone, and Erie are the other communities with pages in this county, and Evans is covered on the Greeley page. Neighborhood gatherings, company events, exhibitions, and charity events are the requests that fit, from the Carbon Valley to the plains east of I-25, and a request does not reserve the date.",
    slugs: ["erie", "frederick", "firestone", "mead", "johnstown", "milliken", "windsor", "severance", "greeley"],
  },
];

const alsoServes: Readonly<Record<string, string>> = {
  aurora: "Also serves parts of Adams County and Douglas County.",
  littleton: "Also serves parts of Jefferson County and Douglas County.",
  arvada: "Also serves parts of Adams County.",
  westminster: "Also serves parts of Jefferson County.",
  thornton: "Also serves parts of Weld County.",
  northglenn: "Also serves parts of Weld County.",
  brighton: "Also serves parts of Weld County.",
  superior: "Also serves parts of Jefferson County.",
  longmont: "Also serves parts of Weld County.",
  berthoud: "Also serves parts of Weld County.",
  erie: "Also serves parts of Boulder County.",
  johnstown: "Also serves parts of Larimer County.",
  windsor: "Also serves parts of Larimer County.",
};

export function alsoServesNote(slug: string) {
  return alsoServes[slug];
}

function buildCountyGroups() {
  const bySlug = new Map(locations.map(location => [location.slug, location]));
  const seen = new Set<string>();
  const groups = countySections.map(county => {
    const sentences = county.intro.split(/(?<=[.!?])\s+(?=[A-Z])/).length;
    if (sentences < 2 || sentences > 3) throw new Error(`${county.name} intro should be 2-3 sentences`);
    const cities = county.slugs.map(slug => {
      const city = bySlug.get(slug);
      if (!city) throw new Error(`${county.name} lists a city that is not live: ${slug}`);
      if (seen.has(slug)) throw new Error(`${slug} is listed in more than one county`);
      seen.add(slug);
      return city;
    });
    if (cities.length === 0) throw new Error(`${county.name} has no city pages`);
    return { county, cities };
  });
  for (const location of locations) {
    if (!seen.has(location.slug)) throw new Error(`${location.slug} is not assigned to a county`);
  }
  for (const slug of Object.keys(alsoServes)) {
    if (!seen.has(slug)) throw new Error(`alsoServes note has no city page: ${slug}`);
  }
  return groups;
}

export const countyGroups: readonly { county: CountySection; cities: readonly Location[] }[] = buildCountyGroups();

export const locationsInCountyOrder: readonly Location[] = countyGroups.flatMap(group => group.cities);
