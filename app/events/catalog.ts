export const siteUrl = "https://centercutgolfco.com";

export type RichText = readonly (string | { readonly href: string; readonly label: string })[];

export type EventNote = {
  heading: string;
  paragraphs: readonly RichText[];
};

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
  feature?: EventNote;
  holiday?: EventNote;
  seasonal?: EventNote;
  faqHeading?: string;
  faqs?: readonly (readonly [string, string | RichText])[];
};

export const events: readonly EventPage[] = [
  {
    slug: "corporate-events",
    name: "Corporate Events",
    menu: "Team outings, company parties, and client entertainment",
    title: "Corporate Golf Simulator Rental Denver & CO | Center Cut",
    heading: "Corporate Golf Simulator Rental",
    description: "Book a corporate golf simulator rental for client events, holiday parties, and team outings across Denver and Colorado's Front Range. Request a custom quote.",
    tagline: "Center Cut Golf Co brings a corporate golf simulator rental to client events, holiday parties, and team outings in Denver and along Colorado's Front Range.",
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
    seasonal: {
      heading: "Summer company picnics & team outings",
      paragraphs: [
        [
          "A summer company picnic or team outing can give the simulator one station on a lawn, a patio, or an indoor room held as a weather backup. Center Cut Golf Co brings the simulator to the gathering along the Colorado Front Range, from Castle Rock to Wellington, and removes it when the rental ends. A closest-to-the-pin challenge or a few practice swings gives coworkers who do not play a reason to stop by, then return to lunch and the rest of the outing. Short turns keep a long line from building when the whole company is on site at once.",
        ],
        [
          "Picnics in ",
          { href: "/locations/centennial", label: "Centennial" },
          " and staff gatherings in ",
          { href: "/locations/westminster", label: "Westminster" },
          " are often at an office campus, a reserved park shelter, or a hotel lawn. Team outings in ",
          { href: "/locations/broomfield", label: "Broomfield" },
          " and ",
          { href: "/locations/golden", label: "Golden" },
          " may be the afternoon piece of a longer day. If the plan is outside, say so, and name an indoor room you can move to if the weather turns. Tell us the date, the address, the headcount, and the hours you want the station open, plus any notes about power and the path from parking. We review that site and confirm availability and the price before anyone is booked. The ",
          { href: "/book?event=Corporate", label: "quote form" },
          " does not reserve the date. We do not install or sell home simulators.",
        ],
      ],
    },
    faqHeading: "Company event questions",
    faqs: [
      ["Can you bring a golf simulator to an office holiday party in the Denver area?", "Yes. Center Cut Golf Co can review an indoor office, hotel, or other event space for a company holiday party in the Denver area and Northern Colorado, from Castle Rock to Wellington. Use the quote form with the date, address, guest count, and the hours you want it running. We confirm availability, the room, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward."],
      ["What should we plan for a Northern Colorado company holiday party?", "An indoor office or event space is the usual fit, with room for a swing and a few people waiting off to the side. Tell us about power, the door or freight path, and whether you want a short target game during the reception. We look at that specific address, including stops in Fort Collins and the other Northern Colorado cities we serve, and we say whether it looks workable before anyone is booked. We do not install or sell home simulators."],
      ["Can you bring a golf simulator to a summer company picnic?", "Yes. Center Cut Golf Co can review a lawn, patio, or indoor backup room for a company picnic or team outing on the Colorado Front Range, from Castle Rock to Wellington. Use the quote form with the date, address, guest count, and the hours you want the station open. If the plan is outside, describe the surface, power, and an indoor room you can use if the weather changes. We confirm availability, the site, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the outing and removed afterward."],
      ["How should a team outing include people who do not play golf?", "Short turns usually fit a picnic better than a full round. A closest-to-the-pin station lets coworkers take one shot and return to lunch or the rest of the outing. Tell us how many people you expect at the station at once, where they will wait, and whether the setup is on a lawn, a patio, or indoors. We look at that address and say whether it looks workable before anyone is booked. We do not install or sell home simulators."],
      ["How does a corporate golf simulator rental work for a company event or office outing?", "Center Cut Golf Co brings a mobile golf simulator to your office or other event venue for the hours you book, then removes it when the rental ends. Share the date, address, and headcount for a client event, holiday party, or office outing, and say how guests will take turns. We review the space and confirm availability and the price before anyone is booked. Sending the quote form does not reserve the date. The service area is Denver and the Colorado Front Range from Castle Rock to Wellington. We do not install or sell home simulators."],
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
    title: "Golf Simulator Party Rental, Denver & Colorado | Center Cut",
    heading: "Golf Simulator Party Rental",
    description: "Book a golf simulator party in Denver or Northern Colorado for a birthday, reunion, or backyard gathering. Share your date and venue for a custom quote.",
    tagline: "Make the backyard the place everyone wants to play.",
    alt: "Guests celebrating a backyard birthday with balloons, cake, and a mobile golf simulator",
    quoteType: "Private Party",
    cities: ["castle-rock", "highlands-ranch", "longmont", "arvada", "boulder", "denver"],
    sections: [
      ["Give your guests something to play", "A golf simulator party gives a birthday, reunion, or weekend get-together an activity guests can drop into throughout the event. Keep it casual with practice swings, or give the competitive guests a quick target challenge."],
      ["Check the space before the party", "Tell us if the party is at home, a clubhouse, or a rented venue. A photo of the proposed setup area or a rough idea of the available floor space and overhead clearance helps us discuss how it can fit."],
    ],
    feature: {
      heading: "Backyard golf simulator rentals",
      paragraphs: [
        [
          "A backyard golf simulator rental can sit on a driveway, a patio, or a flat yard when the ground is level and guests can swing and wait off to the side. Center Cut Golf Co brings the simulator to birthday parties and neighborhood gatherings on the Colorado Front Range, from Castle Rock to Wellington, and removes it when the rental ends.",
        ],
        [
          "Wind and rain are part of planning an outdoor setup in Colorado. A sudden gust or storm can make an open driveway or patio a poor fit, so gatherings in ",
          { href: "/locations/denver", label: "Denver" },
          ", ",
          { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
          ", and ",
          { href: "/locations/longmont", label: "Longmont" },
          " should plan for a level surface, overhead clearance, nearby power, and an indoor room if the forecast changes. Tell us the date, the address, and the hours you want the station open. We review that site and confirm availability and the price before anyone is booked. ",
          { href: "/book?event=Private%20Party", label: "Request a quote" },
          ". Sending the form does not reserve the date. We do not install or sell home simulators.",
        ],
      ],
    },
    holiday: {
      heading: "Golf simulator holiday parties for family and neighbors",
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
          ", then takes it down afterward. A golf simulator holiday party can stay casual, with short turns so relatives go back to dinner and conversation. Share the floor space and overhead clearance so we can review whether the house, clubhouse, or yard looks workable. If the plan is a yard, name an indoor backup, because the weather is part of the review. Send the date and the address for a ",
          { href: "/book", label: "custom quote" },
          ". Availability and the price are confirmed before booking, and the form does not reserve the date.",
        ],
      ],
    },
    seasonal: {
      heading: "Graduation parties",
      paragraphs: [
        [
          "A spring graduation party on the Colorado Front Range is often an open house. Classmates, cousins, and neighbors stop through a backyard, a clubhouse, or a rented room between photos and cake. Center Cut Golf Co brings a mobile golf simulator to that gathering, from Castle Rock to Wellington, and takes it down when the rental ends. Short turns let a new graduate who has never swung a club take one shot, and they let a relative who already plays try a closest-to-the-pin challenge without turning the afternoon into a full round. People can rotate through while the rest of the party keeps moving.",
        ],
        [
          "High school celebrations in ",
          { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
          " and ",
          { href: "/locations/arvada", label: "Arvada" },
          " are often at a house or an HOA room. College gatherings in ",
          { href: "/locations/boulder", label: "Boulder" },
          " and ",
          { href: "/locations/fort-collins", label: "Fort Collins" },
          " may be at a family home or another indoor venue the graduate's family has reserved. Tell us which kind of space you have, whether the simulator would sit in a yard or inside, and name an indoor backup if the plan depends on the weather. Include the date, the address, about how many guests will come and go, and the hours you want the station open. We review that site and confirm availability and the price before anyone is booked. The ",
          { href: "/book?event=Private%20Party", label: "quote form" },
          " does not reserve the date. We do not install or sell home simulators.",
        ],
      ],
    },
    faqHeading: "Party rental questions",
    faqs: [
      ["Can you bring a golf simulator to a high school or college graduation party?", "Yes. Center Cut Golf Co can review a backyard, clubhouse, or rented room for a graduation open house on the Colorado Front Range, from Castle Rock to Wellington. Use the quote form with the date, address, whether the setup would be outside or indoors, and the hours you want it running. If the party is in a yard, name an indoor backup. We confirm the space, availability, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward. We do not install or sell home simulators."],
      ["What should we plan when graduates and relatives will take turns?", "An open house usually fits short turns better than a long round. A closest-to-the-pin challenge lets people who rarely play take one shot and go back to cake and conversation. Tell us about the room or yard, overhead clearance, power, and where guests will wait so they are not standing in the swing path. We look at that address and say whether it looks workable before anyone is booked."],
      ["Can we book a golf simulator for a holiday party?", [
        "Yes. Center Cut Golf Co can review a house, clubhouse, or rented room for a family or neighborhood holiday party on the Colorado Front Range, from Castle Rock to Wellington. The setup can be indoors or outside. Indoors, a ceiling around 10 feet is a helpful starting point, and some event setups use roughly a 15 ft × 15 ft footprint plus clear space for a safe swing. Exact space still depends on the enclosure and your venue. If the party is in a yard, name an indoor backup and tell us about overhead clearance, level ground, power, and weather. ",
        { href: "/book", label: "Request a quote" },
        " with the date, address, and the hours you want it running. We confirm the space, availability, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward. We do not install or sell home simulators. For a company holiday party, see ",
        { href: "/events/corporate-events", label: "corporate events" },
        ".",
      ]],
      ["How does a backyard golf simulator rental work outdoors?", "Center Cut Golf Co can review a driveway, patio, or flat yard for a backyard golf simulator rental on the Colorado Front Range, from Castle Rock to Wellington. Tell us about the surface, overhead clearance, power, and wind, and name an indoor room if the weather may change. We confirm the site, availability, and the price before booking. Sending the quote form does not reserve the date. The simulator is rented for the gathering and removed afterward. We do not install or sell home simulators."],
      ["Can you bring a birthday golf simulator rental to a house or venue?", "Yes. A birthday golf simulator rental can be part of a party at a house, clubhouse, or rented room in Denver and along Colorado's Front Range, from Castle Rock to Wellington. Short turns let guests take a few swings and return to the rest of the party. Use the quote form with the date, address, about how many guests will come and go, and whether the setup is indoors or outside. We confirm availability and the price before anyone is booked. The form does not reserve the date."],
    ],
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
    seasonal: {
      heading: "Fall tournaments & charity fundraisers",
      paragraphs: [
        [
          "Fall is a common time for a charity scramble, a school or booster fundraiser, and a league's last event of the year. A mobile golf simulator can sit beside that schedule as a closest-to-the-pin or long-drive station during check-in, between groups, or at the reception. Center Cut Golf Co brings the simulator to the course, clubhouse, or other venue on the Colorado Front Range, from Castle Rock to Wellington, and takes it down when the rental ends. Guests who are not playing the round can still take a turn, which helps when a fundraiser includes sponsors, families, and people who do not want a full 18 holes.",
        ],
        [
          "Golf fundraisers in ",
          { href: "/locations/windsor", label: "Windsor" },
          " and ",
          { href: "/locations/golden", label: "Golden" },
          ", charity events in ",
          { href: "/locations/loveland", label: "Loveland" },
          ", and community fundraisers in ",
          { href: "/locations/lakewood", label: "Lakewood" },
          " each need a defined place for the station: an indoor room, a tent the organizer has already arranged, or a level outdoor area with power. Tell us the date, the address, when guests will actually be at the station, and whether this is a school or booster event, another charity, or a season-ending league gathering. Share the contest format you have in mind. We review the site and confirm availability and the price before anyone is booked. The ",
          { href: "/book?event=Golf%20Tournament", label: "quote form" },
          " does not reserve the date. We do not install or sell home simulators.",
        ],
      ],
    },
    faqHeading: "Tournament and fundraiser questions",
    faqs: [
      ["Can a fall tournament add a closest-to-the-pin or long-drive contest?", "Yes. Center Cut Golf Co can review a clubhouse, a tent the organizer has arranged, or another event space for a skills station during a tournament on the Colorado Front Range, from Castle Rock to Wellington. Tell us the date, the address, when guests will visit the station, and whether you want short closest-to-the-pin turns or a long-drive format. We confirm the site, availability, and the price before booking. Sending the quote form does not reserve the date. The simulator is rented for the event and removed afterward."],
      ["Do you bring a simulator to school, booster, or charity fundraisers?", "We can review a school, booster, or other charity fundraiser, and a season-ending league gathering, when the venue is on the Colorado Front Range from Castle Rock to Wellington. Share the address, who will be there, and whether the setup is indoors or outside. If it is outside, include power and a weather backup. We look at that site and say whether it looks workable before anyone is booked. A quote request is not a reservation. We do not install or sell home simulators."],
    ],
  },
];

function richWordCount(paragraphs: readonly RichText[]) {
  const text = paragraphs.flatMap(parts => parts.map(part => typeof part === "string" ? part : part.label)).join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function assertSeasonal(event: EventPage | undefined, heading: string, faqCount: number) {
  if (!event?.seasonal || event.seasonal.heading !== heading || event.faqHeading == null) {
    throw new Error(`Missing section: ${heading}`);
  }
  const words = richWordCount(event.seasonal.paragraphs);
  if (words < 150 || words > 250) throw new Error(`${heading} is ${words} words`);
  const links = event.seasonal.paragraphs.flatMap(parts => parts.filter(part => typeof part !== "string"));
  const cities = links.filter(part => part.href.startsWith("/locations/"));
  const books = links.filter(part => part.href === `/book?event=${encodeURIComponent(event.quoteType)}`);
  if (cities.length < 2 || cities.length > 4) throw new Error(`${heading} has ${cities.length} city links`);
  if (books.length !== 1) throw new Error(`${heading} needs one quote link for ${event.quoteType}`);
  if (!event.faqs || event.faqs.length !== faqCount) throw new Error(`${heading} FAQs are incomplete`);
}

const corporateHoliday = events.find(event => event.slug === "corporate-events");
const privateHoliday = events.find(event => event.slug === "private-parties");
const tournamentEvent = events.find(event => event.slug === "tournaments-fundraisers");
if (!corporateHoliday?.holiday || !corporateHoliday.faqs || corporateHoliday.faqs.length !== 5) {
  throw new Error("Corporate event content is incomplete");
}
const corporateWords = richWordCount(corporateHoliday.holiday.paragraphs);
if (corporateWords < 150 || corporateWords > 250) {
  throw new Error(`Corporate holiday section is ${corporateWords} words`);
}
if (!privateHoliday?.holiday || privateHoliday.holiday.paragraphs.length !== 1) {
  throw new Error("Private holiday mention should be one paragraph");
}
assertSeasonal(corporateHoliday, "Summer company picnics & team outings", 5);
assertSeasonal(privateHoliday, "Graduation parties", 5);
assertSeasonal(tournamentEvent, "Fall tournaments & charity fundraisers", 2);
if (!privateHoliday?.feature || privateHoliday.feature.heading !== "Backyard golf simulator rentals") {
  throw new Error("Private party backyard section is missing");
}
const backyardBook = privateHoliday.feature.paragraphs.flatMap(parts => parts.filter(part => typeof part !== "string")).find(part => part.href.startsWith("/book"));
if (!backyardBook) throw new Error("Backyard section needs a quote link");

export function eventPhoto(slug: string) {
  return `/center-cut/events/optimized/${slug}.webp`;
}

export function eventPhotoSize(slug: string) {
  if (slug === "tournaments-fundraisers") return { width: 1448, height: 1086 };
  return { width: 1672, height: 941 };
}
