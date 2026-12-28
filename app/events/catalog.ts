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
    feature: {
      heading: "When the company gathering is a conference or trade show",
      paragraphs: [
        [
          "A team outing or office holiday party is not the same review as a booth on a show floor. If the gathering is a conference break, a convention booth, or an evening exhibitor reception, use the ",
          { href: "/events/conferences-trade-shows", label: "trade show golf simulator rental" },
          " guide. That page covers exhibitor-manual questions, queue flow, and the difference between a booth, an activity area, and a reception. A corporate quote can still start on the ",
          { href: "/book?event=Corporate", label: "corporate quote form" },
          ". Say which kind of event you are hosting so the space and the rules are reviewed for that floor.",
        ],
      ],
    },
    faqHeading: "Company event questions",
    faqs: [
      ["Can you bring a golf simulator to an office holiday party in the Denver area?", "Yes. Center Cut Golf Co can review an indoor office, hotel, or other event space for a company holiday party in the Denver area and Northern Colorado, from Castle Rock to Wellington. Use the quote form with the date, address, guest count, and the hours you want it running. We confirm availability, the room, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward."],
      ["What should we plan for a Northern Colorado company holiday party?", "An indoor office or event space can work, with room for a swing and a few people waiting off to the side. Tell us about power, the door or freight path, and whether you want a short target game during the reception. We look at that specific address, including stops in Fort Collins and the other Northern Colorado cities we serve, and we say whether it looks workable before anyone is booked. We do not install or sell home simulators."],
      ["Can you bring a golf simulator to a summer company picnic?", "Yes. Center Cut Golf Co can review a lawn, patio, or indoor backup room for a company picnic or team outing on the Colorado Front Range, from Castle Rock to Wellington. Use the quote form with the date, address, guest count, and the hours you want the station open. If the plan is outside, describe the surface, power, and an indoor room you can use if the weather changes. We confirm availability, the site, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the outing and removed afterward."],
      ["How should a team outing include people who do not play golf?", "Short turns usually fit a picnic better than a full round. A closest-to-the-pin station lets coworkers take one shot and return to lunch or the rest of the outing. Tell us how many people you expect at the station at once, where they will wait, and whether the setup is on a lawn, a patio, or indoors. We look at that address and say whether it looks workable before anyone is booked. We do not install or sell home simulators."],
      ["How does a corporate golf simulator rental work for a company event or office outing?", "Center Cut Golf Co brings a mobile golf simulator to your office or other event venue for the hours you book, then removes it when the rental ends. Share the date, address, and headcount for a client event, holiday party, or office outing, and say how guests will take turns. We review the space and confirm availability and the price before anyone is booked. Sending the quote form does not reserve the date. The service area is Denver and the Colorado Front Range from Castle Rock to Wellington. We do not install or sell home simulators."],
    ],
  },
  {
    slug: "weddings",
    name: "Weddings",
    menu: "Cocktail hours, receptions, and wedding weekends",
    title: "Wedding Golf Simulator Rental Colorado | Center Cut",
    heading: "Wedding Golf Simulator Rental",
    description: "Wedding golf simulator rental for a Colorado cocktail hour, reception, or welcome party. We bring the simulator to your venue. Request a quote.",
    tagline: "A wedding golf simulator rental brings a short golf station to the celebration you are already hosting.",
    alt: "Bridesmaid swinging at a golf simulator as the wedding party cheers at an indoor reception",
    quoteType: "Wedding",
    cities: ["castle-rock", "parker", "littleton", "boulder", "loveland", "denver"],
    sections: [
      ["Use the cocktail hour while the wedding party is away", "Cocktail hour is often the easiest window. The wedding party is usually in photos, and guests already have a reason to wander. A few practice shots or a short target challenge give people something to do before dinner. Keep each turn brief so the line stays short. Tell us when photos end and when guests are seated, because that gap is the play window the quote is built around."],
      ["Keep the reception moving around dinner and speeches", "During the reception, the station works best away from the head table, the dance floor, and the path servers use. Guests can drop in after dinner or between speeches if the timeline leaves a quiet stretch. If you want the simulator open only for part of the evening, say which hours, and include setup and teardown inside the time you have the room."],
      ["Welcome parties and rehearsal evenings", "A welcome party or rehearsal dinner is often smaller than the wedding, and a looser rotation can work: people take a swing, then go back to conversation. These gatherings may be at a house, a restaurant room, or a hotel the night before. Name that address separately if it is not the wedding venue. We review each site on its own, including the path from parking."],
      ["Mixed skill levels, families, and kids", "Wedding guest lists usually mix people who play often with people who have never held a club. Short turns and a simple target keep both groups in the same activity. Tell us if children will play. Whether clubs are included, including left-handed or youth options, is confirmed in the quote. People who only want to watch still need a place to stand outside the swing path."],
      ["What to ask the venue and the planner", "Ask whether a third-party activity is allowed, and whether the venue needs a floor plan, vendor arrival window, or proof of insurance. Ask where load-in happens, and where guests can wait without blocking a hallway. Ask the planner how cocktail hour, dinner, and speeches are timed, and whether an outdoor site already has an indoor backup. Send those answers with the quote. Space, power, access, and price are confirmed before anyone is booked."],
      ["Indoor rooms, outdoor sites, and a weather backup", "An indoor reception room is the simpler plan when the weather is uncertain. A patio, lawn, or tent can be reviewed when the ground is level, overhead clearance is workable, and power is nearby. Name the indoor room you would move to if the outdoor plan fails, and share photos of both spots. A public park lawn, a trail, or a sidewalk is not a setup site unless the property has approved the equipment."],
      ["What to send for a wedding quote", "Send the wedding date, the venue address, about how many guests, and the hours you want the station open. Say whether the plan is a cocktail hour, a reception, a welcome party, or more than one of those. Include indoor or outdoor placement, venue rules you already have, and a weather backup if part of the day is outside. The quote form does not reserve the date. We do not install or sell home simulators."],
    ],
    feature: {
      heading: "Wedding weekends on the Colorado Front Range",
      paragraphs: [
        [
          "A wedding golf simulator rental is one station inside a day that already has a venue and a schedule. Center Cut Golf Co travels from Castle Rock to Wellington. A reception in ",
          { href: "/locations/denver", label: "Denver" },
          ", a South Metro celebration in ",
          { href: "/locations/castle-rock", label: "Castle Rock" },
          ", or a wedding in ",
          { href: "/locations/parker", label: "Parker" },
          ", ",
          { href: "/locations/boulder", label: "Boulder" },
          ", or ",
          { href: "/locations/loveland", label: "Loveland" },
          " is reviewed at that address. The city name on the invitation is not a substitute for the street, the load-in path, and the hours the room is yours.",
        ],
        [
          "If the format is still open, start with the ",
          { href: "/events", label: "event guides" },
          ". For the wedding itself, put the date, the venue, the guest count, and the play window on the ",
          { href: "/book?event=Wedding", label: "wedding quote form" },
          ". Sending the form does not hold the date. Availability, the room, and the price are confirmed before booking.",
        ],
      ],
    },
    faqHeading: "Wedding rental questions",
    faqs: [
      ["Can a wedding golf simulator rental fit a cocktail hour?", "Yes, when the room leaves space for a swing and a short line, and when the cocktail hour covers setup, a few turns, and teardown if needed. Tell us when photos end and when guests sit down. We review that window, the venue, and the date before anyone is booked. Sending the quote form does not reserve the date."],
      ["Can guests who do not golf, including kids, take a turn?", "Yes. Short turns and a simple target let first-time golfers join without a full round. Tell us if children will play. Whether clubs are included, including youth or left-handed options, is confirmed in the quote. People who only want to watch need a place to stand outside the swing path."],
      ["What should we ask the venue and the planner before we request a quote?", "Ask whether a third-party activity is allowed, where load-in happens, and whether the venue wants a floor plan or insurance documents. Ask the planner how cocktail hour, dinner, and speeches are timed, and name an indoor backup if any part of the day is outside. Space, power, access, and price are confirmed in the quote."],
      ["What should we send for a wedding golf simulator rental quote?", "Send the wedding date, the venue address, about how many guests, the hours you want the station open, and whether the plan is indoors or outside. Say if this is a cocktail hour, a reception, a welcome party, or a rehearsal evening. Center Cut Golf Co brings the simulator for the event and removes it afterward. We do not install or sell home simulators."],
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
      ["How a golf simulator party works", "A golf simulator party starts with a quote request: the date, the address, about how many guests, and the hours you want play available. We review that site for space, power, access, and whether the plan is indoors or outside. If the date and the room work, we set up at the party, keep turns short so guests can play and then return to food or conversation, and take the simulator down when the rental ends. Sending the form does not reserve the date."],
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
          ". We do not install or sell home simulators.",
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
          ". Availability and the price are confirmed before booking.",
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
          " may be at a family home or another indoor venue the graduate's family has reserved. Tell us which kind of space you have, whether the simulator would sit in a yard or inside, and name an indoor backup if the plan depends on the weather. Include the date, the address, about how many guests will come and go, and the hours you want the station open. We review that site and confirm availability and the price before anyone is booked. Start that review on the ",
          { href: "/book?event=Private%20Party", label: "quote form" },
          ", and include photos if the setup would be outside.",
        ],
      ],
    },
    faqHeading: "Party rental questions",
    faqs: [
      ["Can you bring a golf simulator to a high school or college graduation party?", "Yes. Center Cut Golf Co can review a backyard, clubhouse, or rented room for a graduation open house on the Colorado Front Range, from Castle Rock to Wellington. Use the quote form with the date, address, whether the setup would be outside or indoors, and the hours you want it running. If the party is in a yard, name an indoor backup. We confirm the space, availability, and the price before booking. The simulator is rented for the party and removed afterward."],
      ["What should we plan when graduates and relatives will take turns?", "An open house usually fits short turns better than a long round. A closest-to-the-pin challenge lets people who rarely play take one shot and go back to cake and conversation. Tell us about the room or yard, overhead clearance, power, and where guests will wait so they are not standing in the swing path. We look at that address and say whether it looks workable before anyone is booked."],
      ["Can we book a golf simulator for a holiday party?", [
        "Yes. Center Cut Golf Co can review a house, clubhouse, or rented room for a family or neighborhood holiday party on the Colorado Front Range, from Castle Rock to Wellington. The setup can be indoors or outside. Indoors, a ceiling around 10 feet is a helpful starting point, and some event setups use roughly a 15 ft × 15 ft footprint plus clear space for a safe swing. Exact space still depends on the enclosure and your venue. If the party is in a yard, name an indoor backup and tell us about overhead clearance, level ground, power, and weather. ",
        { href: "/book", label: "Request a quote" },
        " with the date, address, and the hours you want it running. We confirm the space, availability, and the price before booking. Sending the form does not reserve the date. The simulator is rented for the party and removed afterward. We do not install or sell home simulators. For a company holiday party, see ",
        { href: "/events/corporate-events", label: "corporate events" },
        ".",
      ]],
      ["How does a backyard golf simulator rental work outdoors?", "Center Cut Golf Co can review a driveway, patio, or flat yard for a backyard golf simulator rental on the Colorado Front Range, from Castle Rock to Wellington. Tell us about the surface, overhead clearance, power, and wind, and name an indoor room if the weather may change. We confirm the site, availability, and the price before booking. The simulator is rented for the gathering and removed afterward."],
      ["Can you bring a birthday golf simulator rental to a house or venue?", "Yes. A birthday golf simulator rental can be part of a party at a house, clubhouse, or rented room in Denver and along Colorado's Front Range, from Castle Rock to Wellington. Short turns let guests take a few swings and return to the rest of the party. Use the quote form with the date, address, about how many guests will come and go, and whether the setup is indoors or outside. We confirm availability and the price before anyone is booked."],
    ],
  },
  {
    slug: "conferences-trade-shows",
    name: "Conferences & Trade Shows",
    menu: "Exhibitor booths, conference breaks, and receptions",
    title: "Trade Show Golf Simulator Rental Denver | Center Cut",
    heading: "Trade Show Golf Simulator Rental",
    description: "Trade show golf simulator rental for a Denver booth, conference break, or evening reception. Share the floor plan and exhibitor rules for a quote.",
    tagline: "A trade show golf simulator rental gives attendees a short virtual golf turn at a booth, a conference activity area, or an evening reception, then a reason to talk with your team.",
    alt: "Trade show attendees visiting a branded golf simulator exhibit booth",
    quoteType: "Corporate",
    cities: ["denver", "aurora", "lone-tree", "westminster", "greeley", "fort-collins"],
    sections: [
      ["A booth, an activity area, or an evening reception", "Those three placements are different reviews. A booth has to hold the swing, the people waiting, and your staff conversation without spilling into the aisle. A conference activity area can sit off the session rooms during a break. An evening reception usually has more room to stop and play. Tell us which of those you are planning. A convention floor, a hotel ballroom, and a company suite do not share the same load-in."],
      ["Questions from the exhibitor manual", "Read the exhibitor manual before you request a quote, and send the pages that apply. Ask about load-in and move-out windows, and how power is ordered if the booth does not already include it. Ask about height limits and whether the floor plan shows a clear activity footprint. Ask where a line may form, and whether the aisle has to stay open. We do not assume a show will allow the equipment."],
      ["Queue flow and a conversation after the swing", "A short virtual golf turn works better than a long round on a show floor. Give visitors one or two shots, then a place to step aside so your team can talk. The line should stay inside the space you control. If the booth is small, an activity area or a reception may fit better. Tell us peak traffic, and whether you want a target challenge or casual swings. Available games are confirmed in the quote."],
      ["A planning timeline that leaves room for the venue", "Start with the show dates, the hall, and the assigned booth or room. Request the exhibitor manual as soon as you have it, and send a floor plan if the organizer provides one. Ask about power, height, and load-in early enough that a no is still useful. A quote request does not reserve the date. Leave setup and teardown inside the hours the hall gives exhibitors."],
      ["Conferences, conventions, and company meetings", "A conference break, a convention booth, and a client reception can all use the same mobile rental, and they still need different notes. Conference attendees often move in waves between sessions. Convention traffic can stay heavy for hours. Say which schedule you have. Virtual golf is the activity. The conversation with your team is the reason to stop."],
      ["What to send for a trade show quote", "Send the event name, the dates, the venue address, the booth or room assignment, and the hours you want play available. Summarize the exhibitor rules on load-in, power, height, and queuing. Say whether this is a booth, an activity area, or an evening reception. Space, power, access, and price are confirmed in the quote. We do not install or sell home simulators."],
    ],
    feature: {
      heading: "Trade shows and conferences along the Front Range",
      paragraphs: [
        [
          "A trade show golf simulator rental is reviewed at the hall or hotel, not from the city name alone. Center Cut Golf Co travels from Castle Rock to Wellington. A Denver convention or conference is often a downtown hotel, a meeting room, or a show floor, and those notes are on the ",
          { href: "/locations/denver", label: "Denver" },
          " guide. An ",
          { href: "/locations/aurora", label: "Aurora" },
          " campus, a ",
          { href: "/locations/lone-tree", label: "Lone Tree" },
          " hotel, a ",
          { href: "/locations/westminster", label: "Westminster" },
          " meeting room, a ",
          { href: "/locations/greeley", label: "Greeley" },
          " exhibition, or a ",
          { href: "/locations/fort-collins", label: "Fort Collins" },
          " conference still needs the assigned space and the organizer's rules.",
        ],
        [
          "A company party that is not a show belongs with ",
          { href: "/events/corporate-events", label: "corporate events" },
          ". If the format is still open, use the ",
          { href: "/events", label: "event guides" },
          ". For a booth, a conference break, or an evening reception, put the dates, the venue, and the exhibitor notes on the ",
          { href: "/book?event=Corporate", label: "corporate quote form" },
          ". Sending the form does not hold the date.",
        ],
      ],
    },
    faqHeading: "Trade show and conference questions",
    faqs: [
      ["Can a trade show golf simulator rental go in an exhibitor booth?", "It can be reviewed when the booth leaves room for a safe swing, a short line, and a conversation that stays inside your space. Send the booth dimensions, the exhibitor manual, power notes, height limits, and the load-in window. We say whether the footprint looks workable before anyone is booked. A quote request does not reserve the date."],
      ["Is a conference activity area or evening reception easier than a booth?", "Often the room is less constrained than a booth, but the venue rules still apply. A conference break can use short turns while attendees move between sessions. An evening reception can give people more time to play and talk. Tell us which schedule you have, where the line would form, and whether the space is a ballroom, a meeting room, or a show floor."],
      ["What exhibitor-manual details should we send?", "Send the load-in and move-out windows, how power is ordered, any height or hanging limits, the floor plan, and the rules for queuing and aisles. If the hall requires insurance documents, send the wording the organizer gave you. Coverage is confirmed before any insurance commitment is made. Space, power, access, and price are confirmed in the quote."],
      ["How does virtual golf help a conversation at a convention or conference?", "A short virtual golf turn gives a visitor a reason to stop, then a natural pause for your team to talk. Keep the turn brief so the line moves. Tell us the peak hours, the assigned space, and whether you want a target challenge or casual swings. Center Cut Golf Co brings the simulator for the event and removes it afterward. We do not install or sell home simulators."],
    ],
  },
  {
    slug: "tournaments-fundraisers",
    name: "Tournaments & Fundraisers",
    menu: "Charity golf events, sponsor activities, and skills contests",
    title: "Golf Simulator Tournament Rental | Fundraisers | Center Cut",
    heading: "Golf Simulator Tournament Rental and Fundraisers",
    description: "Golf simulator tournament rental and golf fundraisers from Castle Rock to Wellington. Closest-to-the-pin, longest drive, and team scoring. Request a quote.",
    tagline: "A golf simulator tournament rental adds a skills contest to a golf fundraiser you are already hosting.",
    alt: "Golf tournament spectators in golf attire cheering around a simulator fundraiser on a course",
    quoteType: "Golf Tournament",
    cities: ["golden", "centennial", "lone-tree", "arvada", "windsor", "lakewood"],
    sections: [
      ["Add a golf simulator tournament rental to the day", "A golf simulator tournament rental is a mobile station at a golf fundraiser, a charity outing, a school or booster event, or a league gathering. Center Cut Golf Co brings the simulator to the course, clubhouse, or other venue and takes it down when the rental ends. Use it during check-in, as a sponsor station near the clubhouse, or at the post-round reception. Guests who are not playing a full round can still take a turn. We do not install or sell home simulators."],
      ["Closest-to-the-pin, longest drive, and team scoring", "Closest-to-the-pin challenges, longest-drive contests, and team competitions can be discussed. A closest-to-the-pin station gives guests a short contest between other parts of the event. Team scoring can group a company, a sponsor table, or a scramble team without a full simulated round. Available games, scoring, and leaderboard options depend on the final equipment and the event plan."],
      ["Plan the flow by guest count", "Share about how many guests will visit the station, how many will only watch, and the hours the station can stay open. A larger guest list usually needs shorter turns, a clear place to wait, and a window that does not collide with tee times, dinner, or awards. Setup and teardown sit inside the hours the host controls. We do not publish a guests-per-hour rate."],
      ["Indoor rooms, tents, and outdoor stations", "An indoor clubhouse or event room is the simpler plan when weather is uncertain. A tent the organizer has already arranged, or a level outdoor area with power, can be reviewed when the ground, overhead clearance, and a weather backup are workable. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point indoors. Those figures are planning estimates."],
      ["Planning questions for a golf fundraiser", "Ask the course or venue whether a third-party activity is allowed, where load-in happens, and whether they want a floor plan or insurance documents. If the fundraiser includes a raffle, a prize drawing, or another contest of chance, the organizer should check the rules that apply. This page is not legal advice. Keep contest rules separate from tickets or donations."],
      ["What to send for a tournament or fundraiser quote", "Send the date, the venue address, about how many guests, the hours you want the station open, and whether the plan is indoors or outside. Say whether this is a golf tournament, a charity fundraiser, a school or booster event, or a league gathering. Include the contest format and a weather backup if part of the day is outside. The quote form does not reserve the date."],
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
    feature: {
      heading: "Golf fundraisers in Lone Tree, Centennial, Arvada, and Golden",
      paragraphs: [
        [
          "A golf simulator tournament rental is reviewed at the venue, not from the city name alone. Center Cut Golf Co travels from Castle Rock to Wellington. A company golf day in ",
          { href: "/locations/lone-tree", label: "Lone Tree" },
          ", a campus fundraiser in ",
          { href: "/locations/centennial", label: "Centennial" },
          ", a school or booster event in ",
          { href: "/locations/arvada", label: "Arvada" },
          ", or a golf outing in ",
          { href: "/locations/golden", label: "Golden" },
          " still needs the street, the load-in path, and the hours guests will be at the station.",
        ],
        [
          "If the format is still open, start with the ",
          { href: "/events", label: "event guides" },
          ". For a tournament or golf fundraiser, put the date, the venue, the guest count, and the contest format on the ",
          { href: "/book?event=Golf%20Tournament", label: "tournament quote form" },
          ". Sending the form does not hold the date. Availability, the site, and the price are confirmed before booking.",
        ],
      ],
    },
    faqHeading: "Tournament and fundraiser questions",
    faqs: [
      ["Can a fall tournament add a closest-to-the-pin or long-drive contest?", "Yes. Center Cut Golf Co can review a clubhouse, a tent the organizer has arranged, or another event space for a skills station during a tournament from Castle Rock to Wellington. Tell us the date, the address, when guests will visit the station, and whether you want closest-to-the-pin turns or a long-drive format. Sending the quote form does not reserve the date."],
      ["Do you bring a simulator to school, booster, or charity fundraisers?", "We can review a school, booster, or other charity fundraiser, and a season-ending league gathering, from Castle Rock to Wellington. Share the address, who will be there, and whether the setup is indoors or outside. If it is outside, include power and a weather backup. A quote request is not a reservation. We do not install or sell home simulators."],
      ["How should we plan a golf simulator tournament rental around guest count?", "Share about how many guests will play, how many will watch, and the hours the station can stay open. A larger guest list usually needs shorter turns and a clear waiting area. We do not publish a guests-per-hour rate. The quote follows the play window, the format, and the site."],
      ["Can a golf fundraiser use team scoring on the simulator?", "Team scoring can be discussed when the event plan supports it. Available games, scoring, and leaderboard options depend on the final equipment and the event plan. If the fundraiser also includes a raffle or prize drawing, the organizer should check the rules that apply. This page is not legal advice."],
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
assertSeasonal(tournamentEvent, "Fall tournaments & charity fundraisers", 4);
if (!tournamentEvent?.feature || tournamentEvent.feature.heading !== "Golf fundraisers in Lone Tree, Centennial, Arvada, and Golden") {
  throw new Error("Tournament feature section is missing");
}
if (tournamentEvent.heading !== "Golf Simulator Tournament Rental and Fundraisers") {
  throw new Error("Tournament heading changed");
}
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
