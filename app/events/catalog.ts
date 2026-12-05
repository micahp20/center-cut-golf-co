export const siteUrl = "https://centercutgolfco.com";

export type RichText = readonly (string | { readonly href: string; readonly label: string })[];

export type EventPage = {
  slug: string;
  name: string;
  menu: string;
  title: string;
  heading: string;
  description: string;
  tagline: string;
  alt: string;
  quoteType: string;
  cities: readonly string[];
  sections: readonly (readonly [string, string])[];
  holiday?: {
    heading: string;
    paragraphs: readonly RichText[];
  };
  faqs?: readonly (readonly [string, string])[];
};

export const events: readonly EventPage[] = [
  {
    slug: "corporate-events",
    name: "Corporate Events",
    menu: "Team outings, company parties, and client entertainment",
    title: "Denver Corporate Mobile Golf Simulator | Center Cut",
    heading: "Mobile Golf Simulator for Corporate Events",
    description: "Bring a mobile golf simulator to your Denver-area team outing, company party, brand activation, or client event. Request availability and a custom quote.",
    tagline: "Give coworkers and clients something fun to do together.",
    alt: "Corporate guests enjoying a golf simulator at an elegant company reception",
    quoteType: "Corporate",
    cities: ["denver", "centennial", "lone-tree", "boulder", "fort-collins", "westminster"],
    sections: [
      ["Build an activity into your company event", "Set up a closest-to-the-pin challenge for a team outing or let guests rotate through a few swings during a client reception. Short turns give first-time golfers an easy way to join and keep the activity moving while people mingle."],
      ["Tell us how the day is scheduled", "Share your office or event venue, headcount, and when you want the simulator running. We can discuss where to put it, how guests will take turns, and how it fits around meals, remarks, or other activities."],
    ],
    holiday: {
      heading: "Holiday parties and year-end company events",
      paragraphs: [
        [
          "A golf simulator holiday party can sit inside the company celebration you are already hosting. Center Cut Golf Co brings a mobile simulator to an office, hotel ballroom, or other indoor event space in the Denver area and Northern Colorado, then takes it down when the rental ends. For a December company party, plan the station indoors, where the room needs a clear swing and a place for coworkers to wait without blocking a hallway. Short turns, such as a closest-to-the-pin challenge, let people who rarely play take one shot and go back to dinner or conversation.",
        ],
        [
          "The service area runs from Castle Rock to Wellington, including a year-end company event in ",
          { href: "/locations/denver", label: "Denver" },
          ", ",
          { href: "/locations/westminster", label: "Westminster" },
          ", ",
          { href: "/locations/lone-tree", label: "Lone Tree" },
          ", ",
          { href: "/locations/centennial", label: "Centennial" },
          ", ",
          { href: "/locations/boulder", label: "Boulder" },
          ", or ",
          { href: "/locations/fort-collins", label: "Fort Collins" },
          ". Tell us the date, the venue, the headcount, and the hours you want the station open, and include load-in notes if the building uses a freight elevator or a vendor window. We review the space and confirm availability and the price before anyone is booked. Sending the ",
          { href: "/book", label: "quote form" },
          " does not reserve the date, and we do not install or sell home simulators.",
        ],
      ],
    },
    faqs: [
      ["Can you bring a golf simulator to an office holiday party in the Denver area?", "Yes. Center Cut Golf Co can review an indoor office, hotel, or other event space for a company holiday party in the Denver area and Northern Colorado, from Castle Rock to Wellington. Use the quote form with the date, address, guest count, and the hours you want it running. We confirm availability, the room, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward."],
      ["What should we plan for a Northern Colorado company holiday party?", "An indoor office or event space is the usual fit, with room for a swing and a few people waiting off to the side. Tell us about power, the door or freight path, and whether you want a short target game during the reception. We look at that specific address, including stops in Fort Collins and the other Northern Colorado cities we serve, and we say whether it looks workable before anyone is booked. We do not install or sell home simulators."],
    ],
  },
  {
    slug: "weddings",
    name: "Weddings",
    menu: "Cocktail hours, receptions, and wedding weekends",
    title: "Wedding Mobile Golf Simulator Rental | Center Cut",
    heading: "Mobile Golf Simulator for Weddings",
    description: "Add a mobile golf simulator to your Colorado wedding reception or welcome party in the Denver area or Northern Colorado. Get a custom quote.",
    tagline: "Give guests a first swing before the first dance.",
    alt: "Bridesmaid swinging at a golf simulator as the wedding party cheers at an indoor reception",
    quoteType: "Wedding",
    cities: ["castle-rock", "parker", "littleton", "boulder", "loveland", "denver"],
    sections: [
      ["Make cocktail hour more interactive", "Guests can take turns while the wedding party is taking photos or drop in during the reception. A few practice shots or a quick challenge give families and friends of different skill levels an activity they can share."],
      ["Coordinate with your venue and planner", "Send your wedding date, venue, guest count, and reception schedule. If you have an indoor location and an outdoor option, tell us about both so we can discuss the best fit and a weather backup."],
    ],
  },
  {
    slug: "private-parties",
    name: "Birthdays & Private Parties",
    menu: "Birthdays, backyard parties, and family get-togethers",
    title: "Denver Party Mobile Golf Simulator Rental | Center Cut",
    heading: "Mobile Golf Simulator for Parties",
    description: "Rent a mobile golf simulator for a Denver-area birthday, backyard party, or family get-together. Share your date and venue for a custom quote.",
    tagline: "Make the backyard the place everyone wants to play.",
    alt: "Guests celebrating a backyard birthday with balloons, cake, and a mobile golf simulator",
    quoteType: "Private Party",
    cities: ["castle-rock", "highlands-ranch", "longmont", "arvada", "boulder", "denver"],
    sections: [
      ["Give your guests something to play", "A simulator gives a birthday party, reunion, or weekend get-together an activity guests can drop into throughout the event. Keep it casual with practice swings, or give the competitive guests a quick target challenge."],
      ["Check the space before the party", "Tell us if the party is at home, a clubhouse, or a rented venue. A photo of the proposed setup area or a rough idea of the available floor space and overhead clearance helps us discuss how it can fit."],
    ],
    holiday: {
      heading: "Family and neighborhood holiday gatherings",
      paragraphs: [
        [
          "A family or neighborhood holiday gathering can use the same mobile rental at a house, a clubhouse, or another indoor room. Center Cut Golf Co brings the simulator to the party in ",
          { href: "/locations/castle-rock", label: "Castle Rock" },
          ", ",
          { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
          ", ",
          { href: "/locations/longmont", label: "Longmont" },
          ", or ",
          { href: "/locations/arvada", label: "Arvada" },
          ", then takes it down afterward. If the plan is a yard, name an indoor backup, because the weather is part of the review. Send the date and the address for a ",
          { href: "/book", label: "custom quote" },
          ". Availability and the price are confirmed before booking, and the form does not reserve the date.",
        ],
      ],
    },
  },
  {
    slug: "conferences-trade-shows",
    name: "Conferences & Trade Shows",
    menu: "Exhibitor booths, conference breaks, and receptions",
    title: "Denver Trade Show Mobile Golf Simulator | Center Cut",
    heading: "Golf Simulator for Conferences & Trade Shows",
    description: "Plan a mobile golf simulator for a Denver trade show booth, conference break, or exhibitor reception. Request a quote and discuss venue requirements.",
    tagline: "Give attendees a reason to stop at your booth.",
    alt: "Trade show attendees visiting a branded golf simulator exhibit booth",
    quoteType: "Corporate",
    cities: ["denver", "aurora", "lone-tree", "westminster", "greeley", "fort-collins"],
    sections: [
      ["Keep it easy to join between sessions", "A short target challenge can give visitors an opener for a conversation with your team. For conferences, consider a designated activity area during breaks or an evening networking reception, when attendees have more room to stop and play."],
      ["Check the floor plan and exhibitor rules", "Send the event schedule, booth or activity-area dimensions, and any venue rules about load-in, power, and queuing. That information helps us assess where the simulator could go and whether there is room for spectators and waiting guests."],
    ],
  },
  {
    slug: "tournaments-fundraisers",
    name: "Tournaments & Fundraisers",
    menu: "Charity golf events, sponsor activities, and skills contests",
    title: "Tournament Mobile Golf Simulator | Center Cut",
    heading: "Golf Simulator for Tournaments & Fundraisers",
    description: "Add a skills contest or sponsor activity to a golf tournament or fundraiser in Denver or Northern Colorado. Request a mobile simulator quote.",
    tagline: "Add a contest that keeps guests playing between tee times.",
    alt: "Golf tournament spectators in golf attire cheering around a simulator fundraiser on a course",
    quoteType: "Golf Tournament",
    cities: ["golden", "loveland", "lakewood", "windsor", "greeley", "centennial"],
    sections: [
      ["Add a side event to your schedule", "Use the simulator as a warm-up during check-in, a sponsor station near the clubhouse, or an activity during the post-round reception. A closest-to-the-pin challenge gives guests a quick contest they can join between other parts of the event."],
      ["Plan the format and location", "Share the tournament schedule, expected traffic, and whether the station will be indoors or outside. If it’s for a fundraiser, tell us your goals and how you’d like the contest or sponsor activity to fit into the event."],
    ],
  },
];

function richWordCount(paragraphs: readonly RichText[]) {
  const text = paragraphs.flatMap(parts => parts.map(part => typeof part === "string" ? part : part.label)).join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const corporateHoliday = events.find(event => event.slug === "corporate-events");
const privateHoliday = events.find(event => event.slug === "private-parties");
if (!corporateHoliday?.holiday || !corporateHoliday.faqs || corporateHoliday.faqs.length < 1 || corporateHoliday.faqs.length > 2) {
  throw new Error("Corporate holiday content is incomplete");
}
const corporateWords = richWordCount(corporateHoliday.holiday.paragraphs);
if (corporateWords < 150 || corporateWords > 250) {
  throw new Error(`Corporate holiday section is ${corporateWords} words`);
}
if (!privateHoliday?.holiday || privateHoliday.holiday.paragraphs.length !== 1) {
  throw new Error("Private holiday mention should be one paragraph");
}

export function eventPhoto(slug: string) {
  return `/center-cut/events/optimized/${slug}.webp`;
}

export function eventPhotoSize(slug: string) {
  if (slug === "tournaments-fundraisers") return { width: 1448, height: 1086 };
  return { width: 1672, height: 941 };
}
