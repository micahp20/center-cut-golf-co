import { events, type RichText } from "../events/catalog";
import { cityDescription, cityTitle } from "../seo";

export type LocationNote = {
  heading: string;
  paragraphs: readonly RichText[];
};

export type Location = {
  slug: string;
  city: string;
  region: string;
  angle: string;
  title?: string;
  description?: string;
  local: readonly string[];
  venue: string;
  planning: string;
  format: string;
  notes?: readonly LocationNote[];
  faqs: readonly (readonly [string, string])[];
  nearby: readonly string[];
  events: readonly string[];
  image: string;
};

export const locations: Location[] = [
  {
    slug: "denver",
    city: "Denver",
    region: "Denver Metro",
    angle: "Conference receptions, corporate celebrations, and private events",
    title: "Golf Simulator Rental Denver | Mobile Events | Center Cut",
    description: "Golf simulator rental in Denver for corporate events, private parties, weddings, and fundraisers. We bring the simulator to your venue. Request a quote.",
    local: [
      "Denver is the City and County of Denver and the capital of Colorado, in the middle of the metro area we cover. Events here are often in downtown hotels, office buildings, ballrooms, and private homes in the city's neighborhoods. Center Cut Golf Co brings a mobile simulator to the venue for the event and takes it down afterward. We do not install home simulators, and we do not sell them.",
      "A conference reception, a company celebration, or a private party can all use a short golf activity between the rest of the program. Guests who rarely play can take a turn without committing to a full round. Downtown plans usually depend on a loading dock or freight elevator, a vendor arrival window, and a place for people to wait that does not block a hallway. Send the address and those details with the quote form. We review the space and the date before anyone is booked, and the price is prepared for that event.",
    ],
    venue: "Denver event plans can range from office receptions and hotel ballrooms to private celebrations. A mobile simulator can give guests an activity between presentations, dining, and conversation.",
    planning: "If the event is downtown, share loading-dock access, freight elevator details, vendor arrival windows, and where guests can line up safely.",
    format: "For a networking reception, consider short closest-to-the-pin turns rather than a long round. For a private gathering, a casual driving-range challenge lets guests play at their own pace.",
    notes: [
      {
        heading: "Golf simulator rental for Denver events",
        paragraphs: [
          [
            "A golf simulator rental in Denver is one station inside an event that already has a room, a guest list, and a schedule. The right next page depends on how that day is organized.",
          ],
          [
            "A team outing, a client reception, or a year-end company party is a ",
            { href: "/events/corporate-events", label: "corporate event" },
            ". The station usually sits indoors, and the hours have to fit around remarks or a meal. A December company party is part of that same guide. A conference break, an exhibitor booth, or a networking reception is a separate review, because show rules and the activity footprint decide whether a swing fits. Those limits are on the ",
            { href: "/events/conferences-trade-shows", label: "trade show golf simulator rental" },
            " guide.",
          ],
          [
            "A birthday, reunion, or family holiday party at a house, a clubhouse, or a rented room belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A cocktail hour or reception belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". A skills station during check-in or after a round belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Say when guests will be at the station, because that window is what the quote is built around.",
          ],
          [
            "If the address is in ",
            { href: "/locations/lakewood", label: "Lakewood" },
            ", ",
            { href: "/locations/aurora", label: "Aurora" },
            ", ",
            { href: "/locations/englewood", label: "Englewood" },
            ", or ",
            { href: "/locations/westminster", label: "Westminster" },
            ", use that city guide. For a Denver street, name the event type on the ",
            { href: "/book", label: "quote form" },
            ", or start from the ",
            { href: "/events", label: "event guides" },
            " if the format is still open. A short window can follow the ",
            { href: "/", label: "hourly golf simulator rental" },
            " notes on the home page. This Denver page does not list an hourly rate.",
          ],
        ],
      },
      {
        heading: "Indoor or outdoor setups in Denver",
        paragraphs: [
          [
            "An indoor golf simulator rental is the setup to describe first. Offices, hotel and event-venue rooms, a private room in a house, and a private event room at a restaurant or brewery can all be reviewed. These are types of space, not partner venues. The building has to allow the equipment, with room for a swing and a few people waiting out of the way.",
          ],
          [
            "Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. The real fit depends on the enclosure and the guests. Share the dimensions, the nearest outlet, and anything overhead. Electrical needs are confirmed before the event.",
          ],
          [
            "Outdoors means a backyard, a patio, or a lawn the property has approved. It needs level ground, overhead clearance, and power nearby, plus an indoor backup if the weather turns. A sidewalk, a park, or a plaza without vendor approval is not a setup. A downtown building and a neighborhood house do not share a carry-in, so the planning notes above are the place for docks, elevators, and arrival windows. Send a photo of the spot you have in mind.",
          ],
        ],
      },
      {
        heading: "How booking works",
        paragraphs: [
          [
            "A Denver booking has three steps: the quote, a confirmation of the details, and setup and teardown on the event day. Asking for a quote does not hold the date.",
          ],
          [
            "Start with the ",
            { href: "/book", label: "quote form" },
            ". Include the date, the venue address, the event type, about how many guests, the hours you want the simulator running, and whether it would be indoors or outside. Add space limits or venue rules you already know. No payment is required to ask.",
          ],
          [
            "We review that request and follow up by email about availability, setup, and pricing. The price is prepared for that event from the date, the location, the rental duration, the setup, any staffing, and the experience you want. This page does not list a flat rate. If the venue wants insurance documents, send the requirements they gave you. Coverage is confirmed before any insurance commitment is made. The event is confirmed separately, and rescheduling, cancellation, deposit, and refund terms are in the written booking agreement.",
          ],
          [
            "On the day, we coordinate arrival, load-in, setup, and breakdown with you or the venue. Tell us about docks, stairs, elevators, parking limits, and any setup window. The simulator leaves when the rental ends. Center Cut Golf Co does not install a home simulator, and it does not sell one.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Denver for events?", "Yes. Denver is inside the area we travel for events, from Castle Rock north to Wellington. The simulator goes to your venue for the date you request. It is a rental for that gathering, not a system left behind in a house. Use the quote form and include the address, whether the setup would be indoors or outside, the guest count, and the hours you want it running. We look at access, power, and space before confirming. Pricing is quoted for the event rather than published as a flat rate."],
      ["What kinds of Denver settings are worth asking about?", "Hotel ballrooms, office receptions, conference socials, and private celebrations are the settings we can review. The right format depends on the room and the schedule. A networking hour usually fits short turns. A private party can be more casual. The venue has to allow the equipment, and there has to be room for a swing plus a few people watching. Tell us which kind of space you have when you request a quote so we can say whether it looks workable."],
      ["What should I ask my Denver venue about?", "Ask about load-in, parking, power, floor protection, and the permitted activity footprint. Send these details with your inquiry so setup feasibility can be assessed."],
      ["What is an event golf simulator rental in Denver?", "It is a mobile simulator at a gathering you are already hosting, not a bay guests drive to and not a system left in a house. Company events, private parties, weddings, conferences, and fundraisers can be reviewed when the room works. Put the Denver address, the date, and the hours on the quote form. Access, power, and space are checked before the date is confirmed, and the price is only for that booking."],
      ["Can the setup be in a Denver house rather than a hotel or office?", "Yes. A house needs a room or a level yard, a path from the street, overhead clearance, and a nearby outlet. A hotel ballroom or an office is reviewed with that building's load-in rules and a waiting spot out of the swing. A restaurant or brewery event room has to be a defined area the business has approved. Send photos or rough dimensions, and name an indoor backup if any of the plan is outside."],
      ["What happens if a Denver outdoor plan loses the weather?", "Name the backup when you request the quote, and describe both the outdoor spot and the indoor room if you have both. Rescheduling, cancellation, deposit, and refund terms are in the written booking agreement. Read them before you confirm."],
    ],
    nearby: ["aurora", "lakewood", "westminster", "arvada", "thornton", "cherry-hills-village"],
    events: ["corporate-events", "conferences-trade-shows", "private-parties", "weddings", "tournaments-fundraisers"],
    image: "corporate-events",
  },
  {
    slug: "castle-rock",
    city: "Castle Rock",
    region: "South Metro",
    angle: "Wedding receptions, birthdays, and private celebrations",
    title: "Castle Rock, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rental in Castle Rock, CO for weddings, parties, and company events. Mobile setup at your venue, not a walk-in bay. Request a custom quote.",
    local: [
      "Castle Rock is the Douglas County seat, on I-25 south of Castle Pines. It is the southern end of the area Center Cut Golf Co travels, from Castle Rock north to Wellington. Downtown sits just east of the interstate, around Wilcox Street, Perry Street, and Festival Park. The Meadows and Red Hawk are west of I-25. Crystal Valley and Plum Creek are toward the south end. The rental comes to the event you are already hosting. It is not a home installation, and it is not equipment for sale.",
      "A wedding reception, a birthday, or a neighborhood gathering can use a mobile station at a house, a covered patio, an HOA clubhouse, or an indoor event room. The ground needs to be level, the path from the street needs to be realistic, and there needs to be room for a swing and a few people waiting off to the side. Weather matters outside, so name an indoor backup. Send photos with the quote form. We confirm travel to Castle Rock, the site, and the price for that date before booking.",
      "Downtown blocks, a Meadows clubhouse, and a Crystal Valley yard are different carry-ins. Downtown often means street parking and a reserved room. A west-side neighborhood may have a longer driveway and HOA vendor rules. A south-end house may have more open sky and still need a photo of the surface and anything overhead. Say which site you have, including stairs, gates, and where guests would stand.",
    ],
    venue: "For a Castle Rock wedding or a hosted neighborhood celebration, golf can be part of the reception rather than a separate outing.",
    planning: "Let us know whether the proposed setup is indoors, on a covered patio, or in a backyard. Include dimensions, ground conditions, and a weather backup for outdoor plans.",
    format: "A relaxed target challenge works during a wedding cocktail hour, while a friendly scoreboard can make a birthday gathering more interactive.",
    notes: [
      {
        heading: "Castle Rock golf simulator rental at the gathering",
        paragraphs: [
          [
            "A Castle Rock golf simulator rental is a mobile station at a gathering you are already hosting. People searching for indoor golf in Castle Rock are often looking for a bay they can walk into. Center Cut Golf Co is not a walk-in facility. We bring the simulator to the event and take it down when the rental ends.",
          ],
          [
            "A cocktail hour or reception belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". A birthday, reunion, or backyard celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A team outing or client reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". Name the hours guests will be at the station, because that play window is what a Castle Rock quote is built around.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Castle Rock address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. A Castle Rock request is reviewed before anyone is booked. We do not install or sell home simulators.",
          ],
        ],
      },
      {
        heading: "Indoor golf searches, downtown rooms, and neighborhood setups",
        paragraphs: [
          [
            "If the search was for indoor golf in Castle Rock, this service is still an event rental. There is no public bay and no walk-in appointment. An indoor room at the event can still be the right plan: a reserved reception room, a clubhouse, or a room in a house. The building has to allow the equipment, with space for a swing and a few people waiting. Space, power, and access are confirmed in the quote.",
          ],
          [
            "Festival Park, at 300 Second Street, is downtown Castle Rock's public gathering place. Philip S. Miller Park, at 1375 W. Plum Creek Parkway, is a regional park west of downtown. Those parks, the East Plum Creek Trail, and the Outlets at Castle Rock are landmarks for directions. A park visit, a trail walk, or a shopping trip is not approval to place a simulator. We review a private address, or a room where the host already has permission for a vendor.",
          ],
          [
            "If the address is in ",
            { href: "/locations/castle-pines", label: "Castle Pines" },
            ", ",
            { href: "/locations/parker", label: "Parker" },
            ", ",
            { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
            ", ",
            { href: "/locations/lone-tree", label: "Lone Tree" },
            ", or ",
            { href: "/locations/littleton", label: "Littleton" },
            ", use that city guide. Castle Rock sits at the south end of that South Metro group, and guests may drive in from more than one of those communities. Put the venue street on the form so travel and setup are reviewed for that site. Colorado Springs is outside the area we cover.",
          ],
        ],
      },
    ],
    faqs: [
      ["Is Castle Rock inside the service area?", "Yes. Castle Rock is the southern edge of the area we cover, from Castle Rock north to Wellington. We travel to the venue. Share the address on the quote form so we can review the drive, access, and setup. A request is not a reservation until availability and the site are confirmed. We do not install or sell home golf simulators."],
      ["Can a Castle Rock wedding or backyard party use the rental?", "Yes. A reception, a birthday, or another private celebration can use a mobile rental at the event. Indoors is often simpler. A patio or yard can work when the surface, overhead clearance, power, and a weather plan are suitable. Tell us the date, about how many guests will play or watch, and whether you want a short cocktail-hour challenge or casual turns."],
      ["Is there indoor golf in Castle Rock that we can walk into?", "No. Center Cut Golf Co does not operate a walk-in indoor golf facility in Castle Rock. We bring a mobile simulator to a wedding, party, or company event and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["Can a Castle Rock backyard work?", "Possibly. Send a photo of the space, the path from the street, and anything overhead. A Meadows or Red Hawk yard, a Crystal Valley lot, and a downtown patio are different reviews. Name an indoor backup if the plan is outside. We will review suitability and access before confirming a booking."],
      ["What should I send for a Castle Rock wedding or neighborhood event?", "Send the date, the street address, the guest count, the hours you want the station open, and whether the plan is indoors or outside. Say if the site is downtown, in The Meadows, or farther south toward Crystal Valley. Include venue or HOA rules if you have them. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["castle-pines", "parker", "highlands-ranch", "lone-tree", "centennial", "littleton"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "golden",
    city: "Golden",
    region: "West Metro",
    angle: "Golf outings, weddings, and team events",
    title: "Golden, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rental in Golden, CO for golf outings, weddings, and team events. Mobile setup at your venue, not a walk-in bay. Request a custom quote.",
    local: [
      "Golden is the Jefferson County seat, west of Denver where the plains meet the foothills. Clear Creek runs through town. Washington Avenue is the downtown street. Colorado School of Mines sits just south of downtown. North Table Mountain, South Table Mountain, and Lookout Mountain frame the valley. Center Cut Golf Co brings a mobile simulator to the Golden address and takes it away afterward. We do not install or sell home simulators.",
      "A golf outing, a wedding reception, a team gathering, or a fundraiser can use a short station at a clubhouse, a rented room, or another site the host controls. Fossil Trace Golf Club, at 3050 Illinois Street, is the city-owned course at the base of Table Mountain. Naming that course is a direction, not a partnership. A tee time is not approval to place equipment. Send the placement area, power, and load-in path with the quote. We confirm travel, the site, and the price before booking.",
      "A Washington Avenue room, a meeting space near the Mines campus, and a hillside house toward Lookout Mountain are different carry-ins. Downtown often means street parking and a reserved room. A foothills lot can be sloped, with more weather exposure. Clear Creek, the creek trail, and a downtown sidewalk are not setup sites. Say which site you have, including stairs, gates, and where guests would stand.",
    ],
    venue: "Golden golf outings, wedding receptions, and team gatherings can use a simulator skills contest, a reception activity, or a post-round station at a site the host already controls.",
    planning: "If the setup is at a course, a clubhouse, or another Golden venue, share the exact placement area, power source, and load-in instructions. A downtown sidewalk, the Clear Creek trail, or a mesa trailhead is not a setup site.",
    format: "A closest-to-the-pin contest can sit beside tournament check-in or a fundraiser. An informal driving challenge may fit a wedding or a team celebration better.",
    notes: [
      {
        heading: "Golden golf simulator rental at a hosted event",
        paragraphs: [
          [
            "A golf simulator rental in Golden is a mobile station at a gathering you are already hosting. People searching for indoor golf in Golden, or for a golf simulator Golden CO, are often looking for a bay they can walk into. Center Cut Golf Co is not a walk-in facility. We bring the simulator to the event and take it down when the rental ends. This is a mobile rental, not a home installation, and it is not equipment for sale.",
          ],
          [
            "A skills station during check-in, between groups, or at a post-round reception belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". A team outing or client reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". Tell us the Golden hours when people will take turns, because that window sets the quote.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Golden address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. Availability for a Golden date is confirmed after that review.",
          ],
        ],
      },
      {
        heading: "Indoor golf searches, downtown rooms, and foothills setups",
        paragraphs: [
          [
            "If the search was for indoor golf in Golden, this service is still an event rental. There is no public bay and no walk-in appointment. A reserved reception room, a clubhouse, or a room the host controls can still be reviewed when the building allows the equipment. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. Those figures are planning estimates. Space, power, and access are confirmed in the quote.",
          ],
          [
            "Washington Avenue, Clear Creek, and the Mines campus are landmarks for directions. A walk on the creek trail, a campus visit, or a stop downtown is not approval to place a simulator. We review a private address, or a room where the host already has permission for a vendor. A hillside patio toward Lookout Mountain, a downtown courtyard, and a clubhouse hospitality area do not share a carry-in. Outdoor plans need level ground, overhead clearance, power, and an indoor backup if wind or weather turns. Send a photo of the spot you have in mind.",
          ],
          [
            "If the address is in ",
            { href: "/locations/arvada", label: "Arvada" },
            ", ",
            { href: "/locations/lakewood", label: "Lakewood" },
            ", ",
            { href: "/locations/morrison", label: "Morrison" },
            ", ",
            { href: "/locations/denver", label: "Denver" },
            ", or ",
            { href: "/locations/wheat-ridge", label: "Wheat Ridge" },
            ", use that city guide. Golden sits in that west metro group, and guests may drive in from more than one of those communities. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you bring a simulator to Golden events?", "Yes. Golden is in our west-metro service area. We travel to the venue for weddings, team events, and golf-related gatherings. Include the address, indoor or outdoor placement, and the schedule on the quote form. We do not publish a rate card, and we do not sell or install home simulators."],
      ["What should I know about an outdoor Golden setup?", "Outdoor feasibility depends on a level surface, overhead clearance, power, and weather. A hillside patio or a tight downtown courtyard may not leave a safe swing. Describe both indoor and outdoor options if you have them, and send photos. We confirm the format in the quote."],
      ["Can this be part of a golf fundraiser in Golden?", "Yes, when the organizer has a defined place for the station and a window when guests will actually play. Tell us the tournament schedule, expected participation, and contest goal. A closest-to-the-pin or longest-drive format can be discussed. Available games and staffing are confirmed in the quote. We do not assume a course or clubhouse has approved the equipment."],
      ["Is there indoor golf in Golden that we can walk into?", "No. Center Cut Golf Co does not operate a walk-in indoor golf facility in Golden. We bring a mobile simulator to a golf outing, wedding, team event, or fundraiser and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["Can a Golden course or clubhouse host the rental?", "Possibly, when the organizer or the property has approved the equipment and named the exact placement area. Fossil Trace Golf Club is a city-owned course in Golden. Naming it is a landmark, not a partnership. Send the load-in path, power, indoor or outdoor plan, and a weather backup if any of the plan is outside. A creek trail, a mesa trailhead, or a downtown sidewalk is not a setup site."],
    ],
    nearby: ["arvada", "lakewood", "westminster", "denver", "broomfield", "morrison"],
    events: ["tournaments-fundraisers", "weddings", "corporate-events"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "aurora",
    city: "Aurora",
    region: "East Metro",
    angle: "Corporate outings, private parties, and trade show experiences",
    title: "Aurora, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Party Rental in Aurora, CO for private parties, corporate outings, and conferences. Mobile event rental at your venue. Request a quote.",
    local: [
      "Aurora is one of Colorado's largest cities, east of Denver, with land in both Arapahoe and Adams counties. The city includes residential neighborhoods, hotels, office and medical campuses, and community facilities, so the event types we can review vary. A mobile simulator can be a shared activity for guests who do not all play golf, if the room and the venue rules allow it. We rent it for the event. Center Cut Golf Co does not install or sell home systems.",
      "Corporate outings, private parties, and trade-show or conference footprints are the event types that fit this page. Circulation matters as much as the swing: people waiting need a spot that does not block a hallway or a booth aisle. Tell us the address, whether the area is a room, an outdoor site, or an exhibitor space, and the hours you want it running. Show rules and load-in windows belong in the quote request too. We assess fit first. The price is part of that quote, not a number listed here.",
      "Aurora stretches east of Denver, so a hotel ballroom, a neighborhood party room, and a show floor are different reviews. The street address matters more than assuming a downtown loading dock. Describe the actual room when you write.",
    ],
    venue: "Aurora hosts different kinds of gathering spaces, from community facilities to business-event venues. A mobile golf experience can work as a shared activity for guests of mixed skill levels.",
    planning: "Provide the venue address and whether the activity area is a room, outdoor space, or exhibitor booth. Confirm clear dimensions and how attendees will circulate.",
    format: "Keep the format simple for a large crowd: quick target shots, brief turn-taking, and a space for guests to cheer.",
    notes: [
      {
        heading: "Golf simulator party rental for Aurora events",
        paragraphs: [
          [
            "A golf simulator party rental in Aurora is a mobile station at a gathering you are already hosting. Guests stay at the house, the reserved room, or the company event instead of leaving for a fixed indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is an event rental. It is not a permanent home installation, and it is not a system left in a garage after the party.",
          ],
          [
            "A birthday, reunion, or backyard celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A team outing, client reception, or year-end company gathering belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A conference break or exhibitor activity is a separate review, because show rules and the activity footprint decide whether a swing fits. Those limits are on the ",
            { href: "/events/conferences-trade-shows", label: "conferences and trade shows" },
            " guide. Name the Aurora hours guests will take a turn, because that window is what the quote follows.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Aurora address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. An Aurora date is confirmed after the space is reviewed.",
          ],
        ],
      },
      {
        heading: "Corporate, backyard, and neighborhood setups across Aurora",
        paragraphs: [
          [
            "Corporate outings and conferences often sit near the Anschutz and Fitzsimons campuses or along the I-225 and E-470 corridor. Those requests are usually a hotel ballroom, an office floor, or a reserved meeting room. Name the building, the load-in path, and the hours the room is free. A campus landmark helps us place the stop. It is not a partnership, and a public plaza or a hospital corridor is not a setup site.",
          ],
          [
            "Private and backyard party rentals are more common in Southlands and other Southeast Aurora neighborhoods. A house needs a room, a garage, or a level yard, a path from the street, overhead clearance, and a nearby outlet. An outdoor plan also needs a weather backup. West Aurora gatherings, closer to Denver, are often a neighborhood house or a rented room rather than a highway hotel. Describe which of those you have. The quote follows the street, not the side of the city.",
          ],
          [
            "If the address is in ",
            { href: "/locations/denver", label: "Denver" },
            ", ",
            { href: "/locations/centennial", label: "Centennial" },
            ", ",
            { href: "/locations/parker", label: "Parker" },
            ", ",
            { href: "/locations/greenwood-village", label: "Greenwood Village" },
            ", or ",
            { href: "/locations/commerce-city", label: "Commerce City" },
            ", use that city guide. Guests may drive in from those communities, but the review follows the Aurora venue. Center Cut Golf Co provides mobile event rentals. We do not install a simulator in an Aurora home.",
          ],
        ],
      },
    ],
    faqs: [
      ["Will you travel to an Aurora venue?", "Yes. Aurora is part of the Denver metro area we serve for events. We come to the address you send, set up for the rental period, and leave when the event is done. Use the quote form with the date, venue, indoor or outdoor plan, and guest count. A submitted request does not hold the date. We confirm travel, space, and availability together, and we price that event on its own. Home simulator installation and sales are not part of the service."],
      ["Can the setup work at an Aurora conference or in a private room?", "Both are worth describing. A private party in a rented room is often a straightforward review of dimensions, power, and door access. A conference or trade show also needs the show's rules, the booth or activity footprint, and how visitors will line up. Quick target shots keep a crowd moving. Share measurements and the schedule when you request a quote. We will tell you if the space looks too tight before proposing anything."],
      ["Can you operate at an Aurora conference or trade show?", "Share the booth or activity-space measurements, show rules, and setup windows. We can assess the simulator's fit before proposing a quote."],
      ["Is this a golf simulator party rental in Aurora?", "Yes. Center Cut Golf Co brings a mobile simulator to a private party, backyard gathering, or other event you are already hosting in Aurora. Guests stay at that address for the rental hours. It is not a bay they drive to, and it is not a permanent home installation. Put the date, the street, the guest count, and the indoor or outdoor plan on the quote form."],
      ["Do you install a golf simulator in an Aurora home?", "No. Searches for golf simulator installation in Aurora often mean a system left in a house. That is not this service. We set up for the event, run the rental for the hours you name, and pack the equipment out afterward. A Southlands backyard, a west Aurora room, or a conference space can be reviewed when the swing and the waiting area fit. Home installation and simulator sales are not offered."],
    ],
    nearby: ["denver", "centennial", "parker", "greenwood-village", "commerce-city", "littleton"],
    events: ["corporate-events", "conferences-trade-shows", "private-parties"],
    image: "conferences-trade-shows",
  },
  {
    slug: "broomfield",
    city: "Broomfield",
    region: "Northwest Metro",
    angle: "Office events and family celebrations",
    local: [
      "Broomfield is both a city and a county, between Denver and Boulder along U.S. 36. Office parks and residential neighborhoods sit close together, which is why many gatherings here mix coworkers with family celebrations and guests driving in from more than one part of the metro. We travel to the venue. The simulator is rented for the event and removed at the end. We do not leave a home installation behind, and we do not sell simulators.",
      "An office or event-center booking should mention elevator and load-in access. A party at home should describe the level area you have in mind, nearby power, and ceiling or tree clearance. Beginners can join a short target game during a work social. Casual play fits a birthday or reunion. The final game, any staffing, and the price are written into the quote after we see the date and the space. Send those details through the quote form rather than assuming a standard package.",
      "Office parks along U.S. 36 and the neighborhoods around them are different stops. An office load-in is usually an elevator and a freight path. A home event is a yard or a room and the outlet closest to it. Guests may drive from Westminster, Louisville, Superior, or Boulder. The quote still follows the Broomfield street, not the city where most people work.",
    ],
    venue: "Broomfield sits between Denver and Boulder, making it a natural setting for team celebrations and neighborhood parties with guests traveling from different parts of the metro.",
    planning: "For an office or event center, confirm elevator and load-in access. For a home party, share your level footprint, available power, and ceiling or overhead clearance.",
    format: "A quick competition can be easy to join during a work social, while casual play is well suited to a birthday or reunion.",
    notes: [
      {
        heading: "Broomfield golf simulator rental for office and family events",
        paragraphs: [
          [
            "A Broomfield golf simulator rental is a mobile station at a gathering you are already hosting. Coworkers stay at the office or the reserved room, and a family party stays at the house, instead of driving to a separate indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is an event rental, not a walk-in facility and not a home installation.",
          ],
          [
            "A team social, a client reception, or a company celebration belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A birthday, reunion, or neighborhood gathering belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". Tell us when Broomfield guests will actually take turns. A work social usually wants short turns so people can eat and talk. A family party can stay more casual.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Broomfield address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. We confirm a Broomfield date after the room and the drive are reviewed.",
          ],
        ],
      },
      {
        heading: "Community Center rooms and Interlocken meeting space",
        paragraphs: [
          [
            "A host may already have booked the Broomfield Community Center. That building has casual rooms, meeting rooms, and banquet rooms, and it does not keep a preferred-vendor list. Setup and cleanup have to fit inside the reservation. The terrace comes with reserving all of Lakeshore. We are not affiliated with the venue. Ask the Community Center for permission to bring a third-party activity, check ceiling height, and send the room name with the quote. We do not claim the simulator fits a specific Community Center room.",
          ],
          [
            "Omni Interlocken, at 500 Interlocken Blvd, lists 15 meeting rooms and 40,000 sq ft of meeting space. A host may have booked one of those rooms for a company gathering. We are not affiliated with Omni Interlocken. Ask the hotel whether an outside activity is allowed, check ceiling height in the assigned room, and send the load-in notes. Meeting-room square footage is not a promise that a swing fits.",
          ],
          [
            "If the address is in ",
            { href: "/locations/westminster", label: "Westminster" },
            ", ",
            { href: "/locations/boulder", label: "Boulder" },
            ", ",
            { href: "/locations/louisville", label: "Louisville" },
            ", or ",
            { href: "/locations/lafayette", label: "Lafayette" },
            ", use that city guide. Broomfield sits among those communities, and guests may drive in from more than one of them. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you cover Broomfield office events and home parties?", "Yes. Broomfield is between Denver and Boulder and is inside our service area. We can review an office, an event center, or a residential party. The service is a mobile rental for the event, booked through the quote form. Include which kind of site it is, the date, and about how many people will be there. We confirm access and whether an indoor or outdoor spot is suitable. Pricing depends on that plan. We do not install or sell home golf simulators."],
      ["Will coworkers who do not golf be able to join in Broomfield?", "The event can be planned around a short, beginner-friendly target challenge instead of a full round. That tends to fit a work social where people are also eating and talking. A home reunion can stay even more casual. Tell us the audience when you request a quote. Exact games, clubs, and whether someone is there to run the station are confirmed in the quote, along with travel to the Broomfield address."],
      ["What should a Broomfield host send about the Community Center or an Interlocken meeting room?", "Name the room, the reservation hours, and whether setup and cleanup have to fit inside that reservation. The Broomfield Community Center has casual rooms, meeting rooms, and banquet rooms, and it does not keep a preferred-vendor list. Omni Interlocken, at 500 Interlocken Blvd, lists 15 meeting rooms and 40,000 sq ft of meeting space. We are not affiliated with either venue. Ask the venue for permission, check ceiling height, and send those notes with the quote. We do not claim the simulator fits a specific room."],
      ["Is there a walk-in golf simulator in Broomfield?", "No. Center Cut Golf Co does not operate a walk-in bay in Broomfield. We bring a mobile simulator to an office event, a Community Center reservation, or a home party and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["Can a Broomfield home party use a yard or a garage?", "Possibly. Send photos of the surface, the path from the street, power, and anything overhead. Name an indoor backup if any of the plan is outside. A U.S. 36 office and a neighborhood house do not share a carry-in, so describe the actual site."],
    ],
    nearby: ["westminster", "boulder", "louisville", "superior", "erie", "lafayette"],
    events: ["corporate-events", "private-parties"],
    image: "corporate-events",
  },
  {
    slug: "boulder",
    city: "Boulder",
    region: "Boulder County",
    angle: "Company socials, wedding celebrations, and private gatherings",
    local: [
      "Boulder is the Boulder County seat, against the Flatirons west of Denver. It is known for a walkable downtown and for the University of Colorado Boulder. Company socials, wedding celebrations, and private gatherings here often mix people with very different comfort on a golf course. A simulator at the venue gives the group a short, optional activity without sending everyone to a separate tee time. We rent it for the event only. We do not install or sell home simulators.",
      "Indoor rooms are the simpler plan in town. Patios and other outdoor sites need a close look at slope, overhead clearance, access for the equipment, and weather. Foothills properties can be uneven or exposed. If you have both an indoor room and an outdoor option, describe both and send photos of the outdoor one. We will say what looks workable and what backup is worth discussing. Request a quote with the date and address. Availability, travel, and price are confirmed for that event, not listed in advance.",
      "Pearl Street and the downtown blocks are busy public areas. A simulator still needs a private room or another site where the property has agreed to the equipment. We do not treat a sidewalk or an unapproved park lawn as a setup.",
    ],
    venue: "Boulder events often bring together guests with different experience levels. A golf simulator offers a friendly shared activity at an appropriate indoor or outdoor venue.",
    planning: "If the setup is at a hillside, patio, or outdoor venue, send access details and photos. Uneven terrain, overhead clearance, and weather exposure all matter.",
    format: "A casual target challenge suits a social reception; a longest-drive contest may be an option for a more competitive group.",
    notes: [
      {
        heading: "An indoor golf simulator near Boulder",
        paragraphs: [
          [
            "People looking for a golf simulator near me, an indoor golf simulator near me, or indoor golf near me around Boulder are often trying to find a bay they can drive to. Center Cut Golf Co is not a walk-in. The simulator is a mobile rental. It is brought to an indoor space the host already has, then taken down when the event ends. An office, a room at home, and an event venue the host has reserved are the indoor spaces that fit. Guests stay at the gathering instead of leaving for a public course or a separate simulator business.",
          ],
          [
            "A Boulder rental is built around the hours guests will play. We bring the simulator to the venue, set it up, keep turns short enough for a mixed group, and take it down when the rental ends. Company socials, wedding celebrations, and private gatherings can all use that station. A short target challenge, a closest-to-the-pin turn, or a longest-drive contest can be discussed if the space allows it. The ",
            { href: "/events", label: "event guides" },
            " explain those gatherings. A Boulder date starts on the ",
            { href: "/book", label: "quote form" },
            ". Include the address, the guest count, the hours, and a note that the setup would be indoors.",
          ],
          [
            "An indoor room avoids the slope and weather that come with a foothills patio. A patio can still be reviewed when the ground is level, overhead clearance and power are workable, and a weather backup is named. Pearl Street and other public downtown blocks are not a setup site. The property has to have agreed to the equipment. Sending the form does not reserve the date, and we do not install or sell home simulators.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Boulder for weddings and company events?", "Yes. Boulder is inside our service area. We bring the simulator to the venue for a company social, a wedding celebration, or a private gathering, then pack it up. Share the venue address, date, and whether you are looking at an indoor room or an outdoor site. The quote form is how booking starts. We review access and the space before confirming, and we price the rental for that event. We do not install or sell home simulators."],
      ["Can the Boulder setup be outside?", "Sometimes. Outdoor use depends on level ground, overhead clearance, power, and weather. A hillside or open patio may need a different plan than a ballroom. Send photos and a backup location if you have one. We settle the outdoor plan in the quote."],
      ["What golf games can guests play at a Boulder event?", "Guests can play a target challenge, a closest-to-the-pin turn, or a longest-drive contest when the space allows it. A mixed social reception usually fits a short target challenge. A longest-drive contest is only worth discussing for a more competitive group. Available games are confirmed in the quote."],
      ["Is there a walk-in indoor golf simulator near Boulder?", "No. Center Cut Golf Co is not a walk-in in Boulder. We bring the simulator to an indoor office, home, or event venue for the event and take it down afterward. Put the address on the quote form. We review the room before confirming, and we do not install or sell home simulators."],
    ],
    nearby: ["broomfield", "longmont", "louisville", "westminster", "erie", "lafayette"],
    events: ["corporate-events", "weddings", "private-parties"],
    image: "private-parties",
  },
  {
    slug: "longmont",
    city: "Longmont",
    region: "Northern Front Range",
    angle: "Backyard birthdays, weddings, and company events",
    title: "Longmont, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Rental in Longmont, CO for backyard parties, weddings, and company events. Mobile event rental, not a home install. Request a custom quote.",
    local: [
      "Longmont is a Boulder County city on the northern Front Range, northeast of Boulder and south of Loveland. Downtown blocks, residential neighborhoods, and local event rooms are the usual backdrop for a backyard birthday, a wedding, or a smaller company gathering. The service is a mobile rental that comes to that address for the event. Center Cut Golf Co does not install a simulator in a house and does not sell home units.",
      "For a home, we need the yard, garage, or patio dimensions and a realistic path from the street, including slopes and anything overhead. For a rented room, we need the vendor arrival window and enough space for guests who are watching. A small birthday can rotate through casual swings. A larger reception usually works better as a short challenge so the line keeps moving. Put the date, address, photos or measurements, and preferred hours on the quote form. We confirm whether Longmont travel and the site work, then quote that event.",
      "Guests often come from more than one direction between Boulder and Loveland. The quote still needs the venue address, whether that is a house, a downtown room, or a rented hall, plus how we would carry equipment in.",
    ],
    venue: "Longmont offers a mix of private residential spaces and event facilities. A golf simulator can bring entertainment to the venue guests already plan to use.",
    planning: "For a home, provide the yard or garage dimensions and an access route. For a venue, confirm when vendors can load in and whether spectators have space to gather.",
    format: "A small birthday group could rotate through casual swings; a larger reception may benefit from a structured challenge to keep the line moving.",
    notes: [
      {
        heading: "Longmont golf simulator rental for a party already planned",
        paragraphs: [
          [
            "A Longmont golf simulator rental is a mobile station at a gathering you are already hosting. Guests stay at the house, the reserved room, or the company event instead of driving to a fixed indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. Searches for golf simulator installation near me, or golf simulator installation in Longmont, often mean a system left in a house. That is not this service. We provide turnkey mobile event rentals, not permanent residential builds.",
          ],
          [
            "A backyard birthday or neighborhood celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "weddings" },
            ". A company gathering belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". Share the Longmont hours when guests will actually be at the station. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Longmont address, the date, the guest count, and whether the setup would be indoors or outside. We confirm a Longmont date after the site review. The rental ends when the event ends, and the equipment leaves with us.",
          ],
        ],
      },
      {
        heading: "Downtown, Prospect, and backyard setups in Longmont",
        paragraphs: [
          [
            "Downtown Longmont requests are often a rented room or a gathering already on the calendar near the older blocks. The sidewalks and festival streets are not a setup. The host needs a room or another site that has approved the equipment. Prospect and the surrounding neighborhoods are more often a house, a garage, or a yard. Those stops need a path from the street, overhead clearance, power, and a weather backup if any of the plan is outside.",
          ],
          [
            "Corporate events and brewery-area gatherings can use a private room when the business has approved a vendor load-in. A taproom name is a landmark for describing the stop. It is not a partnership, and a public patio without that approval is not a setup site. A wedding can open a short target station before dinner. A backyard party can keep casual turns so people move between the yard and the table.",
          ],
          [
            "If the address is in ",
            { href: "/locations/boulder", label: "Boulder" },
            ", ",
            { href: "/locations/loveland", label: "Loveland" },
            ", ",
            { href: "/locations/berthoud", label: "Berthoud" },
            ", or ",
            { href: "/locations/erie", label: "Erie" },
            ", use that city guide. Longmont sits between Boulder County and Northern Colorado, and guests may drive in from more than one of those towns. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you come to Longmont for backyard parties and weddings?", "Yes. Longmont is on the northern Front Range portion of our service area, between Boulder and Loveland. We travel to homes and to event facilities for birthdays, weddings, and company events. Booking starts with the quote form. Include the address, indoor or outdoor plan, guest count, and date. We review access before we agree to the site. The rental ends when the event ends. We do not install or sell home golf simulators, and we do not list a standard price."],
      ["What should I send for a Longmont home or venue?", "Send the date, the address or the general area of the venue, photos or measurements, about how many guests, and the hours you want play available. Note stairs, slopes, and overhead trees or ceiling height. If the party is outside, name a weather backup. A casual rotation fits a small group. A structured challenge fits a busier reception. We use what you send to judge setup and travel, then reply with a quote for that plan."],
      ["What should I send for a Longmont backyard party?", "Send a date, address or general venue area, photos or measurements of the proposed setup site, approximate guest count, and preferred operating hours."],
      ["Do you install a golf simulator in a Longmont home?", "No. Center Cut Golf Co provides mobile golf simulator event rentals in Longmont. We set up for the gathering, run the station for the hours you name, and take the equipment away afterward. A permanent home installation is a different service, and we do not offer it. Put the event address, the date, and the indoor or outdoor plan on the quote form."],
      ["Can a downtown Longmont or Prospect party host the rental?", "Yes, when the host has a room, garage, or yard with room for a swing and a few people waiting. A downtown reception needs the reserved room, not the sidewalk. A Prospect or other neighborhood house can be reviewed with photos of the path from the street. Name the actual site on the quote form."],
    ],
    nearby: ["boulder", "loveland", "berthoud", "windsor", "mead", "erie"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "loveland",
    city: "Loveland",
    region: "Northern Front Range",
    angle: "Wedding receptions, company parties, and charity golf",
    title: "Loveland, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Rental in Loveland, CO for weddings, company parties, and private events. Temporary mobile rental, not a home install. Request a quote.",
    local: [
      "Loveland is a Larimer County city between Fort Collins and Longmont. Downtown is known for public art, and the city has a regular calendar of weddings, company parties, and community fundraisers. A simulator can sit inside the reception or gathering you are already hosting, including as a short activity around a charity event. It is a mobile rental for that date. Center Cut Golf Co does not install home simulators and does not sell them.",
      "Share the timeline, especially if guests arrive in waves and you only want the station open for part of the day. Indoor reception rooms and outdoor ceremony sites need different notes on power, surface, and a rain plan. Closest-to-the-pin is one format to discuss for a fundraiser. Open play may fit a wedding reception better. The quote covers travel to Loveland, the setup you describe, and the price for that event. Send the venue address through the quote form so we can review it before confirming.",
      "Downtown Loveland and a reserved reception hall are different sites. Name the one you have, and say whether guests would play before the ceremony, during a cocktail hour, or at a separate fundraiser station. We quote the window you actually need.",
    ],
    venue: "Loveland-area weddings and community gatherings can use a simulator as an activity during the reception, at check-in, or around a fundraising event.",
    planning: "For a larger event, share the timeline and desired operating hours. If guests are arriving in waves, we can discuss short-play options for the available time.",
    format: "Closest-to-the-pin is one possibility for a fundraiser, while an open-play format may fit a wedding reception.",
    notes: [
      {
        heading: "Loveland golf simulator rental during a reception or party",
        paragraphs: [
          [
            "A Loveland golf simulator rental is a temporary mobile station at a reception, company party, or private gathering. Guests stay at the venue instead of driving to a separate indoor bay in another city. Center Cut Golf Co brings the equipment for the hours you name and packs it out afterward. Searches for golf simulator installation in Loveland often mean a system left in a house. That is not this service. We provide temporary mobile golf simulator event rentals, not permanent home installations.",
          ],
          [
            "A company party or client gathering belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A birthday, reunion, or neighborhood celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "weddings" },
            ". A skills station around a charity event belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Put the Loveland play window on the request, because the quote follows the hours guests will use the station.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Loveland address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. A Loveland inquiry is not a booking until we confirm the date.",
          ],
        ],
      },
      {
        heading: "Centerra, downtown, and west Loveland event setups",
        paragraphs: [
          [
            "Company events along the Centerra and I-25 corridor are usually an office, a hotel meeting room, or another reserved indoor space. Name the building, the load-in path, and the hours the room is free. Centerra is a useful landmark for describing the stop. It is not a partner venue, and a retail sidewalk or a parking lot is not a setup site. Short turns fit a reception where people are also eating and talking.",
          ],
          [
            "Downtown Loveland receptions and private parties are often a rented room or a gathering already on the calendar near the public-art blocks. The sidewalks and festival streets are not a setup. The host needs a room or another site that has approved the equipment. Boyd Lake and west Loveland neighborhood celebrations are more often a house, a garage, or a yard. Those stops need a path from the street, overhead clearance, power, and a weather backup if any of the plan is outside. Boyd Lake itself is a public recreation area. A visit or a picnic hold is not approval to place a simulator there.",
          ],
          [
            "If the address is in ",
            { href: "/locations/fort-collins", label: "Fort Collins" },
            ", ",
            { href: "/locations/windsor", label: "Windsor" },
            ", ",
            { href: "/locations/berthoud", label: "Berthoud" },
            ", or ",
            { href: "/locations/johnstown", label: "Johnstown" },
            ", or ",
            { href: "/locations/greeley", label: "Greeley golf simulator rental" },
            ", use that city guide. Loveland sits in that Northern Colorado cluster, and guests may drive in from more than one of those towns. Put the venue street on the form so travel and setup are reviewed for that site. The rental ends when the event ends.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Loveland weddings and fundraisers?", "Yes. Loveland is in Larimer County, inside the northern Front Range area we serve. We bring the simulator to the reception, company party, or charity event and remove it afterward. Start with the quote form: date, venue address, indoor or outdoor location, and guest count. We confirm travel and whether the space works. A request does not reserve the date by itself. Pricing is quoted per event. Home installation and simulator sales are not services we offer."],
      ["How should a Loveland reception schedule the activity?", "Match the operating window to the part of the day when guests can actually play, including setup and teardown inside the venue's rental block. If people arrive in waves, short turns work better than a long round. An outdoor site needs a surface, power, and a backup if the weather turns. Tell us the schedule when you request a quote. For a fundraiser, we can discuss a skills contest only after the venue rules and the available time are clear."],
      ["Can a Loveland fundraiser have a skills contest?", "A short contest is worth discussing. We will confirm the available game format, scoring, staffing, and venue requirements before booking."],
      ["Do you install a golf simulator in a Loveland home?", "No. Center Cut Golf Co provides temporary mobile golf simulator event rentals in Loveland. We set up for the gathering, run the station for the hours you name, and take the equipment away afterward. A permanent home installation is a different service, and we do not offer it. Put the event address, the date, and the indoor or outdoor plan on the quote form."],
      ["Can a Centerra or downtown Loveland event host the rental?", "Yes, when the host has a room or another approved space with room for a swing and a few people waiting. A Centerra or I-25 company event is usually an indoor load-in. A downtown reception needs the reserved room, not the sidewalk. A west Loveland or Boyd Lake-area house can be reviewed with photos of the yard or garage. Name the actual site on the quote form."],
    ],
    nearby: ["fort-collins", "windsor", "berthoud", "johnstown", "longmont", "wellington"],
    events: ["weddings", "corporate-events", "private-parties", "tournaments-fundraisers"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "fort-collins",
    city: "Fort Collins",
    region: "Northern Front Range",
    angle: "Corporate celebrations, private events, and reception entertainment",
    title: "Fort Collins Golf Simulator Rental | Mobile | Center Cut",
    description: "Mobile golf simulator rental in Fort Collins, CO for corporate celebrations, private events, receptions, and campus-area gatherings. Request a custom quote.",
    local: [
      "Fort Collins is the Larimer County seat and the largest city in this part of Northern Colorado. Old Town, the Colorado State University community, breweries, and business venues give hosts a wide set of indoor rooms and private gathering spots. Bringing a simulator to the event can give guests an activity without arranging a separate golf outing. The rental is for the event. Center Cut Golf Co does not install simulators in homes and does not sell them.",
      "Corporate celebrations and family events can both use a mobile rental here. A quick target challenge fits a business reception. Casual turns fit a family party. Include room or activity-area dimensions, the building's load-in policy, and power notes in the quote request. An open area for people waiting matters as much as swing clearance. Beginners can take part when the format stays short. We confirm clubs, games, travel from our service area, and whether an attendant is included before booking. The price is in that quote.",
      "Old Town is not itself a setup site. We need a private room or another venue that has approved a vendor, with a defined footprint. A public sidewalk or a festival street needs the organizer's permission before we can review it as a plan.",
    ],
    venue: "Fort Collins event spaces include business venues and private gathering locations. Bringing a simulator to the event can give guests an easy activity without arranging a separate golf outing.",
    planning: "Include room or booth dimensions, the venue's load-in policy, and any required power or event-vendor details. An open space for waiting guests matters as much as swing clearance.",
    format: "A quick target challenge can suit a corporate reception, while casual turns work for a family event.",
    notes: [
      {
        heading: "Fort Collins golf simulator rental at the office or house",
        paragraphs: [
          [
            "A Fort Collins golf simulator rental is a mobile station at a gathering you are already hosting. Guests stay at the office, the house, or the reserved room instead of leaving for a separate golf outing. A ",
            { href: "/events/corporate-events", label: "corporate event" },
            " often wants short turns between remarks. A ",
            { href: "/events/private-parties", label: "private party" },
            " can stay more casual. Tell us the Fort Collins hours when people will take a turn, because that window is what the quote follows.",
          ],
          [
            "Old Town requests usually mean a private room, not the sidewalk. Harmony corridor offices need loading access and a waiting spot out of the swing. Campus-area gatherings near Colorado State University still need a room or yard the host controls. Start on the ",
            { href: "/book", label: "quote form" },
            " with the address, date, guest count, and indoor or outdoor plan. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open.",
          ],
        ],
      },
      {
        heading: "Indoor and covered outdoor setups in Fort Collins",
        paragraphs: [
          [
            "An indoor room is the simpler Fort Collins plan. Offices, reserved event rooms, and a house can be reviewed when the building allows the equipment, with space for a swing and a few people waiting. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. Share dimensions, the nearest outlet, and anything overhead.",
          ],
          [
            "A covered patio can work when the floor is level, the roof leaves room for a swing, and power is nearby. An open yard needs those checks plus a weather backup. Name the indoor room if you have one, and send photos of the path from the street.",
          ],
        ],
      },
      {
        heading: "Nearby Northern Colorado cities and event length",
        paragraphs: [
          [
            "Fort Collins sits inside the Front Range area we travel, from Castle Rock north to Wellington. If the address is in ",
            { href: "/locations/loveland", label: "Loveland" },
            ", ",
            { href: "/locations/windsor", label: "golf simulator rentals in Windsor" },
            ", ",
            { href: "/locations/timnath", label: "Timnath" },
            ", or ",
            { href: "/locations/wellington", label: "Wellington" },
            ", use that city guide. Guests may drive in from those towns, but the quote follows the venue street, not the city where most people live.",
          ],
          [
            "Event length is part of the request. A multi-hour party, a half-day company gathering, and a longer tournament window are all worth describing. We set up, run the rental for the hours you name, and take the simulator down afterward. Pricing is quoted for that duration and that location. This page does not list an hourly rate.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you serve Fort Collins events?", "Yes. Fort Collins is in our northern Colorado service area, which runs up to Wellington. We travel to business venues and private gatherings for the rental period. Use the quote form with the date, address, event type, and whether the space is indoors or outside. We review load-in and the room before confirming availability. Pricing is prepared for that booking. We do not offer home simulator installation or sales."],
      ["Can beginners play at a Fort Collins reception?", "Yes. The plan can stay with short, informal swings or a simple target game so guests who do not golf can still join. A corporate reception usually wants those turns kept brief. A family event can be looser. Tell us the group and the hours. Clubs, the games available that day, and attendant coverage are spelled out in the quote, along with any travel terms for the Fort Collins address."],
      ["Can beginners participate at a Fort Collins event?", "Yes, the event can be planned around short, informal play. Exact clubs, available games, and attendant coverage will be confirmed in the quote."],
      ["Can we book a Fort Collins golf simulator for a few hours or a longer event?", "Yes. Tell us the hours you want play available, whether that is a multi-hour party, a half-day corporate event, or a longer tournament window. Setup and teardown sit inside the venue access time. The quote follows that duration and the Fort Collins location. This page does not list an hourly rate."],
      ["What should I send for a Fort Collins indoor or covered outdoor setup?", "Send the address, photos or rough dimensions, ceiling or roof clearance, the nearest power, and the path from the street. An indoor room is usually simpler. A covered patio needs a level floor and overhead room. An open yard also needs a weather backup."],
      ["Do you also travel from Fort Collins to Loveland, Windsor, Timnath, and Wellington?", "Yes. Those nearby communities have their own service guides, and Wellington is the northern edge of the area we cover. Use the city where the event actually is, and put that venue address on the quote form."],
    ],
    nearby: ["wellington", "timnath", "loveland", "windsor", "greeley"],
    events: ["corporate-events", "private-parties", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "timnath",
    city: "Timnath",
    region: "Northern Front Range",
    angle: "Backyard celebrations, weddings, and company gatherings",
    title: "Timnath, CO Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Timnath, Colorado for backyard celebrations, weddings, and company gatherings east of Fort Collins along I-25. Request a quote.",
    local: [
      "Timnath is a statutory town in Larimer County, southeast of Fort Collins. The older town sits east of the Cache la Poudre River, just east of the Harmony Road interchange on I-25. Harmony Road is the east-west road through the south side of town, and the historical downtown runs north-south along County Road 5, parallel to the interstate. Fort Collins is the city to the west, across I-25. Windsor is the town to the south, in Weld County. Severance is the town to the east. Loveland is farther south, and Wellington, the north edge of our service area, is up the interstate. Center Cut Golf Co brings the simulator to the Timnath address for the event and packs it out the same day. We do not install home simulators, and we do not sell them.",
      "A stop in the older downtown and a stop in the newer neighborhoods east and southeast of that center are different reviews. The older blocks are a small agricultural town: a short street, houses close to the road, and a path from the curb that may include a gate or a tight side yard. Newer streets toward Windsor or east toward Severance often have a longer driveway and more open sky, and they still need a photo of the surface and anything overhead. Guests may drive from Fort Collins, Windsor, Loveland, or Wellington and expect the activity to stay at the party rather than at a simulator business in another city.",
      "Backyard celebrations, weddings, and smaller company gatherings can use a mobile rental along this part of the northern Front Range. An indoor room or a garage is the simpler plan when trees along the Poudre or a low roof cut into the swing. A yard can work when it is level, power is nearby, and people waiting have a place that is not in the swing. The east-west roads that cross I-25 toward Timnath include Harmony Road, Prospect Road, and East Mulberry Street at Highway 14. Tell us which approach matches the address so the drive is not planned from the wrong exit.",
      "The Cache la Poudre, a roadside trail, and a town park are not setup sites. A trail visit is not permission to place equipment. Send a private address, or a room where the host already has approval, plus power and whether the swing would be indoors or in a yard. We rent the simulator for that date only. This is an event rental, not a home installation, and there is nothing on this page for sale. A request does not reserve the calendar until travel, the space, and the price are confirmed.",
    ],
    venue: "Timnath events are usually a house or a rented room east of I-25, either in the older downtown or in a newer neighborhood toward Windsor or Severance. The golf can be one station during the gathering rather than a drive west into Fort Collins.",
    planning: "The Poudre River corridor, Harmony Road itself, and town parks are not setup sites. A shelter reservation is not approval for equipment. Send a private address or the approved room, with photos, power, and a weather backup if the plan is outside.",
    format: "A wedding can open a short target station during the hour before dinner. A backyard party can skip the scoreboard and let people hit when they walk past. A company gathering can keep the turns brief so the rest of the agenda still fits.",
    notes: [
      {
        heading: "When the Timnath guest list includes Windsor",
        paragraphs: [
          [
            "Timnath sits east of I-25, and Windsor is the Weld County town to the south. A house in Timnath is still a Timnath stop. If the party itself is in Windsor, use the ",
            { href: "/locations/windsor", label: "golf simulator rentals in Windsor, CO" },
            " guide and put that street on the quote. Guests can drive from either town. The carry-in follows the address on the form.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Timnath for weddings and backyard parties?", "Yes. Timnath is in Larimer County, east of Fort Collins and I-25, and it is inside the northern Front Range area we cover from Castle Rock to Wellington. We come to the address for the rental and leave afterward. Put the date, indoor or outdoor plan, guest count, and hours on the quote form. We look at the drive and the carry-in before confirming. The price is for that booking. We do not install home simulators or sell them."],
      ["Should the quote say Timnath, Fort Collins, or Windsor?", "Use the city where the event actually is. I-25 is the line with Fort Collins on the west, and Windsor is the Weld County town to the south. A house east of the interstate in Timnath is not a Fort Collins stop, even when guests live on the Fort Collins side. Fort Collins, Windsor, and Severance have their own pages. Put the Timnath street on this form, and say whether you are in the older downtown or in a newer neighborhood. The exit, whether Harmony, Prospect, or Mulberry, and the path from the curb follow that choice."],
      ["What should I send for a Timnath house or company gathering?", "Send the address, photos of the path from the drive, and a note on overhead trees, a roof line, or ceiling height. Say how many people will play and how many will only watch. A loose rotation fits a family party. A short accuracy game fits a group that wants one turn each. An outdoor plan needs a second spot if the weather turns. If coworkers are coming from Fort Collins or Windsor, the setup is still the Timnath address. Those details are what the quote is built from."],
    ],
    nearby: ["fort-collins", "windsor", "loveland", "wellington", "severance"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "wellington",
    city: "Wellington",
    region: "Northern Service Boundary",
    angle: "Community celebrations, backyard parties, and private events",
    local: [
      "Wellington is a Larimer County town just north of Fort Collins, and it is the northern boundary of our service area. Gatherings here are often community celebrations, backyard parties, and private events rather than large convention programs. The mobile rental brings golf entertainment to the party location instead of asking guests to drive to a simulator business. We do not install a unit at the house, and we do not sell home simulators.",
      "Because Wellington is at the edge of the area we cover, the quote has to account for travel as well as the site. Please send the address, how the equipment would get in, power, the surface, and overhead clearance. A casual birthday game or a short target contest can work for mixed ages when the space is large enough. An outdoor plan needs a weather backup. We confirm availability and any travel terms before booking. There is no published price. Send the event through the quote form and we will review it.",
      "A backyard at the north end of town and a community-room rental can both be reviewed, but only with the address and the carry-in path. Weekend dates should be sent early. Guests may drive up from Fort Collins, Loveland, or Windsor. The quote still follows the Wellington street.",
    ],
    venue: "For a Wellington gathering, the mobile format can bring golf entertainment to an existing party or event location rather than requiring a trip to a golf facility.",
    planning: "Wellington is our northern service boundary. Please provide your exact address, available power, equipment access, surface conditions, and overhead clearance so travel and setup can be evaluated.",
    format: "A casual birthday game or short target competition can fit a family celebration and allow beginners to join.",
    notes: [
      {
        heading: "Wellington golf simulator rental at the north edge of the service area",
        paragraphs: [
          [
            "A Wellington golf simulator rental is a mobile station at a community celebration, backyard party, or other private event you are already hosting. Guests stay at the house or the reserved room instead of driving south for a separate indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is an event rental. It is not a walk-in facility, and it is not a home installation.",
          ],
          [
            "A birthday, reunion, or backyard gathering belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A wedding cocktail hour or reception belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". Tell us when Wellington guests will take turns. A family party often wants casual swings. A short target contest can work if the group wants something more structured.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Wellington address, the date, the guest count, and whether the setup would be indoors or outside. Travel to the northern boundary is part of that review. We confirm a Wellington date after the site and the drive are checked.",
          ],
        ],
      },
      {
        heading: "Leeper Center Community Room and backyard setups in Wellington",
        paragraphs: [
          [
            "A host may already have booked the Leeper Center Community Room. That room is 1,440 sq ft, with a maximum occupancy of 90, and it includes a kitchen. It is not rentable on observed town holidays. We are not affiliated with the venue. Ask the town for permission to bring a third-party activity, check ceiling height, and send the reservation hours with the quote. We do not claim the simulator fits the Community Room. Setup and the party both have to fit the hours the host actually reserved.",
          ],
          [
            "A Wellington backyard is a different review from a community-room rental. The yard needs a level surface, a path from the street, power, overhead clearance, and a weather backup. Wind on an open lot can change an outdoor plan. Name the indoor room if you have one, and send photos of the carry-in. A town park or a sidewalk is not a setup site unless the property has approved the equipment.",
          ],
          [
            "If the address is in ",
            { href: "/locations/fort-collins", label: "Fort Collins" },
            ", ",
            { href: "/locations/loveland", label: "Loveland" },
            ", ",
            { href: "/locations/windsor", label: "Windsor" },
            ", or ",
            { href: "/locations/greeley", label: "Greeley" },
            ", use that city guide. Wellington is the northern stop on that Northern Colorado group. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Is Wellington far enough north that you still travel there?", "Wellington is included as the northern boundary, not beyond it. We will review the specific address, the drive, and the setup before confirming an event. Community celebrations, backyard parties, and other private events are the fit. Request a quote with the date and whether the setup is indoors or outside. Pricing includes whatever travel terms apply to that booking. We do not install or sell home golf simulators."],
      ["What belongs in a Wellington quote request?", "Send the exact address, power access, the surface, overhead clearance, and the path the equipment would take from the street. Add the guest count and the hours you want. A family party often works as casual turns. A short contest can work if you want something more structured. If the plan is outside, include a backup. We use that information to judge feasibility. Nothing is reserved until we confirm the site and the date."],
      ["What should a Wellington host know about the Leeper Center Community Room?", "The Leeper Center Community Room is 1,440 sq ft, with a maximum occupancy of 90, and it has a kitchen. It is not rentable on observed town holidays. We are not affiliated with the venue. Get venue permission, check ceiling height, and send the reservation hours. We do not claim the simulator fits that room."],
      ["Is there a walk-in golf simulator in Wellington?", "No. Center Cut Golf Co does not operate a walk-in bay in Wellington. We bring a mobile simulator to a community celebration, backyard party, or other private event and take it down afterward. Put the Wellington address on the quote form."],
      ["Can a Wellington backyard party work if the weather turns?", "Name an indoor backup when you request the quote. An outdoor plan needs level ground, overhead clearance, power, and a note on wind. We review both the yard and the backup before confirming."],
    ],
    nearby: ["fort-collins", "loveland", "windsor", "greeley"],
    events: ["private-parties", "weddings"],
    image: "private-parties",
  },
  {
    slug: "parker",
    city: "Parker",
    region: "South Metro",
    angle: "Downtown receptions and Douglas County celebrations",
    title: "Parker, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Rental in Parker, CO for backyard parties, HOA gatherings, and company events. Flexible multi-hour event quotes. Request a custom quote.",
    local: [
      "Parker is a Douglas County town in the South Metro area, east of I-25 and south of Denver. Downtown Parker and the surrounding neighborhoods host receptions, family celebrations, and company gatherings. We rent a mobile simulator for the event. Center Cut Golf Co does not install or sell home simulators.",
      "Plan the operating window inside the venue's rental block, including setup and teardown. A floor plan helps, especially if you want the activity away from dining and the dance floor. A two-shot challenge can fit a cocktail hour. A team score can fit a company reception without asking every guest to play a full round. Send the timeline through the quote form, along with the address and whether the space is indoors or on a terrace. We review the space and the travel, then quote that Parker event on its own.",
    ],
    venue: "The PACE Center in downtown Parker offers multiple event spaces, including an event room and terrace. If you are planning a reception there or elsewhere in Parker, ask the venue separately whether a third-party simulator is permitted; no venue affiliation is implied.",
    planning: "Coordinate the simulator operating window with the venue rental block, which must also cover setup and teardown. Provide a floor plan and ask whether a separate activity area is available away from dining and dance-floor traffic.",
    format: "During a wedding cocktail hour, try a two-shot target challenge that guests can join before dinner. For a company reception, use a team score rather than requiring everyone to complete a round.",
    notes: [
      {
        heading: "Parker golf simulator rental for a reception or backyard party",
        paragraphs: [
          [
            "A Parker golf simulator rental is a mobile station at a gathering you are already hosting. People searching for a golf simulator near me in Parker usually want the activity at the party, not a separate stop across Douglas County. If the search was for indoor golf in Parker, or indoor golf near me, this is still an event rental. Center Cut Golf Co is not a walk-in facility. We bring the simulator for the hours you name and take it down afterward. This is not a permanent home installation, and it is not a system left in a garage after the party.",
          ],
          [
            "A flexible multi-hour rental follows the play window, not a published hourly rate. A backyard party can keep the station open while guests come and go. A company outing can use a shorter block around remarks or a meal. For that shorter window, see the ",
            { href: "/", label: "hourly golf simulator rental" },
            " notes on the home page. Tell us the hours, the guest flow, and the Parker address on the ",
            { href: "/book", label: "quote form" },
            ". The price is prepared for that event. This page does not list a rate.",
          ],
          [
            "A birthday, reunion, or backyard celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A team outing or client reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "weddings" },
            ". Name the Parker hours guests will use the station. A short block can cover a cocktail hour. A longer multi-hour rental can stay up through a neighborhood open house. Either way, setup and teardown sit inside the hours the host actually controls.",
          ],
        ],
      },
      {
        heading: "Old Town, neighborhood, and backyard setups in Parker",
        paragraphs: [
          [
            "Old Town Parker requests are often a reception room or a gathering already on the calendar near downtown. The sidewalks are not a setup. Stonegate, Pradera, the Pinery, and Stroh Ranch are more often a house, an HOA room, or a neighborhood clubhouse. Those stops need the manager's vendor rules when the room is shared, or a path from the street, overhead clearance, and power when the plan is a yard. A neighborhood name helps us place the stop. It is not a partnership.",
          ],
          [
            "Corporate outings in Parker are usually an office, a reserved meeting room, or another indoor space the host controls. HOA and neighborhood gatherings need the association's approval for a commercial vendor. Backyard parties need a level surface and a weather backup if any of the plan is outside. Describe which of those you have. The quote follows the street, not the subdivision name. Guests looking for a golf simulator near Parker can stay at that address instead of driving to a separate indoor bay.",
          ],
          [
            "If the address is in ",
            { href: "/locations/castle-rock", label: "Castle Rock" },
            ", ",
            { href: "/locations/castle-pines", label: "Castle Pines" },
            ", ",
            { href: "/locations/lone-tree", label: "Lone Tree" },
            ", ",
            { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
            ", ",
            { href: "/locations/centennial", label: "Centennial" },
            ", or ",
            { href: "/locations/aurora", label: "Aurora" },
            ", use that city guide. Parker sits among those South Metro communities, and guests may drive in from more than one of them. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Parker for receptions?", "Yes. Parker is in Douglas County and inside our South Metro service area. We come to the venue for the event and leave afterward. Start with the quote form and include the date, address, guest count, and indoor or outdoor plan. Pricing is quoted for the event. We do not install home simulators or sell them."],
      ["How do I keep golf from taking over a Parker reception?", "Give the activity its own window and, if you can, its own corner away from dinner and speeches. A two-shot challenge lets guests join and then go back to the party. A company reception can use a team score so nobody has to finish a round. Send the reception timeline and the venue's vendor access times. We will say whether a short-play format fits the room, subject to space and the date being open."],
      ["How do I plan golf entertainment around a Parker wedding reception?", "Share the reception timeline and the venue's approved vendor access times. We can discuss a short-play format that does not interrupt speeches or dinner, subject to space and availability."],
      ["Can we book a Parker golf simulator for a few hours?", "Yes. Tell us the hours you want play available, whether that is a multi-hour backyard party, a shorter company window, or a longer reception. Setup and teardown sit inside the venue access time. The quote follows that duration and the Parker location. This page does not list an hourly rate."],
      ["Do you install a golf simulator in a Parker home?", "No. Center Cut Golf Co provides mobile event rentals in Parker. We set up for the gathering, run the station for the hours you name, and pack the equipment out afterward. A Stonegate, Pradera, Pinery, or Stroh Ranch house can be reviewed when the swing fits. Permanent home installation is not a service we offer."],
    ],
    nearby: ["castle-rock", "castle-pines", "lone-tree", "highlands-ranch", "centennial", "aurora"],
    events: ["weddings", "corporate-events", "private-parties", "tournaments-fundraisers"],
    image: "weddings",
  },
  {
    slug: "highlands-ranch",
    city: "Highlands Ranch",
    region: "South Metro",
    angle: "HOA gatherings, graduation parties and neighborhood celebrations",
    description: "Mobile golf simulator rental in Highlands Ranch, Colorado for HOA gatherings, graduation parties and neighborhood celebrations. Request a custom quote.",
    local: [
      "Highlands Ranch is a large unincorporated community in Douglas County, south of Denver, rather than its own city. Much of it is residential, with HOA amenities, recreation centers, and private homes used for graduations, birthdays, and neighborhood gatherings. The service is a mobile event rental. We do not install simulators in homes and we do not sell them.",
      "At a home, photograph the path from the street and note slopes or trees overhead. A graduation open house, with guests coming and going all afternoon, usually fits a rolling target game better than a scheduled tournament. Send the area, the hours, and the expected turnout through the quote form. We look at access and space, then quote travel and the rental for that Highlands Ranch event.",
    ],
    venue: "For a Highlands Ranch neighborhood event, hosts use private residences, clubhouses, and shared green space. A driveway and a reserved community room are different kinds of access, so the quote follows the site you actually have.",
    planning: "Before reserving entertainment, ask the HOA or facility manager about commercial vendors, noise, parking and temporary structures. At a home, photograph the route from the street to the proposed setup and check for slopes and overhead trees.",
    format: "For a graduation open house with guests arriving throughout the afternoon, use a rolling target challenge with an optional family leaderboard instead of a scheduled tournament.",
    notes: [
      {
        heading: "HOA, clubhouse, and neighborhood setups in Highlands Ranch",
        paragraphs: [
          [
            "Highlands Ranch gatherings often start with an HOA clubhouse, a recreation-center room, or a backyard. Town Center and BackCountry are useful landmarks when you describe the address, but the quote still needs the room or yard the host has reserved. A clubhouse booking should include the manager's vendor rules, parking, and whether the equipment can come through the main doors. A backyard needs a level path, overhead clearance, and a weather backup.",
          ],
          [
            "Corporate setups near Town Center can use an office or a reserved meeting room when the building allows a vendor load-in. If the address is in ",
            { href: "/locations/lone-tree", label: "Lone Tree" },
            ", ",
            { href: "/locations/littleton", label: "Littleton" },
            ", or ",
            { href: "/locations/parker", label: "Parker" },
            ", use that city guide. Highlands Ranch sits among those South Metro communities, and guests may drive in from more than one of them. Put the venue street on the ",
            { href: "/book", label: "quote form" },
            " so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you come to Highlands Ranch parties and HOA events?", "Yes. Highlands Ranch is in our South Metro service area. We travel to private homes and to community spaces when the event is set there. Booking starts on the quote form with the date, address, and whether the spot is indoors or outside. We confirm the site and availability in the quote. Prices are not published. We do not install or sell home simulators."],
      ["What is different about a shared Highlands Ranch facility?", "A private driveway and a clubhouse are not the same request. Send the size of the area you have, plus any insurance or vendor notes the manager already gave you. A home still needs a level path and overhead clearance. A drop-in graduation party fits casual turns. We will tell you if the space looks too small or the access looks unrealistic."],
      ["Can I arrange a simulator for a Highlands Ranch HOA event?", "Send the activity area the association has approved, the event hours, and the expected turnout so we can review the setup. Include any insurance or vendor notes you already have."],
      ["Can an HOA clubhouse or Town Center gathering host the simulator?", "Often, when the association or facility manager has approved a commercial vendor and the room leaves space for a swing. Send the reserved area, the event hours, parking notes, and any insurance wording you already have. A backyard near BackCountry or another neighborhood can also be reviewed with photos of the path from the street."],
      ["Do you also cover Lone Tree, Littleton, and Parker from a Highlands Ranch event?", "Yes. Those neighboring cities have their own service guides. Use the city where the venue actually is. A Highlands Ranch clubhouse is not a Lone Tree hotel stop, even when guests drive in from nearby. Put the street address on the quote form so the trip and the setup match that site."],
    ],
    nearby: ["castle-pines", "littleton", "lone-tree", "centennial", "castle-rock", "parker"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
  {
    slug: "lone-tree",
    city: "Lone Tree",
    region: "South Metro",
    angle: "Business meetings, receptions and client entertainment",
    title: "Lone Tree, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rental in Lone Tree, CO for meetings, client receptions, and company events. Mobile setup at your venue, not a walk-in bay. Request a quote.",
    local: [
      "Lone Tree is a Douglas County city on I-25, south of C-470 and County Line Road. Park Meadows, at 8401 Park Meadows Center Drive, sits on the north edge beside Lincoln Station. West of I-25 are Lone Tree Parkway, Heritage Hills, and Carriage Club. RidgeGate covers both sides of the highway, with Sky Ridge Medical Center at 10101 RidgeGate Parkway. Center Cut Golf Co brings a mobile simulator to the Lone Tree address and takes it away afterward. We do not install or sell home simulators.",
      "A business meeting, a client reception, a conference social, or a company celebration can use a short station in a hotel, an office, or another room the host controls. The Lone Tree Arts Center, at 10075 Commons Street, has rentable event spaces. The Lone Tree Civic Center, at 8527 Lone Tree Parkway, also lists meeting-space rentals. Those buildings are landmarks, not partner locations. Confirm the exact room and the outside-vendor policy with the venue. Send the agenda, the room layout, and the play window. There is no rate card on this page.",
      "A Park Meadows hotel, a RidgeGate office floor, and a house in Heritage Hills or Carriage Club are different carry-ins. A hotel or office usually means a loading path, an elevator, and a vendor arrival window. A neighborhood house needs a path from the street, overhead clearance, and power. Park Meadows sidewalks, a rail platform, and a hospital corridor are not setup sites. Say which site you have, including door width and whether the room turns over between sessions.",
    ],
    venue: "Lone Tree meetings and client receptions are often a hotel, an office, or a reserved event room along I-25. A simulator can be an optional social activity between sessions when that room is free.",
    planning: "For a meeting with breakout sessions, reserve a dedicated area that is not needed for presentations. Check door widths, floor protection, elevator access, and whether event equipment can remain in place during room changes.",
    format: "Run a team target competition during the social portion of a conference. Guests can take turns between sessions without committing to a full simulated round.",
    notes: [
      {
        heading: "Lone Tree golf simulator rental for meetings and receptions",
        paragraphs: [
          [
            "A golf simulator rental in Lone Tree is a mobile station at a gathering you are already hosting. People searching for indoor golf in Lone Tree, or for a golf simulator Lone Tree CO, are often looking for a bay they can walk into. Center Cut Golf Co is not a walk-in facility. We bring the simulator to the event and take it down when the rental ends. This is a mobile rental, not a home installation, and it is not equipment for sale.",
          ],
          [
            "A team outing or client reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A conference break belongs with ",
            { href: "/events/conferences-trade-shows", label: "trade show golf simulator rental" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "weddings" },
            ". A skills station at a charity outing or company golf day belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Share the Lone Tree social window, because the quote follows the hours the station is open.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Lone Tree address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. A Lone Tree date is confirmed after we review the room.",
          ],
        ],
      },
      {
        heading: "Indoor golf searches, hotel rooms, and neighborhood setups",
        paragraphs: [
          [
            "If the search was for indoor golf in Lone Tree, this service is still an event rental. There is no public bay and no walk-in appointment. A hotel ballroom, an office meeting room, a reserved event hall, or a room in a house can still be reviewed when the building allows the equipment. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. Those figures are planning estimates. Space, power, and access are confirmed in the quote.",
          ],
          [
            "Park Meadows, Lincoln Station, RidgeGate, and Sky Ridge are landmarks for directions. A shopping trip, a train arrival, or a hospital visit is not approval to place a simulator. We review a private address, or a room where the host already has permission for a vendor. If the same ballroom is also the presentation room, a reception-only window may fit better than leaving the equipment up all day. Guests should be able to skip the station.",
          ],
          [
            "If the address is in ",
            { href: "/locations/centennial", label: "Centennial" },
            ", ",
            { href: "/locations/castle-pines", label: "Castle Pines" },
            ", ",
            { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
            ", ",
            { href: "/locations/parker", label: "Parker" },
            ", or ",
            { href: "/locations/greenwood-village", label: "Greenwood Village" },
            ", use that city guide. Lone Tree sits among those South Metro communities, and guests may drive in from more than one of them. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Lone Tree business events?", "Yes. Lone Tree is in Douglas County, inside our South Metro service area. We bring the simulator to the meeting, reception, or client event and remove it afterward. Use the quote form with the date, room, guest count, and whether the space is indoors. We do not install or sell home simulators."],
      ["Can a simulator fit a Lone Tree meeting agenda?", "Only if it has its own space and a defined social window. A ballroom that is also the presentation room may not work while sessions are in that room. Send the agenda, a floor plan, door widths, and the play window. A team target game can run between sessions. Guests should be able to skip it."],
      ["Is there indoor golf in Lone Tree that we can walk into?", "No. Center Cut Golf Co does not operate a walk-in indoor golf facility in Lone Tree. We bring a mobile simulator to a meeting, reception, or company event and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["Can a Lone Tree hotel, office, or Arts Center room host the rental?", "Possibly, when the property has approved an outside vendor and the room leaves space for a swing. The Lone Tree Arts Center and the Civic Center are examples of rentable rooms, not partner venues. Send the building, the floor, the load-in path, and the hours the room is free."],
      ["What should I send for a Lone Tree meeting or client reception?", "Send the date, the street address, the guest count, the hours, and the agenda. Say if the site is a hotel near Park Meadows, an office in RidgeGate, or a house west of I-25. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["castle-pines", "highlands-ranch", "centennial", "parker", "littleton", "greenwood-village"],
    events: ["corporate-events", "conferences-trade-shows", "weddings", "tournaments-fundraisers"],
    image: "corporate-events",
  },
  {
    slug: "centennial",
    city: "Centennial",
    region: "South Metro",
    angle: "Company picnics and community event entertainment",
    title: "Centennial, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rental in Centennial, CO for company picnics, campus events, and fundraisers. We come to your venue. Not a walk-in bay. Request a quote.",
    local: [
      "Centennial is an Arapahoe County city in the South Metro area, between Denver and Douglas County. I-25 runs through the middle. Arapahoe Road and Dry Creek Road are the main east-west corridors. The Streets at SouthGlenn, at Arapahoe Road and University Boulevard, is the west-side mixed-use center. Centennial Center Park sits near the Civic Center on East Arapahoe Road. Dry Creek Station is the light-rail stop inside the city. Center Cut Golf Co brings a mobile simulator to the Centennial address and takes it away afterward. We do not install or sell home simulators.",
      "A company picnic, a campus gathering, a community fundraiser, or a neighborhood party can use a short station at a business campus, a rented room, or a house the host controls. Southglenn and Cherry Knolls sit on the west side. Walnut Hills and Homestead are west of I-25. Willow Creek and Foxridge are east of the highway. Piney Creek and Smoky Hill are farther east toward Parker Road and E-470. Send the address, the indoor or outdoor plan, and the hours. We confirm travel, the site, and the price before booking.",
      "A Dry Creek office, a SouthGlenn rented room, and a Piney Creek yard do not share a load-in. An office usually means a building entrance, an elevator, and a vendor window. A house needs a path from the street, overhead clearance, and power. Centennial Center Park, the High Line Canal Trail, and a shopping plaza are public places. A park visit or a shelter hold is not approval to place equipment.",
    ],
    venue: "Centennial company picnics and community events can use a private campus, a rented room, or another site the host controls. Centennial Center Park is a public park with its own permit rules.",
    planning: "Do not assume a shelter reservation at Centennial Center Park covers a simulator. The city prohibits installing structures, including inflatable amusements, and using park land for private enterprise unless a permit specifically allows it. Identify an authorized equipment area, suitable power, and a safe path for guests, or choose a private campus or rented room instead.",
    format: "A short accuracy challenge can work at a company picnic where families take part in several activities. Offer a separate spectator area and keep the queue away from food service.",
    notes: [
      {
        heading: "Centennial golf simulator rental for picnics and campus events",
        paragraphs: [
          [
            "A golf simulator rental in Centennial is a mobile station at a gathering you are already hosting. People searching for indoor golf in Centennial, or for a golf simulator Centennial CO, are often looking for a bay they can walk into. Center Cut Golf Co is not a walk-in facility. We bring the simulator to the event and take it down when the rental ends. This is a mobile rental, not a home installation, and it is not equipment for sale.",
          ],
          [
            "A company picnic, a campus reception, or a team outing belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A neighborhood party or a family gathering belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A skills station at a community fundraiser or a charity golf day belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Tell us when Centennial guests will visit the station, because that window is what the quote uses.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Centennial address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. We confirm a Centennial booking after the site and the date are reviewed.",
          ],
        ],
      },
      {
        heading: "Indoor golf searches, campus rooms, and neighborhood setups",
        paragraphs: [
          [
            "If the search was for indoor golf in Centennial, this service is still an event rental. There is no public bay and no walk-in appointment. A reserved campus room, a rented event room, or a room in a house can still be reviewed when the building allows the equipment. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. Those figures are planning estimates. Space, power, and access are confirmed in the quote.",
          ],
          [
            "The Streets at SouthGlenn, Dry Creek Station, and Centennial Center Park are landmarks for directions. A shopping trip, a train arrival, or a park reservation is not approval to place a simulator. We review a private address, or a room where the host already has permission for a vendor. An outdoor picnic needs a level area, power, a path that is safe for guests, and a weather backup. Keep the queue off the food line. A short accuracy game fits a schedule that already has other activities.",
          ],
          [
            "If the address is in ",
            { href: "/locations/lone-tree", label: "Lone Tree" },
            ", ",
            { href: "/locations/greenwood-village", label: "Greenwood Village" },
            ", ",
            { href: "/locations/aurora", label: "Aurora" },
            ", ",
            { href: "/locations/littleton", label: "Littleton" },
            ", or ",
            { href: "/locations/parker", label: "Parker" },
            ", use that city guide. Centennial sits among those South Metro communities, and guests may drive in from more than one of them. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you bring simulators to Centennial company events?", "Yes. Centennial is in our South Metro service area. We travel to business campuses, rented rooms, and other sites for company events. Request a quote with the date, address, indoor or outdoor plan, and guest count. Pricing is per event. We do not install or sell home golf simulators."],
      ["Can a Centennial picnic be indoors or outside?", "Either can be reviewed. An indoor room avoids weather. An outdoor picnic needs a level area, power, a safe path for guests, and a rain plan. Keep the queue off the food line. Send the site plan with your quote request."],
      ["Can I rent a simulator for Centennial Center Park?", "Only if the City of Centennial has issued a permit that specifically allows the equipment. A shelter reservation is not that permit. Park rules restrict structures, inflatable amusements, and private enterprise unless the city has given permission. A private campus or a rented room is usually simpler to review."],
      ["Is there indoor golf in Centennial that we can walk into?", "No. Center Cut Golf Co does not operate a walk-in indoor golf facility in Centennial. We bring a mobile simulator to a company picnic, campus event, or fundraiser and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["What should I send for a Centennial campus or neighborhood event?", "Send the date, the street address, the guest count, the hours, and whether the plan is indoors or outside. Say if the site is near SouthGlenn, along Dry Creek or I-25, or farther east toward Piney Creek or Smoky Hill. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["aurora", "littleton", "highlands-ranch", "lone-tree", "parker", "greenwood-village"],
    events: ["corporate-events", "private-parties", "tournaments-fundraisers"],
    image: "corporate-events",
  },
  {
    slug: "littleton",
    city: "Littleton",
    region: "South Metro",
    angle: "Garden weddings, milestone celebrations and nonprofit events",
    local: [
      "Littleton is the Arapahoe County seat in the southwest metro, and the city's boundaries also reach into Jefferson and Douglas counties. Historic downtown, garden venues, and indoor event rooms are part of the mix for weddings, milestone parties, and nonprofit gatherings. The rental comes to the event space and leaves with us. We do not install or sell home simulators.",
      "An outdoor plan needs an activity zone that stays off landscaped beds and main walkways, plus a sheltered backup if the weather turns. Ask the venue about load-in, surface protection, and power. Relaxed target play can come before a reception. A nonprofit may want a separately scheduled closest-to-the-pin contest with rules that are clear to guests. Describe the surface and the backup location on the quote form. We assess the Littleton site, travel, and the date, then send a price for that event only.",
      "A downtown Littleton room, a garden site, and a neighborhood house are different carry-ins. Downtown often means street parking and a reserved indoor room. A garden plan needs a defined activity zone and a sheltered backup. Guests may drive from Highlands Ranch, Englewood, or Centennial. The quote still follows the Littleton street.",
    ],
    venue: "Hudson Gardens in Littleton offers indoor and outdoor event settings and requires advance permission for organized events. For a garden reception or other Littleton venue, discuss simulator placement directly with the event team; we are not affiliated with the venue.",
    planning: "Plan an activity zone that avoids landscaped beds and primary walkways. Ask about load-in paths, floor or lawn protection and a sheltered alternative if weather makes the outdoor plan unsuitable.",
    format: "For an anniversary or wedding, use relaxed target play before the main reception. For a nonprofit event, consider a separately scheduled closest-to-the-pin contest with clear entry rules.",
    notes: [
      {
        heading: "Littleton golf simulator rental for garden, downtown, and neighborhood events",
        paragraphs: [
          [
            "A Littleton golf simulator rental is a mobile station at a wedding, milestone party, or nonprofit gathering you are already hosting. Guests stay at the garden, the downtown room, or the house instead of leaving for a separate indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is an event rental, not a walk-in facility and not a home installation.",
          ],
          [
            "A cocktail hour or reception belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". A birthday or family celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A closest-to-the-pin contest at a nonprofit gathering belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Tell us when Littleton guests will take turns, because that window is what the quote follows.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Littleton address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. We confirm a Littleton date after the site is reviewed.",
          ],
        ],
      },
      {
        heading: "Hudson Gardens and Buck Recreation Center notes for Littleton hosts",
        paragraphs: [
          [
            "A host may already have booked Hudson Gardens. It is a 30-acre site. The Inn is a historic log cabin built in 1941 and holds 175 guests year-round. The Bloom Room has roll-up walls and holds 150 guests year-round. The Pavilion can be open-air or enclosed, holds 150, and is available February 1 through August 31. Organized events need prior permission. We are not affiliated with Hudson Gardens. Get that permission, check ceiling height in the room you reserved, and send the venue notes with the quote. We do not claim the simulator fits the Inn, the Bloom Room, or the Pavilion.",
          ],
          [
            "Buck Recreation Center, at 2004 Powers Ave, rents multipurpose rooms of about 780 to 960 sq ft. Setup and cleanup must fit inside the reserved time. We are not affiliated with Buck Recreation Center. Ask the district for permission, check ceiling height, and send the room and the reservation hours. Room size is not a promise that a swing fits.",
          ],
          [
            "If the address is in ",
            { href: "/locations/highlands-ranch", label: "Highlands Ranch" },
            ", ",
            { href: "/locations/englewood", label: "Englewood" },
            ", ",
            { href: "/locations/centennial", label: "Centennial" },
            ", or ",
            { href: "/locations/denver", label: "Denver" },
            ", use that city guide. Littleton sits among those south and southwest metro communities. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Littleton weddings and nonprofit events?", "Yes. Littleton is inside our southwest metro service area. We bring a mobile simulator to weddings, milestone parties, and fundraisers. Booking starts with the quote form. Include the date, address, guest count, and whether you are planning indoors or outside. The quote states the price and any travel terms. Home simulator installation and sales are not offered."],
      ["What if the Littleton event is in a garden?", "Send the surface, overhead clearance, power, load-in path, and a sheltered backup. We still have to decide if the site is safe and level enough. Stay off planted beds and the main walking routes. Relaxed target play can fit the hour before a reception. A contest for a nonprofit should be scheduled on its own so the rules are obvious. We confirm those details before booking."],
      ["What should a Littleton host send if the event is at Hudson Gardens?", "Hudson Gardens is a 30-acre site. The Inn holds 175 and the Bloom Room holds 150, both year-round. The Pavilion holds 150 and is available February 1 through August 31. Organized events need prior permission. We are not affiliated with the venue. Get that permission, check ceiling height, and send the reserved space with the quote. We do not claim the simulator fits a specific Hudson Gardens room."],
      ["Can a Buck Recreation Center room in Littleton host the rental?", "Possibly, after the district approves the activity. Buck Recreation Center, at 2004 Powers Ave, rents multipurpose rooms of about 780 to 960 sq ft, and setup and cleanup must fit inside the reserved time. We are not affiliated with the venue. Check ceiling height and send the room notes. We do not claim the simulator fits those rooms."],
      ["Is there a walk-in golf simulator in Littleton?", "No. Center Cut Golf Co does not operate a walk-in bay in Littleton. We bring a mobile simulator to a wedding, milestone party, or nonprofit event and take it down afterward. Put the Littleton address on the quote form."],
    ],
    nearby: ["highlands-ranch", "lakewood", "centennial", "lone-tree", "denver", "englewood"],
    events: ["weddings", "tournaments-fundraisers", "private-parties"],
    image: "weddings",
  },
  {
    slug: "lakewood",
    city: "Lakewood",
    region: "West Metro",
    angle: "West metro receptions and community fundraisers",
    title: "Lakewood, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Rental in Lakewood, CO for Belmar receptions, private parties, and fundraisers. Mobile event rental, not a home install. Request a quote.",
    local: [
      "Lakewood is a Jefferson County city immediately west of Denver, with neighborhood parks, community event sites, and indoor rental rooms. Belmar is the city's best-known downtown district. The simulator is a mobile rental for the event. Center Cut Golf Co does not install one at a home and does not sell simulators.",
      "For a smaller indoor room, measure the open floor after tables and chairs are in place, not only the empty room. A skills station with a simple leaderboard can support a fundraiser. A casual target game fits a private celebration. Keep spectators in a planned spot so they are not in the swing. Request a quote with the date and address. Price and travel are part of the reply, not a listing on this page.",
    ],
    venue: "Heritage Lakewood Belmar Park has indoor and outdoor rental areas. A fundraiser or reception in Lakewood can also use a smaller indoor room.",
    planning: "If the event uses public festival grounds at a site such as Heritage Lakewood Belmar Park, ask the organizer about permit lead times, insurance, and vendor load-in. The park publishes separate requirements for large special events. For smaller indoor rooms, check the unobstructed swing area after tables and seating are installed.",
    format: "A skills station with a simple leaderboard can complement a community fundraiser, while a casual target game fits a smaller private celebration.",
    notes: [
      {
        heading: "Lakewood golf simulator rental for receptions and fundraisers",
        paragraphs: [
          [
            "A Lakewood golf simulator rental is a mobile station at a gathering you are already hosting. Guests stay at the reserved room, the office, or the house instead of driving to a fixed indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. Searches for golf simulator installation in Lakewood often mean a system left in a house. That is not this service. We provide turnkey mobile event rentals, not permanent residential builds.",
          ],
          [
            "A private celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A company reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A skills station at a community fundraiser belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". Put the Lakewood play hours on the request, because the quote follows that window. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Lakewood address, the date, the guest count, and whether the setup would be indoors or outside. A Lakewood request is reviewed before the date is held. The rental ends when the event ends, and the equipment leaves with us. A Foothills patio can still be reviewed when the ground is level and a weather backup is named.",
          ],
        ],
      },
      {
        heading: "Belmar, Green Mountain, and west metro event setups",
        paragraphs: [
          [
            "Belmar requests are often a reception, a fundraiser, or a company gathering in a reserved indoor room near that district. A public plaza or a festival lawn is not a setup unless the organizer has given written approval, which we do not assume. Green Mountain, Applewood, and the Foothills neighborhoods are more often a house, a garage, or a yard. Those stops need a path from the street, overhead clearance, power, and a weather backup if any of the plan is outside. Foothills lots can be sloped, so photos help. Send those photos with the quote.",
          ],
          [
            "Corporate, private, and fundraiser events can all be reviewed when the room or yard leaves space for a swing and a few people waiting. A company reception usually wants short turns. A private party can stay more casual. A fundraiser can use a simple leaderboard if the schedule has a clear window. Name the actual site. The quote follows the Lakewood street, not the neighborhood nickname. An Applewood or Green Mountain backyard is a different carry-in from a Belmar reception room, so photos of the path from the street help. Center Cut Golf Co still treats each of those as a mobile event rental for that date, not a permanent installation.",
          ],
          [
            "If the address is in ",
            { href: "/locations/denver", label: "Denver" },
            ", ",
            { href: "/locations/golden", label: "Golden" },
            ", ",
            { href: "/locations/wheat-ridge", label: "Wheat Ridge" },
            ", or ",
            { href: "/locations/morrison", label: "Morrison" },
            ", use that city guide. Lakewood sits in that west metro cluster, and guests may drive in from more than one of those communities. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you cover Lakewood receptions and fundraisers?", "Yes. Lakewood is in the west metro, inside our service area. We travel to the venue for the event. Use the quote form with the date, address, indoor or outdoor plan, and guest count. We confirm setup and availability in the quote and price the event then. We do not install or sell home golf simulators."],
      ["What should I check before a Lakewood public event?", "Send the written notes you already have on power, floor or turf protection, and crowd flow. Indoor rooms need the same honesty about furniture: measure the open floor after the banquet layout, and note the door and the load-in path. A leaderboard station can fit a fundraiser. A smaller party may only need casual play. We evaluate those constraints before we offer a quote."],
      ["Can a Lakewood fundraiser use a short skills station?", "Yes, when the schedule has a clear window and the room still leaves a safe swing after tables are set. A simple leaderboard can sit beside the rest of the program. Tell us the guest count, the hours, and whether people will play or only watch. We confirm games and staffing in the quote."],
      ["Do you install a golf simulator in a Lakewood home?", "No. Center Cut Golf Co provides mobile golf simulator event rentals in Lakewood. We set up for the gathering, run the station for the hours you name, and take the equipment away afterward. A permanent home installation is a different service, and we do not offer it. Put the event address, the date, and the indoor or outdoor plan on the quote form."],
      ["Can a Belmar or Green Mountain event host the rental?", "Yes, when the host has a room, garage, or yard with room for a swing and a few people waiting. A Belmar reception needs the reserved room, not the plaza. A Green Mountain, Applewood, or Foothills house can be reviewed with photos of the path from the street. Name the actual site on the quote form so travel and setup match that exact door."],
    ],
    nearby: ["denver", "golden", "arvada", "wheat-ridge", "morrison", "littleton"],
    events: ["tournaments-fundraisers", "weddings", "private-parties", "corporate-events"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "arvada",
    city: "Arvada",
    region: "West Metro",
    angle: "Family parties, recreation events and school fundraisers",
    title: "Arvada, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rental in Arvada, CO for family parties, school fundraisers, and recreation events. Mobile setup at your venue. Request a custom quote.",
    local: [
      "Arvada sits northwest of Denver in both Jefferson and Adams counties. Olde Town is the historic downtown around Grandview Avenue, with the G Line stop at the edge of that district. Wadsworth Boulevard and Ralston Road cross the city. Northwest Arvada holds newer neighborhoods toward the foothills, including Candelas and Leyden Rock. Center Cut Golf Co brings a mobile simulator to the Arvada address and takes it away afterward. We do not install or sell home simulators.",
      "A family party, a school or booster fundraiser, a recreation-room gathering, or a neighborhood celebration can use a short station at a house, a rented room, or another site the host controls. The Apex Center, at 13150 West 72nd Avenue, is the flagship of the Apex Park and Recreation District. The Arvada Center for the Arts and Humanities is at 6901 Wadsworth Boulevard. Those buildings are landmarks, not partner venues. A class or a recreation visit is not approval to place equipment. Send room size, floor type, doorway access, and ages.",
      "An Olde Town house, a central Arvada lot, and a Candelas or Leyden Rock clubhouse are different carry-ins. Older blocks near Grandview can mean street parking and a tight path from the curb. A newer northwest house may have a longer driveway and still need a photo of anything overhead. Olde Town sidewalks, the Ralston Creek Trail, and a park lawn are not setup sites. Youth-oriented events need a supervised waiting area clear of other sports and walkways.",
    ],
    venue: "Arvada family parties and school fundraisers can use a house, a rented recreation room, or another site the host controls. Olde Town and the northwest neighborhoods are different settings, not partner venues.",
    planning: "For a school or youth-oriented event, plan a supervised waiting area and keep the simulator clear of other sports and pedestrian routes. Check the facility's equipment and insurance requirements before setting the schedule. We do not have an arrangement with Apex, a school, or the Arvada Center.",
    format: "Use a short accuracy contest with age-appropriate participation. An adult gathering can use a separate, still simple, format. Avoid a full-round format when families are moving among activities.",
    notes: [
      {
        heading: "Arvada golf simulator rental for family and school events",
        paragraphs: [
          [
            "A golf simulator rental in Arvada is a mobile station at a gathering you are already hosting. People searching for indoor golf in Arvada, or for a golf simulator Arvada CO, are often looking for a bay they can walk into. Center Cut Golf Co is not a walk-in facility. We bring the simulator to the event and take it down when the rental ends. This is a mobile rental, not a home installation, and it is not equipment for sale.",
          ],
          [
            "A birthday, reunion, or family party belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A school, booster, or community fundraiser belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". A company gathering belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". Share the Arvada hours when families or coworkers will take turns.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Arvada address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. An Arvada date is confirmed after the space is reviewed.",
          ],
        ],
      },
      {
        heading: "Indoor golf searches, Olde Town, and northwest neighborhood setups",
        paragraphs: [
          [
            "If the search was for indoor golf in Arvada, this service is still an event rental. There is no public bay and no walk-in appointment. A rented recreation room, a clubhouse, or a room in a house can still be reviewed when the building allows the equipment. Some event setups use roughly a 15 ft × 15 ft footprint, plus clear space for a safe swing. A ceiling around 10 feet or higher is a helpful starting point. Those figures are planning estimates. Space, power, and access are confirmed in the quote.",
          ],
          [
            "Olde Town, the Apex Center, Candelas, and Leyden Rock are landmarks for directions. A trail walk, a recreation visit, or a downtown stroll is not approval to place a simulator. We review a private address, or a room where the host already has permission for a vendor. Check insurance and equipment rules before you lock the schedule. A short accuracy contest, with expectations matched to the ages attending, works better than a full round when families are moving among activities. An adult gathering can stay simple without using the same pace as a youth event.",
          ],
          [
            "If the address is in ",
            { href: "/locations/golden", label: "Golden" },
            ", ",
            { href: "/locations/westminster", label: "Westminster" },
            ", ",
            { href: "/locations/lakewood", label: "Lakewood" },
            ", ",
            { href: "/locations/wheat-ridge", label: "Wheat Ridge" },
            ", or ",
            { href: "/locations/denver", label: "Denver" },
            ", use that city guide. Arvada sits in that west and northwest metro group, and guests may drive in from more than one of those communities. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you come to Arvada family parties and fundraisers?", "Yes. Arvada is in our west metro service area, across Jefferson and Adams counties. We travel to homes and to rented rooms. Request a quote with the date, address, ages or guest mix, and whether the space is indoors or outside. Pricing is in the quote. We do not install home simulators or sell them."],
      ["Can a rented Arvada recreation room work?", "It can, when the room still has a safe swing after other uses of the building are considered. Send the dimensions, floor type, doorway width, power, and participant ages. Plan a supervised place to wait. A short accuracy contest fits families who are also doing something else."],
      ["Is there indoor golf in Arvada that we can walk into?", "No. Center Cut Golf Co does not operate a walk-in indoor golf facility in Arvada. We bring a mobile simulator to a family party, school fundraiser, or recreation event and take it down afterward. Put the event address on the quote form and say whether the setup would be indoors."],
      ["Can a school or booster fundraiser in Arvada use the rental?", "Yes, when the school or the host has approved the equipment and the space leaves a safe swing plus a supervised waiting area. Keep the station clear of other sports and walkways. Tell us the ages attending, the schedule, and whether the setup is indoors. Contest rules should stay separate from tickets or donations. We do not have an arrangement with a school."],
      ["What should I send for an Olde Town or northwest Arvada party?", "Send the date, the street address, the guest count, the ages if children will play, and whether the plan is indoors or outside. Say if the site is near Olde Town, in central Arvada, or toward Candelas or Leyden Rock. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["westminster", "golden", "lakewood", "broomfield", "denver", "wheat-ridge"],
    events: ["private-parties", "tournaments-fundraisers", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "westminster",
    city: "Westminster",
    region: "Northwest Metro",
    angle: "Staff appreciation events and hotel meeting socials",
    local: [
      "Westminster straddles Adams and Jefferson counties along the U.S. 36 corridor between Denver and Boulder. Hotels, offices, and neighborhoods draw people from both directions, so an activity at the event site can be easier than adding another stop. We bring a mobile simulator for the social part of the event and remove it afterward. Staff appreciation gatherings and hotel meeting socials can use a short station. We do not install home simulators and we do not sell them.",
      "Tell us whether you are looking at a ballroom, a meeting room, or a courtyard, and send a floor plan that shows the banquet layout plus the vendor entrance and access hours. A department-versus-department target game, with short turns, lets late arrivals join. Guests who do not want to play should have room to watch or to skip it entirely. Put the schedule and group size on the quote form. We confirm Westminster travel, the space, and availability, and we price that event rather than pointing at a package rate.",
      "A U.S. 36 hotel, an office meeting room, and a neighborhood house are different Westminster stops. Hotel plans usually need the vendor entrance and the hours the room is free. An office needs the load-in path. Guests may drive from Broomfield, Arvada, or Denver. The quote still follows the Westminster street.",
    ],
    venue: "For a Westminster gathering along the US 36 corridor, meeting attendees may be coming from both Denver and Boulder. A simulator at the event site can provide an optional activity without adding a separate stop to the itinerary.",
    planning: "For hotel or office events, identify whether the proposed space is a ballroom, meeting room or outdoor courtyard. Obtain a floor plan with the banquet layout and confirm the vendor entrance and access hours.",
    format: "Try a department-versus-department target game at a staff appreciation social, with short turns and a shared scoreboard so late arrivals can participate.",
    notes: [
      {
        heading: "Westminster golf simulator rental for staff events and meeting socials",
        paragraphs: [
          [
            "A Westminster golf simulator rental is a mobile station at a staff appreciation event, a hotel meeting social, or another gathering you are already hosting. Guests stay at the ballroom, the meeting room, or the office instead of leaving for a separate indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is an event rental, not a walk-in facility and not a home installation.",
          ],
          [
            "A staff appreciation event or company social belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A birthday or family gathering belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A conference break belongs with ",
            { href: "/events/conferences-trade-shows", label: "trade show golf simulator rental" },
            ". Tell us when Westminster guests will take turns. Short turns let late arrivals join without turning the social into a full round.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Westminster address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. We confirm a Westminster date after the room and the load-in are reviewed.",
          ],
        ],
      },
      {
        heading: "The MAC Grand Ballroom and other Westminster meeting rooms",
        paragraphs: [
          [
            "A host may already have booked The MAC Grand Ballroom. That room is 5,000 sq ft and can host up to 250 guests. Setup and teardown are included by the venue, and outside catering is welcome. We are not affiliated with The MAC. Ask for permission to bring a third-party activity, check ceiling height, and send the floor plan with the quote. We do not claim the simulator fits the Grand Ballroom. Venue setup help is not the same as approval for a golf station.",
          ],
          [
            "Other Westminster hotel or office rooms still need the same notes: the assigned space, the vendor entrance, the hours the room is free, and a floor plan after tables are set. A courtyard can be reviewed when the ground is level, overhead clearance and power are workable, and a weather backup is named. A public plaza or a hotel lobby is not a setup site unless the property has approved the equipment.",
          ],
          [
            "If the address is in ",
            { href: "/locations/broomfield", label: "Broomfield" },
            ", ",
            { href: "/locations/arvada", label: "Arvada" },
            ", ",
            { href: "/locations/denver", label: "Denver" },
            ", or ",
            { href: "/locations/thornton", label: "Thornton" },
            ", use that city guide. Westminster sits among those northwest metro communities. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Westminster hotels and offices?", "Yes. Westminster is between Denver and Boulder and is inside our service area. We set up at the event site for staff appreciation events, meeting socials, and similar gatherings, then leave. Start with the quote form: date, venue address, indoor or outdoor space, and guest count. A request is not a hold on the calendar. We review load-in and the room first. The quote includes the price and any travel terms. Home installation and simulator sales are not part of the business."],
      ["How can a Westminster event keep golf optional?", "Choose a short, beginner-friendly format and leave physical room for people who only want to watch. A team target game with brief turns lets late arrivals join without a long commitment. Tell us the agenda and the group size so the activity matches the time you actually have, whether that is a ballroom, a meeting room, or a courtyard. Send the floor plan with the quote request. We will say if the layout leaves a safe swing."],
      ["What should a Westminster host check if the gathering is at The MAC Grand Ballroom?", "The MAC Grand Ballroom is 5,000 sq ft and can host up to 250 guests. The venue includes setup and teardown, and outside catering is welcome. We are not affiliated with The MAC. Ask for permission to bring a third-party activity, check ceiling height, and send the floor plan with the quote. We do not claim the simulator fits that ballroom."],
      ["Is there a walk-in golf simulator in Westminster?", "No. Center Cut Golf Co does not operate a walk-in bay in Westminster. We bring a mobile simulator to a staff event, hotel social, or private gathering and take it down afterward. Put the Westminster address on the quote form."],
      ["What should a Westminster host send for a hotel or office social?", "Send the date, the street, the guest count, the hours, and a floor plan that shows the banquet layout. Say whether the space is a ballroom, a meeting room, or a courtyard, and include the vendor entrance and access hours. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["broomfield", "arvada", "denver", "boulder", "northglenn", "thornton"],
    events: ["corporate-events", "private-parties", "conferences-trade-shows"],
    image: "corporate-events",
  },
  {
    slug: "greeley",
    city: "Greeley",
    region: "Northern Front Range",
    angle: "Exhibitions, agricultural business gatherings and charity events",
    local: [
      "Greeley is the Weld County seat, east of Fort Collins and Loveland, with the University of Northern Colorado and a regional mix of agricultural business, exhibitions, and community fundraisers. We bring the equipment for the rental and take it away. We do not install home simulators and we do not sell them.",
      "Ask for exhibitor rules, power, move-in windows, and whether the space fits both swings and a line that stays out of the main aisle. A two-shot target challenge can give visitors a reason to stop. A charity event may want a timed contest with rules that stay separate from admission or donations. Send the manual or the site notes with the quote form, plus the date and address. Travel to Greeley is confirmed per event, along with the price. We will say if the footprint is too small before we propose a booking.",
      "Evans is the city directly south of Greeley, and it does not have its own page. The town was platted on November 22, 1869, at a Denver Pacific Railroad stop that was first called Stage and then named for John Evans, the territorial governor. Evans was the Weld County seat from 1870 until 1874, and again from 1875 until 1877, when the seat moved to Greeley. The city incorporated on November 15, 1885. The 2020 census counted 22,165 residents. U.S. 85 runs south from the U.S. 34 junction through Evans. The South Platte River runs through the city, with older blocks along the highway and newer houses west and south of the river. People give directions with U.S. 85, 23rd Avenue, and 37th Street, and 37th Street is one of the lines where Greeley and Evans meet. A house on the Evans side of that line is an Evans address even when guests talk about the whole area as Greeley.",
      "An older Evans block near U.S. 85 and a newer yard west or south of the South Platte do not share a carry-in. If the event is in Evans, write Evans and the street on this quote. If it is in Greeley, write Greeley. An Island Grove booking and a downtown Greeley room stay on the Greeley side of the form. A river trail, the highway shoulder, and a park reservation are not approval to place equipment. Send the private address or the assigned space, the same way you would for a Greeley exhibition, and say whether the setup is indoors or outside. The rental is for the street on the form, and it leaves when the event ends. We do not install a simulator in an Evans or Greeley house, and we do not sell one.",
    ],
    venue: "Greeley's Island Grove Regional Park offers exhibition, meeting and reception spaces. For an expo there or at another Weld County event site, verify directly that the organizer approves a simulator within the assigned footprint; there is no implied venue partnership.",
    planning: "For a show, send the power plan, move-in window, and booth dimensions. The space needs room for swings and a line that stays out of the main aisle. An Evans address, south of Greeley, belongs on this same quote. Name Evans or Greeley as the city on the door, and send the street.",
    format: "A two-shot target challenge can give visitors a reason to stop at a trade show booth. For a charity event, discuss a timed contest and scoring rules separately from the admission or donation process.",
    faqs: [
      ["Do you travel to Greeley exhibitions and charity events?", "Yes. Greeley is in Weld County and inside our northern Colorado service area. We come to the assigned space for the event when the footprint works. Request a quote with the date, address, indoor or outdoor plan, and expected traffic. Pricing is quoted for that booking, including travel. We do not install or sell home golf simulators."],
      ["Can golf help at a Greeley trade show booth?", "It can, when the booth is large enough for a swing and a line that stays inside your space. Send the exhibitor manual, booth dimensions, power, move-in window, and the traffic you expect. A two-shot target game is usually a better fit than a long round. For a charity event, keep contest rules separate from tickets or donations and tell us how you want scoring to work."],
      ["Should an Evans address use the Greeley quote?", "Yes. Evans does not have its own page. It is the city directly south of Greeley. It was platted in 1869, incorporated in 1885, and the 2020 census counted 22,165 residents. Write Evans and the full street if that is the city on the address. Write Greeley if the event is in Greeley. U.S. 85, 23rd Avenue, and 37th Street are the roads people mix up, and 37th Street is one of the places the two cities meet. A house near the South Platte and a booth at a Greeley exhibition are different reviews. Tell us which one you have, whether the setup is indoors or outside, and how guests will reach it. We confirm travel, the space, and the price for that stop. The form does not reserve the date."],
    ],
    nearby: ["windsor", "severance", "loveland", "johnstown", "milliken", "fort-collins"],
    events: ["conferences-trade-shows", "tournaments-fundraisers", "corporate-events"],
    image: "conferences-trade-shows",
  },
  {
    slug: "windsor",
    city: "Windsor",
    region: "Northern Front Range",
    angle: "Neighborhood gatherings, golf fundraisers and company celebrations",
    title: "Windsor, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf simulator rentals in Windsor, CO for neighborhood parties, company celebrations, and golf fundraisers. Mobile rental at your venue. Request a quote.",
    local: [
      "Windsor is a town in Weld County, with part of the community also in Larimer County, between Fort Collins, Loveland, and Greeley. Main Street is Colorado Highway 392 through the original downtown. Windsor Lake sits just north of that core, beside Boardwalk Park. The Cache la Poudre River runs along the western and southern sides of town. Water Valley is the lake and golf community to the east. RainDance is the newer neighborhood toward Crossroads Boulevard and I-25. Center Cut Golf Co brings a mobile simulator to the Windsor address and takes it away afterward. We do not install or sell home simulators.",
      "A neighborhood gathering, a company celebration, or a golf-themed fundraiser can use a short station at a house, a clubhouse, or another room the host controls. For an outdoor event, look for a level spot off the walking path. Wind, power, and a backup plan matter in an open area. A short target contest can sit before or after the main fundraiser program. A neighborhood party can use casual turns. Send the site, surface, access, and hours through the quote form. We evaluate Windsor travel and the setup, and we price that event after the review.",
      "A downtown block near Main Street, a house by Windsor Lake, and a newer street in RainDance or Water Valley are different carry-ins. Older lots can mean a gate and trees close to the roof. A newer driveway may be longer and still needs a photo of the surface and anything overhead. Guests may drive from Fort Collins, Loveland, Greeley, Severance, Timnath, or Mead. The quote follows the Windsor street, not the town where most people live.",
    ],
    venue: "For Windsor events near Windsor Lake or at a private neighborhood venue, the choice between public and private property matters. A public recreation space requires its own authorization; a private gathering needs approval from the property owner or facility. We do not have a partnership with the town, the lake, or a golf course.",
    planning: "For an outdoor event, look for a level spot off the walking path. Share wind exposure, available power, and a backup plan rather than assuming a lakeside site will work.",
    format: "For a golf-themed fundraiser, schedule a short target competition before or after the main event. At a neighborhood celebration, offer casual turns so guests can move freely between activities.",
    notes: [
      {
        heading: "Windsor golf simulator rental for neighborhood and golf events",
        paragraphs: [
          [
            "Golf simulator rentals in Windsor, CO are a mobile station at a gathering you are already hosting. Guests stay at the house, the clubhouse, or the reserved room instead of driving to Fort Collins or Greeley. Center Cut Golf Co brings the equipment for the hours you name and packs it out afterward. This is an event rental, not a home installation and not a walk-in bay.",
          ],
          [
            "A birthday, reunion, or neighborhood celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A team outing or company reception belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A skills station around a golf fundraiser belongs with ",
            { href: "/events/tournaments-fundraisers", label: "tournaments and fundraisers" },
            ". A wedding cocktail hour belongs with ",
            { href: "/events/weddings", label: "wedding golf simulator rental" },
            ". Name the Windsor hours guests will use the station, because the quote follows that window.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Windsor address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. A Windsor request is confirmed after travel and the site are reviewed.",
          ],
        ],
      },
      {
        heading: "Downtown, Windsor Lake, Water Valley, and nearby towns",
        paragraphs: [
          [
            "Downtown Windsor requests are often a house on the older grid or a gathering already on the calendar near Main Street. The sidewalks and Main Park are not a setup. Windsor Lake and Boardwalk Park are public recreation. A walk around the lake, a swim-beach visit, or a concert at the park is not approval to place equipment. The host needs a private address, or a room that has approved a vendor, with a defined place for the swing and a few people waiting.",
          ],
          [
            "Water Valley and the Poudre corridor are more often a house, a clubhouse, or a yard near the river trails. RainDance and the Crossroads Boulevard side sit closer to I-25, with newer construction and a different path from parking. Eastman Park and the Poudre River Trail are public corridors. Name the neighborhood if it helps place the stop. It is not a partnership. Highway 392 and Highway 257 explain the drive. They do not replace the street on the quote.",
          ],
          [
            "If the address is in ",
            { href: "/locations/greeley", label: "Greeley golf simulator rental" },
            ", ",
            { href: "/locations/fort-collins", label: "Fort Collins" },
            ", ",
            { href: "/locations/loveland", label: "Loveland" },
            ", ",
            { href: "/locations/severance", label: "Severance" },
            ", ",
            { href: "/locations/timnath", label: "Timnath" },
            ", or ",
            { href: "/locations/johnstown", label: "Johnstown" },
            ", use that city guide. Guest lists often mix those towns. Put the venue street on the form so travel and setup are reviewed for that site.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you come to Windsor neighborhood events and fundraisers?", "Yes. Windsor is between Fort Collins and Greeley and is inside our northern Colorado service area. We travel to private gatherings and to other event sites in town. Use the quote form with the date, address, guest count, and indoor or outdoor plan. The quote confirms travel, the space, and the price. We do not install or sell home simulators."],
      ["Can a Windsor event be outside?", "It can be reviewed, not assumed. We need a level location off pedestrian paths, power, a note on wind exposure, and a backup if weather turns. A fundraiser can schedule a short target contest beside the main program. A neighborhood party can stay casual. Send the site and the hours. We decide feasibility before booking."],
      ["Do you rent a golf simulator for a Windsor event?", "Yes, when the event address is in Windsor. We bring the simulator to that venue and take it down afterward. Mead, Severance, Timnath, Fort Collins, Loveland, and Greeley have their own guides. Put the Windsor street on the quote form. A request does not reserve the date."],
      ["Can the simulator sit near Windsor Lake or Boardwalk Park?", "Only if the host has a private site or a room with permission for the equipment. Windsor Lake, Boardwalk Park, Main Park, Eastman Park, and the Poudre River Trail are public places. A visit or a shelter hold is not approval. Send the private address, photos of the carry-in, and a weather backup if any of the plan is outside."],
      ["What should I send for a Windsor house, clubhouse, or company gathering?", "Send the date, the street, the guest count, the hours, and whether the plan is indoors or outside. Say if you are downtown, near Windsor Lake, in Water Valley, or toward RainDance and I-25. Include photos of the path from parking and anything overhead. Space, power, access, and price are confirmed in the quote."],
    ],
    nearby: ["greeley", "loveland", "fort-collins", "johnstown", "timnath", "severance"],
    events: ["tournaments-fundraisers", "private-parties", "corporate-events", "weddings"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "severance",
    city: "Severance",
    region: "Northern Front Range",
    angle: "Family parties, neighborhood gatherings, and small company events",
    title: "Severance Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Severance, Colorado for family parties, neighborhood gatherings, and small company events north of Windsor. Request a quote.",
    local: [
      "Severance is a town in Weld County, in Northern Colorado, founded in 1906. It sits north of Windsor, east of Fort Collins, and northwest of Greeley. Eaton is the next town to the east. State highways and county roads connect the town south to Windsor and west toward I-25. The Great Western Trail runs through the center of town on the former Great Western Railway, southwest toward Windsor and northeast toward Eaton. Center Cut Golf Co rents a mobile simulator for the gathering at your address. We bring it for the event and take it with us. We do not install a home system, and we do not sell simulators.",
      "Windsor is the larger town to the south, and many guest lists mix the two. Timnath and Fort Collins are to the west, in Larimer County, across the county line. Greeley, the Weld County seat, is farther to the southeast. A party in the older center of Severance and a party in a newer neighborhood toward Windsor are different carry-ins. One may be a short walk from a county road, with a gate and a yard that was once a farm lot. The other may be a subdivision street with a longer driveway and more open sky. Send the street either way. The nearest city name is not the door.",
      "Family parties, neighborhood gatherings, and small company events are the event types that fit. This is not a convention district. The site is often a house, a garage, or a local room. An indoor spot is easier to confirm. A yard can be reviewed when the ground is level, power is close, and there is room for a swing and a few people waiting off to the side. Wind on the plains is part of an outdoor plan, so name a backup room if the sky is part of the idea. Tell us whether children will play, because a birthday and a short company hour do not want the same pace.",
      "The Great Western Trail and any town park are public corridors, not setup sites. A walk on the trail is not approval to place equipment. We review a private address, or a room where the host already has permission for a vendor. Include photos, power, and whether the station would be indoors or outside. Travel inside the Castle Rock to Wellington service area is confirmed for that specific stop, along with the price. Sending the quote form does not reserve the date, and the rental leaves when the event ends.",
    ],
    venue: "Severance gatherings are usually a house or a small rented room north of Windsor, with the older center and the newer neighborhoods as the two common settings. The golf stays at that party instead of sending guests south into Windsor or west to Fort Collins.",
    planning: "The Great Western Trail and town parks need that owner's permission, which we do not assume from a walk or a shelter hold. A home or a private room is what we can review from the quote form. Include power, photos of the carry-in, and a weather backup if you want the station outside.",
    format: "A family party can rotate a few swings so the rest of the yard stays a party. A small company gathering can use one target game and then give the space back. A neighborhood celebration can stay casual so people join when they are ready.",
    notes: [
      {
        heading: "Severance parties and the Windsor town line",
        paragraphs: [
          [
            "Severance sits north of Windsor, and guest lists often mix the two towns. A Severance street stays on this page. If the gathering is in Windsor, open the ",
            { href: "/locations/windsor", label: "golf simulator rentals in Windsor, CO" },
            " guide and send that address. The nearest town name is not the door, and a request does not reserve the date.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Severance for family parties and neighborhood gatherings?", "Yes. Severance is in Weld County, north of Windsor and east of Fort Collins, inside the Northern Colorado area we cover. We bring the simulator to the address and remove it after the rental. Request a quote with the date, the street, indoor or outdoor plans, and the guest count. We answer with travel, the space, and a price together. Sending the form does not hold the date. We do not install a simulator in a home, and we do not sell one."],
      ["Is a Severance address different from Windsor, Timnath, or Fort Collins?", "Yes. Windsor is the town to the south and has its own page. Timnath and Fort Collins are west of here, in Larimer County, and they have their own guides too. Eaton is the next town to the east. If the event is in Eaton, name Eaton on the quote so we review that street rather than assuming Severance. Put the city that is actually on the address, because a county road can feel close to more than one town. Tell us about a yard gate, a farm lane, or a subdivision driveway. We review that stop before we say the date works."],
      ["What should I send for a Severance house party?", "Send the address, photos from the road to the spot you have in mind, and a note on overhead trees or a ceiling. Say how many guests will play and how many will watch. A birthday can use casual turns. A company gathering can use a short target game with a clear start and stop. If the plan is a yard, name an indoor backup, because wind on the plains is part of the review. Clubs and whether an attendant is included are spelled out in the quote after we see the space."],
    ],
    nearby: ["windsor", "greeley", "fort-collins", "timnath", "loveland"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "castle-pines",
    city: "Castle Pines",
    region: "South Metro",
    angle: "Neighborhood parties, weddings, and company receptions",
    description: "Mobile golf simulator rental in Castle Pines, Colorado for neighborhood parties, weddings, and company receptions south of Lone Tree. Request a quote.",
    local: [
      "Castle Pines is a Douglas County city on I-25, south of Lone Tree and north of Castle Rock, about 20 miles south of downtown Denver. Residents voted to form the city in 2007. It incorporated in 2008 as Castle Pines North and was renamed the City of Castle Pines in 2010. The established neighborhoods sit mostly west of the highway, including Hidden Pointe, Buffalo Ridge, and The Retreat. Newer development continues on the east side. Castle Pines Village borders the city to the south and is a separate community, not a city park or a venue we represent.",
      "Elk Ridge Park, off Lagae Road near Castle Pines Parkway, is the larger community park, with a playground, a splash pad, picnic pavilions, trails, and a multipurpose field. Coyote Ridge Park, northeast of Monarch Boulevard and Hidden Pointe Boulevard, has athletic fields, a skate park, and covered picnic areas. Retreat Park is in The Retreat neighborhood, and Daniel's Gate Park is a smaller pocket park with a playground and a field. Daniels Park, a Denver Mountain Parks property, lies just west of the city limits as open ranch land.",
      "A Castle Pines request is usually a wedding, a birthday, or a company reception at a house or a rented room. West-side lots often mean a driveway, a patio, and mature trees rather than a loading dock. Guests commonly drive in from Castle Rock, Lone Tree, and Highlands Ranch, so the party is already at home instead of at a separate golf stop. Tell us whether you are thinking of an indoor room, a covered patio, or a yard. We bring the simulator for that event and take it down afterward. We do not install or sell home simulators.",
    ],
    venue: "Castle Pines gatherings are usually at a private home or a rented room, not in a downtown ballroom. The golf can sit inside the party the host is already planning.",
    planning: "A city park, a trail, or a shared neighborhood green is not a setup site unless the owner has approved the equipment. Send the street address, whether the plan is indoors or outside, photos of the path from the driveway, and a weather backup for anything outdoors.",
    format: "A two-shot target challenge fits a wedding cocktail hour. A neighborhood birthday can stay casual so guests move between the yard and the house.",
    faqs: [
      ["Do you travel to Castle Pines for private events?", "Yes. Castle Pines is in Douglas County, inside the south end of the area we cover, between Lone Tree and Castle Rock. We come to the address for the rental and leave when the event is over. Start with the quote form and include the date, guest count, and whether you are looking at a room, a patio, or a yard. A request does not hold the date. Pricing is written for that event. We do not install or sell home golf simulators."],
      ["What should I send for a Castle Pines house or patio?", "Send the address, photos from the street to the setup, and a note on ceiling height or tree cover. West-of-I-25 neighborhoods can have sloped drives and tight side yards. Say how many people will play and how many will watch, and whether you want a short reception challenge or casual turns. We use that to judge access before we quote the date."],
      ["Can a Castle Pines company reception use a short game?", "Yes, when the room or patio has space for a swing and a few people waiting. A two-shot target game lets guests take a turn and go back to the reception. Tell us the agenda and about how long you want the station open. Clubs, the exact game, and whether someone is there to run it are confirmed in the quote, along with travel to that address."],
    ],
    nearby: ["castle-rock", "lone-tree", "highlands-ranch", "parker", "centennial"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "thornton",
    city: "Thornton",
    region: "Denver Metro",
    angle: "Office gatherings, family parties, and neighborhood celebrations",
    description: "Mobile golf simulator rental in Thornton, Colorado for office gatherings, family parties, and neighborhood celebrations north of Denver. Request a quote.",
    local: [
      "Thornton is a home-rule city incorporated on June 12, 1956, and named for Dan Thornton, then governor of Colorado. Most of the city is in Adams County, with a portion reaching into Weld County, about 10 miles north of downtown Denver. Interstate 25 passes through Thornton, and Interstate 76 clips the southeast edge. Original Thornton was laid out in the mid-1950s as a planned residential community on what had been farmland. The city has kept growing north toward Brighton and outward from that first set of blocks.",
      "Eastlake is the historic neighborhood in the north-central part of the city. It was platted in 1911 as a small agricultural town along the railroad, with a grain elevator and a street grid that still does not match the surrounding subdivisions, and Thornton annexed it in 1990. Northglenn sits to the west. The RTD N Line ends at Eastlake, so some guests may arrive by train as well as from Denver or Westminster by car. Newer residential streets surround that older core on the north, south, and east.",
      "Margaret W. Carpenter Park, at 112th Avenue and Colorado Boulevard, is the large central park, with a recreation center, walking loops, and athletic fields the city uses for community gatherings such as Thorntonfest. A private rental is more often a house, a neighborhood room, or a meeting space near the highway than a festival on that lawn. Office areas along I-25 and family blocks farther north are different stops, so the street address matters. We bring the simulator for the event and remove it afterward. We do not install or sell home simulators.",
    ],
    venue: "Thornton events are often a house, a neighborhood room, or a meeting space rather than one downtown hall. A simulator can give mixed-age guests a short activity without adding another stop north of Denver.",
    planning: "A public park, including Margaret W. Carpenter Park, needs the city's own approval before any equipment can be planned there, and we do not assume a shelter booking includes that. For a home or a private room, send the address, the carry-in path, power, and whether the setup is indoors or outside.",
    format: "Short target turns fit a staff gathering so late arrivals can still join. A family party can use casual swings between food and conversation.",
    faqs: [
      ["Do you come to Thornton for company events and family parties?", "Yes. Thornton is in Adams County, north of Denver, and inside our metro service area. We travel to the address for the rental period and pack up when it ends. Use the quote form with the date, guest count, and whether the space is a meeting room, a house, or somewhere outside. Availability is confirmed with the quote, not by sending the form. The price is for that event. We do not install or sell home golf simulators."],
      ["Does it matter where in Thornton the event is?", "Yes. Original Thornton, a room near I-25, and a house up by Eastlake are different drives and different carry-in paths. Eastlake's older grid and the RTD station are not themselves a setup. Tell us the cross streets or the full address, plus stairs, elevators, or a yard gate. We review that specific stop before we say the date works."],
      ["Can beginners join a Thornton office gathering?", "The plan can stay with a short target game so people who do not golf can take one turn and step out. Tell us the headcount and how long the social actually runs. A family party can be looser. Clubs and whether an attendant is included are spelled out in the quote, after we see the room and the Thornton address."],
    ],
    nearby: ["denver", "westminster", "brighton", "broomfield", "northglenn", "commerce-city"],
    events: ["corporate-events", "private-parties", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "erie",
    city: "Erie",
    region: "Northern Front Range",
    angle: "Old Town gatherings, backyard parties, and company events",
    title: "Erie, CO Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Erie, Colorado for Old Town gatherings, backyard parties, and company events between Boulder and I-25. Request a quote.",
    local: [
      "Erie is a town in both Boulder and Weld counties, west of I-25. The town's planning area runs from the north side of State Highway 52 south to State Highway 7, and from U.S. 287 on the west toward the interstate on the east. County Line Road follows the Boulder-Weld line and is a main north-south route through town. Old Town still centers on Briggs Street, where older houses sit among the shops, a remnant of the coal-mining community that predates the subdivisions farther south.",
      "Coal Creek Park, at 575 Kattell Street just east of Briggs Street, is about 6.5 acres, with walking trails, a picnic shelter, a playground, and a seasonal splash pad. Erie Community Park, at 450 Powers Street, has sports fields next to the community center. Off-street trails, including the Coal Creek and Rock Creek corridors, connect toward Lafayette, Louisville, and Broomfield. Newer neighborhoods fill in south toward Highway 7 and east toward I-25, so a Briggs Street party and a house near the highway are not the same site.",
      "Backyard birthdays, weddings, and smaller company gatherings can be reviewed here, with guests driving from Boulder, Lafayette, Longmont, and Broomfield. An Old Town lot can be narrow, with mature trees and street parking. A newer yard south of downtown is often wider and still needs a photo of anything overhead. Say which one you have, and whether the activity would be in a garage, a patio, or a rented room. We rent the simulator for the event and take it with us. We do not install or sell home simulators.",
    ],
    venue: "Erie celebrations are usually at a house or a local room, with Old Town and the newer neighborhoods south of it as the two common settings. Golf can be one station during the party rather than a separate outing.",
    planning: "Coal Creek Park and Erie Community Park are public parks, and a shelter reservation is not approval for a simulator. Send a private address, or the written approval and the exact area, plus photos, power, and how guests would line up off the walking path.",
    format: "Casual turns fit a backyard birthday so people can come and go. A wedding can use a short target challenge during the cocktail hour and then close the station for dinner.",
    faqs: [
      ["Do you travel to Erie for backyard parties and weddings?", "Yes. Erie is inside our northern service area, between Boulder and I-25, in both Boulder and Weld counties. We come to the venue for the date and leave afterward. Put the address, indoor or outdoor plan, guest count, and hours on the quote form. We look at the drive and the carry-in before confirming. The price is for that booking. We do not install home simulators or sell them."],
      ["What is different about an Old Town Erie yard?", "Briggs Street and the blocks around it are older and tighter than the subdivisions toward Highway 7. Send photos of the gate, the surface, and any trees or roof lines over the swing. A garage or a covered patio may be the simpler plan if the yard is small. A newer lot may have more open ground and a longer walk from the driveway. We need that picture before we quote."],
      ["Can a small Erie company gathering use the rental?", "Yes, if the room or yard fits a swing and a few people watching. Tell us how many coworkers will be there and whether you want a quick target game or open practice. Guests may be coming from Boulder, Lafayette, or Broomfield, but the setup is still at your address. The quote covers travel, the hours, and the format after we see the space."],
    ],
    nearby: ["lafayette", "louisville", "boulder", "longmont", "broomfield", "frederick"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "brighton",
    city: "Brighton",
    region: "Denver Metro",
    angle: "Community celebrations, company gatherings, and family parties",
    title: "Brighton, CO Golf Simulator Rental | Mobile | Center Cut",
    description: "Golf Simulator Rental in Brighton, CO for mobile events, family parties, and company gatherings. We bring the setup to your venue. Request a custom quote.",
    local: [
      "Brighton is the county seat of Adams County, and the city also extends into Weld County. It incorporated in 1887 and sits about 20 miles north of downtown Denver along the South Platte River. Interstate 76 is the usual highway approach from Denver and Thornton. The street grid downtown is still a small-city center, with farm country and newer subdivisions around it rather than a high-rise core. Guests for a north-metro party often come up I-76 from Thornton or across from the Weld County side.",
      "Historic downtown includes the Armory, a local landmark used as a performing arts center, along with shops on the main street. The city lists 22 neighborhood parks and five community parks. Benedict Park includes a disc golf course. Barr Lake State Park, east of town on Piccadilly Road, is a large reservoir park with trails, picnic sites, and a nature center, and it is known for birding along the Platte corridor.",
      "Requests from Brighton are often a family party, a company gathering, or a community fundraiser. A downtown block, a house in a subdivision near I-76, and a site closer to the river are different reviews. Send the actual address so the drive from Denver and the carry-in path match the place you have. A short activity at the party is the fit, not a trip to a separate simulator business. Center Cut Golf Co brings the equipment for the rental and takes it away. We do not install or sell home simulators.",
    ],
    venue: "Brighton gatherings mix downtown rooms, neighborhood houses, and private sites near the South Platte. A simulator can be one part of a celebration that is already on the calendar.",
    planning: "Barr Lake State Park and the city's parks need that agency's own approval, which we do not assume from a picnic reservation. A home, a rented room, or another private address is what we can review from the quote form. Include power, indoor or outdoor plans, and the guest count.",
    format: "A family party can keep casual turns so children and adults share a short station. A fundraiser can use a timed target contest if the schedule has a clear window for it.",
    notes: [
      {
        heading: "Brighton golf simulator rental for family and company gatherings",
        paragraphs: [
          [
            "A Brighton golf simulator rental is a mobile station at a gathering you are already hosting. Guests stay at the house, the rented room, or the company event instead of driving to a fixed indoor bay. Center Cut Golf Co brings the simulator for the hours you name and takes it down afterward. This is not a walk-in venue, and it is not a home installation.",
          ],
          [
            "A family party or backyard celebration belongs with ",
            { href: "/events/private-parties", label: "private parties" },
            ". A team gathering or company event belongs with ",
            { href: "/events/corporate-events", label: "corporate events" },
            ". A community fundraiser can use a short skills station when the schedule has a clear window. Tell us the Brighton hours guests will be at the station.",
          ],
          [
            "Start on the ",
            { href: "/book", label: "quote form" },
            " with the Brighton address, the date, the guest count, and whether the setup would be indoors or outside. The ",
            { href: "/events", label: "event guides" },
            " help if the format is still open. A Brighton date is confirmed after the drive and the site are reviewed.",
          ],
        ],
      },
      {
        heading: "Mobile event setups across Brighton",
        paragraphs: [
          [
            "Corporate and team events along the I-76 and E-470 corridor are usually an office or a reserved meeting room. Name the building, the load-in path, and the hours the room is free. Those highways are approaches, not setup sites. Short turns fit a company gathering where people are also eating and talking.",
          ],
          [
            "Community and family gatherings near Downtown Brighton and the Adams County Fairgrounds or Barr Lake area are often a rented room or a house already on the calendar. Downtown sidewalks, the fairgrounds, and Barr Lake State Park are not setup sites unless that property has given its own approval, which we do not assume. Residential backyard and garage parties need a path from the street, overhead clearance, power, and a weather backup if the plan is outside.",
          ],
          [
            "Mobile event delivery means we come to that address, set up for the rental, and leave when it ends. A fixed indoor bay is a different plan, and Center Cut Golf Co does not operate one in Brighton. If the address is in ",
            { href: "/locations/thornton", label: "Thornton" },
            ", ",
            { href: "/locations/commerce-city", label: "Commerce City" },
            ", ",
            { href: "/locations/erie", label: "Erie" },
            ", or ",
            { href: "/locations/frederick", label: "Frederick" },
            ", use that city guide. Guests may drive in from those communities. The quote still follows the Brighton venue.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Brighton for community and company events?", "Yes. Brighton is the Adams County seat, about 20 miles north of downtown Denver, and it is inside the area we cover up to Wellington. We travel to the address you send and leave when the rental ends. Start with the quote form: date, venue, indoor or outdoor plan, and guest count. We confirm the drive and the space together. Pricing is per event. We do not install or sell home golf simulators."],
      ["Can the rental be part of a Brighton family party?", "Yes. Tell us whether the party is at home, in a rented room, or at another private site, and send photos if it is outside. A subdivision near I-76 and a house closer to downtown will not have the same access. Casual turns usually fit a mixed-age group better than a long round. We quote the hours you actually need."],
      ["How should I describe an outdoor Brighton party?", "Send the surface, the path from the street, power, and a backup if the weather turns. A house near I-76 and a site closer to downtown do not load in the same way. If you also have an indoor room, describe both and say which one you prefer. We compare those options, the guest count, and the date when we write the quote."],
      ["Is a Brighton golf simulator rental a bay we drive to?", "No. Center Cut Golf Co brings the simulator to the Brighton address for the event and takes it away afterward. Guests stay at the party instead of driving to a fixed indoor bay. A backyard, garage, rented room, or company space can be reviewed when the swing fits. Put the street, the date, and the indoor or outdoor plan on the quote form."],
      ["Can a company event along I-76 or E-470 use a mobile setup?", "Yes, when the host has an indoor room or another approved space with room for a swing. Highway frontage is not a venue. Tell us the building, the load-in path, the guest count, and the hours. A Downtown Brighton gathering or a residential garage party is a different carry-in, so name the actual site."],
    ],
    nearby: ["thornton", "commerce-city", "erie", "frederick", "denver"],
    events: ["private-parties", "corporate-events", "tournaments-fundraisers"],
    image: "private-parties",
  },
  {
    slug: "lafayette",
    city: "Lafayette",
    region: "Boulder County",
    angle: "Old Town parties, weddings, and neighborhood celebrations",
    description: "Mobile golf simulator rental in Lafayette, Colorado for Old Town parties, weddings, and neighborhood celebrations in Boulder County. Request a custom quote.",
    local: [
      "Lafayette is a Boulder County city south of the Boulder-to-Erie stretch and north of Broomfield, with Louisville to the west. Old Town runs along Public Road, the main street, where small blocks, local shops, and houses sit close to the sidewalk. City hall is on South Public Road. A gathering here can draw guests from Boulder, Erie, and Broomfield in the same afternoon, so the party stays in town instead of adding a drive to a golf course.",
      "Waneka Lake Park, at 1600 Caria Drive west of Public Road, covers 147 acres. The city describes a 1.2-mile fitness trail around the lake, picnic shelters, and room for walking and wildlife viewing. It is the large public park in Lafayette. The streets east and west of Public Road, and the neighborhoods toward the Erie and Broomfield lines, are where home parties actually happen.",
      "A Lafayette booking is usually a wedding, a birthday, or a company social at a house or a rented room. Old Town lots can be tight, with alleys and street parking instead of a wide driveway, and trees close to the house. A street farther from Public Road may have a broader yard and a simpler path from the garage. Photograph the difference and send it with the quote. The simulator is rented for the event and leaves with us. We do not install or sell home simulators.",
    ],
    venue: "Lafayette events are often an Old Town house, a neighborhood yard, or a rented room within a short drive of Boulder and Broomfield. The activity can stay on site for the part of the day you choose.",
    planning: "Waneka Lake Park and other public grounds need the city's approval before equipment can be considered, and we do not treat a park visit or a shelter hold as that approval. Send a private address or the approved area, plus photos, power, and whether you want the station indoors or outside.",
    format: "A wedding can open a short target station before dinner. A neighborhood party can leave the format casual so guests drift between the yard and the table.",
    faqs: [
      ["Do you come to Lafayette for weddings and neighborhood parties?", "Yes. Lafayette is in Boulder County, inside our service area, between Louisville, Broomfield, and Erie. We bring the simulator to the venue and remove it when the event ends. Use the quote form with the date, address, guest count, and indoor or outdoor plan. We review access before we confirm. The quote includes the price for that date. We do not install or sell home golf simulators."],
      ["Will an Old Town Lafayette house work?", "Sometimes. Public Road blocks are close together, and a safe swing needs more than a sidewalk. Send the yard or room dimensions, the path from the street or the alley, and anything overhead. If the lot is too tight, a rented room may be the clearer plan. We will say so after we see the photos rather than guessing from the city name."],
      ["Can coworkers from Boulder and Broomfield share a Lafayette setup?", "Yes. The point of bringing the simulator to Lafayette is that guests from those cities can stay at one party. Tell us the headcount and whether you want a brief target game during a company social or looser turns at a private celebration. The quote confirms travel to your address, the hours, and the format that fits the space."],
    ],
    nearby: ["erie", "boulder", "broomfield", "louisville", "longmont"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "greenwood-village",
    city: "Greenwood Village",
    region: "South Metro",
    angle: "Company receptions, client events, and hotel socials",
    title: "Greenwood Village Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Greenwood Village, Colorado for company receptions and hotel socials in the Denver Tech Center on I-25. Request a quote.",
    local: [
      "Greenwood Village is a home-rule city in Arapahoe County, immediately south of Denver. It incorporated in 1950 and adopted a home-rule charter in 1968. The name comes from the Greenwood Ranch. Interstate 25 runs through the city, and the offices, hotels, and shops along that highway are what people mean by the Denver Tech Center. Part of the Denver Technological Center is inside Greenwood Village and part is inside Denver, near where I-25 meets I-225. Greenwood Plaza, on the west side of I-25 between Belleview Avenue and Arapahoe Road, is the other large office district the city groups with the Tech Center and the Village Center.",
      "The city sits between Denver on the north and Centennial on the south. A Greenwood Village address is usually a hotel, an office floor, or a neighborhood set back from the highway, rather than a downtown block. RTD light rail stops in the city at Arapahoe Station by the Village Center, at Orchard Station, and at Dayton Station along I-225. Guests for a company reception may come from Denver, Centennial, Lone Tree, or Aurora and meet at the building instead of adding a separate golf stop. A ballroom and a conference room on an upper floor are different carry-ins. One may have a service elevator. The other may be a passenger car and a narrow door.",
      "Requests here are usually a client social, a meeting reception, or a celebration in a rented room. Name the building, not only the city, and say whether you want the station during a cocktail hour or between sessions. We bring the simulator for that event and take it down afterward. The rental ends when the event ends. We do not leave a simulator in a house, and we do not sell them.",
    ],
    venue: "A Greenwood Village gathering is often a hotel social or an office reception in the Tech Center or Greenwood Plaza. The golf can sit inside the event the host is already running, for the hours that room is actually free.",
    planning: "A light-rail platform, a hotel driveway, or a lawn beside I-25 is not a setup site. Ask the property whether an outside vendor may use a specific room, then send that room, the load-in path, the power, and the hours the space is empty. A building name is not permission to roll equipment in.",
    format: "A two-shot target game fits a client reception so people can take a turn and return to the conversation. A meeting social can use short team turns between sessions.",
    faqs: [
      ["Do you travel to Greenwood Village for company events?", "Yes. Greenwood Village is in Arapahoe County, inside the south-metro portion of our service area, along I-25 south of Denver. We come to the hotel, office, or other address for the rental and leave when it is over. Start with the quote form and include the date, the building, the guest count, and whether the space is a ballroom or a smaller room. Sending the form does not hold the date. The price is written for that event. We do not install or sell home golf simulators."],
      ["Can a Denver Tech Center hotel or office use the rental?", "Often, when the property has a room that can be set aside and has agreed to an outside vendor. The Tech Center spans Greenwood Village and Denver, so the street address decides the drive and the door we use. Tell us the floor, the elevator, and whether the room has to be cleared for a session in the middle of the day. A driveway, a station platform, and a lawn along the highway are not options we can review as a setup."],
      ["What should I send for a Greenwood Village meeting reception?", "Send the agenda, the play window, and a note on door width and power. Say how many people will hit and how many will only watch. A two-shot target game keeps a client reception moving. Short team turns fit the gap between sessions. Clubs, the exact game, and whether someone is there to run the station are confirmed in the quote, along with travel to that Greenwood Village address."],
    ],
    nearby: ["denver", "centennial", "lone-tree", "aurora", "highlands-ranch", "cherry-hills-village"],
    events: ["corporate-events", "conferences-trade-shows", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "louisville",
    city: "Louisville",
    region: "Boulder County",
    angle: "Downtown gatherings, weddings, and neighborhood parties",
    title: "Louisville Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Louisville, Colorado for downtown gatherings, weddings, and neighborhood parties near Superior and Lafayette. Request a quote.",
    local: [
      "Louisville is a home-rule city in southeastern Boulder County. It began as a coal-mining camp around the Welch Mine in 1877, was named for Louis Nawatny, and incorporated on June 3, 1882. U.S. Highway 36, the Denver-Boulder Turnpike, forms the city's southwestern edge. Superior is the town on the other side of that highway. Lafayette is the city to the northeast. Louisville describes itself as about nine miles east of Boulder. State Highway 42 and the Northwest Parkway are the other routes people use when they drive in.",
      "Historic downtown is on Main Street, and city hall is at 749 Main Street. The blocks are small, with older houses, local shops, and street parking rather than a highway interchange. A wedding or a birthday that draws people from Boulder, Lafayette, and Broomfield can stay on those blocks or in a neighborhood just off them. If the party is in Superior, that town has its own guide. A guest who only lives there is still booked at the Louisville address when the event is on this side of U.S. 36. An alley lot near Main Street and a wider yard toward Lafayette will not share the same path from the curb.",
      "Weddings, neighborhood parties, and smaller company socials can use a mobile rental. Say whether you have a room near Main Street, a house, or a patio, and send a photo of anything overhead. This is a rental for the event. A home installation is a different business, and there is nothing on this page for sale.",
    ],
    venue: "Louisville events are often a Main Street room, a house a few blocks off downtown, or a neighborhood yard between Superior and Lafayette. The activity can stay on site for the part of the day you choose.",
    planning: "Main Street, the U.S. 36 shoulder, and a city park are not setup sites. A shelter reservation is not approval for equipment. Send a private address, or the written okay and the exact area, plus photos, power, and whether the swing would be indoors or in a yard the owner has cleared.",
    format: "On a Main Street wedding, a handful of shots before the reception starts keeps the line short. A house party can skip the scoreboard and let guests hit when they feel like it.",
    faqs: [
      ["Do you come to Louisville for weddings and neighborhood parties?", "Yes. Louisville is in Boulder County, inside our service area, between Superior, Lafayette, and Boulder. We bring the simulator to the venue and remove it when the event ends. Use the quote form with the date, the address, the guest count, and whether the plan is indoors or outside. We look at the carry-in before we confirm. The quote includes the price for that date. We do not install home simulators, and we do not sell them."],
      ["Will a house or room near Main Street in Louisville work?", "It depends on the lot. Houses just off Main Street often have a short yard, an alley, and trees close to the roof. Measure the open ground and the path from the curb, and photograph anything hanging over the swing. If that space is too narrow, describe a rented room instead. A newer yard toward Lafayette is a separate review, usually with a longer driveway and more open sky."],
      ["Can guests from Boulder, Lafayette, and Superior share a Louisville setup?", "That mix is common. Those towns are a short drive, which is why hosts keep the party in Louisville rather than sending everyone to a course. Share how many guests will actually play and whether the hour is a company social or a private celebration. We match a brief target game or a slower rotation to that group, then confirm travel and the hours in the quote."],
    ],
    nearby: ["superior", "lafayette", "boulder", "broomfield", "erie", "longmont"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "berthoud",
    city: "Berthoud",
    region: "Northern Front Range",
    angle: "Backyard parties, weddings, and small company events",
    title: "Berthoud Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Berthoud, Colorado for backyard parties, weddings, and small company events between Loveland and Longmont. Request a quote.",
    local: [
      "Berthoud is a town in both Larimer and Weld counties, between Longmont and Loveland. The town calls itself the Garden Spot of Colorado. Most of the older town is in Larimer County, west of I-25. Ground toward the interstate reaches into Weld County, so the county on a quote can change with the street address. Colorado Highway 56 is Mountain Avenue through downtown and continues east to I-25. U.S. 287 is the north-south road on the west side of town. In 2007 that highway was moved off Mountain Avenue so through traffic would bypass downtown.",
      "Downtown is still Mountain Avenue, a rail line crosses it, and town hall is at 807 Mountain Avenue. A backyard on those blocks is a different stop from a house in the eastern part of town by the interstate. Guests often drive from Loveland, Longmont, or Johnstown and expect the party to be at the host's address rather than at a separate simulator stop. An older lot downtown may mean street parking and a gate. A newer yard toward I-25 may be more open and still needs a note on the surface and anything overhead.",
      "Birthdays, weddings, and small company gatherings are the requests we see for this stretch of the corridor. Tell us which side of town you are on and whether the activity would be in a garage, a yard, or a rented room. We pack the equipment out the same day. Center Cut Golf Co does not install simulators in homes or sell home units.",
    ],
    venue: "Berthoud celebrations are usually at a house or a local room, either along Mountain Avenue or in the neighborhoods toward I-25. Golf can be one station during the party rather than a trip into Loveland or Longmont.",
    planning: "The sidewalks on Mountain Avenue and the I-25 interchange are public right-of-way, not event floors. We review a private address, or a room where the host already has permission for equipment. Include photos, power, indoor or outdoor plans, and a weather backup if the party is outside.",
    format: "A birthday in a Berthoud yard can rotate a few swings at a time so the rest of the party keeps moving. For a wedding, a closest-to-the-pin station during photos works better than leaving the simulator up through dinner.",
    faqs: [
      ["Do you travel to Berthoud for backyard parties and weddings?", "Yes. Berthoud is between Loveland and Longmont, inside the northern Front Range area we cover from Castle Rock to Wellington. We come to the address for the rental and leave afterward. Put the date, indoor or outdoor plan, guest count, and hours on the quote form. We look at the drive and the carry-in before confirming. The price is for that booking. We do not install home simulators or sell them."],
      ["Does it matter which side of Berthoud the party is on?", "Yes. A house off Mountain Avenue and a house in the eastern area toward I-25 are different drives, and they can fall in different counties. Downtown lots are often tighter, with the rail line and street parking nearby. The highway side may have a longer walk from the driveway and more open sky. Send the address and photos of the gate, the surface, and any trees or roof lines over the swing. We need that picture before we quote."],
      ["Can a small Berthoud company gathering use a short game?", "A staff gathering can use the rental when the room or yard has a clear swing and a place to stand. Tell us whether the group wants one target game or a looser hour of practice, and how long the station should stay open. Coworkers may come from Loveland to the north or Longmont to the south, but the setup is the Berthoud address on the form. Travel, hours, and the game are set in the quote after we see the space."],
    ],
    nearby: ["loveland", "longmont", "johnstown", "mead", "frederick", "firestone"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "johnstown",
    city: "Johnstown",
    region: "Northern Front Range",
    angle: "Company gatherings, neighborhood parties, and fundraisers",
    title: "Johnstown Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Johnstown, Colorado for company gatherings, neighborhood parties, and fundraisers on the I-25 corridor. Request a quote.",
    local: [
      "Johnstown is a Northern Colorado town on the Weld and Larimer county line. Most of the town, including the original downtown, is in Weld County. The northwest side, around the I-25 and U.S. 34 interchange, reaches into Larimer County. That interchange is the west edge of town. Loveland is the larger city to the northwest along U.S. 34. Greeley is to the east on the same highway. Windsor is to the north, Berthoud is to the south, and Milliken is the next town east. A Johnstown quote has to say which of those approaches matches the address.",
      "The original town sits east of the interstate. Colorado Highway 60 runs through that older center and on toward Milliken. A house on those blocks and a site beside the highway interchange are different carry-ins. One is a small-town street. The other is the retail and office area built for I-25 and U.S. 34. Guests may be driving from Loveland, Windsor, or Greeley. The county line also runs through town, so two events a short drive apart can be a different route from the highway. Put the street on the form so the review matches the place you have.",
      "Company gatherings, neighborhood parties, and fundraisers are the shapes that fit. We look at a private room or a yard the owner has approved. A store lot at the interchange is not a venue we schedule. Nothing stays on site after the rental, and we are not a shop for home simulators.",
    ],
    venue: "Johnstown events mix older blocks east of I-25 with neighborhood houses and private rooms closer to U.S. 34. A simulator can be one part of a gathering that is already on the calendar.",
    planning: "Highway frontage at I-25 and U.S. 34 is not a setup, and a retail parking lot is not approval to place equipment. Send the house, the neighborhood room, or another private address, and say whether the plan is indoors or outside. Add power, the path from the street, and a backup if the sky is part of the plan.",
    format: "Short target turns fit a company gathering so late arrivals can still join. A neighborhood party can stay casual. A fundraiser can use a timed contest if the schedule has a clear window that is separate from check-in.",
    faqs: [
      ["Do you come to Johnstown for company events and neighborhood parties?", "Yes. Johnstown sits on I-25 between Loveland and Greeley, and it is inside the northern range we travel. The simulator comes to that address for the rental and goes home with us. On the quote form, include the date, how many guests, and whether you are looking at a meeting room, a house, or an outdoor yard. The form itself does not reserve the calendar. We price that stop on its own. Home installation and simulator sales are not services we offer."],
      ["Which Johnstown address should I put on the quote?", "The full street address. Downtown, east of the interstate along Highway 60, is not the same stop as the northwest side at I-25 and U.S. 34, and those areas are not even in the same county. Tell us about stairs, a yard gate, or a freight door. Milliken, Loveland, and Windsor are nearby, but the drive and the carry-in follow your address, not the closest highway exit. We review that specific stop before we say the date works."],
      ["Can a Johnstown fundraiser use a short contest?", "A timed target contest is worth discussing when the event has a window for it and the space fits a swing plus a line. Keep the rules separate from tickets or donations, and tell us how you want scoring to work. A company gathering may only need short turns. Send the schedule, the headcount, and whether the station is indoors. Clubs and whether an attendant is included are spelled out in the quote."],
    ],
    nearby: ["loveland", "windsor", "greeley", "berthoud", "milliken", "fort-collins"],
    events: ["corporate-events", "private-parties", "tournaments-fundraisers"],
    image: "corporate-events",
  },
  {
    slug: "frederick",
    city: "Frederick",
    region: "Northern Front Range",
    angle: "Neighborhood celebrations, company events, and family parties",
    title: "Frederick Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Frederick, Colorado for neighborhood celebrations, company events, and family parties in the Carbon Valley. Request a quote.",
    local: [
      "Frederick is a statutory town in Weld County, incorporated in 1907. It sits in the Carbon Valley with Firestone to the north and Dacono to the south. People often call Frederick, Firestone, and Dacono the Tri-Towns. Erie is to the southwest and Longmont is to the west. The town is on the I-25 corridor where Colorado Highway 52 crosses the interstate, north of the Denver metro and south of Berthoud. The town's transportation plan also describes State Highway 119 along the north side, so one Frederick address can sit near Highway 52 and another closer to Highway 119.",
      "Frederick was laid out as a coal town, and it still has a historic downtown alongside newer residential streets. A party in the older blocks and a gathering in a newer subdivision are different paths from the curb. Guests drive in from Erie, Longmont, Berthoud, and the north side of the Denver metro. We also serve nearby Dacono, to the south. Firestone, to the north, has its own guide, so a Firestone street should use that page. A Dacono address can be quoted here if you write the town and the street on the form. The activity has to fit the space you already have, with room for a swing and a few people waiting off to the side.",
      "Neighborhood celebrations, company events, and family parties can use a mobile rental. Send the street, not only the town name, and say whether you are thinking of a garage, a yard, or a rented room. The visit is for the event on your form. We do not install a system in a house, and we do not sell simulators.",
    ],
    venue: "Frederick gatherings are usually a house or a rented room in the Carbon Valley, with the older downtown and the newer neighborhoods as the two common settings. The golf stays at that party instead of becoming a separate stop on I-25.",
    planning: "Highway 52 frontage and town open space need that property owner's own approval, which a picnic hold does not provide. A home, a rented room, or another private address is what we can review from the quote form. Include power, photos of the carry-in, and whether you want the station indoors or outside.",
    format: "A family party can keep casual turns so children and adults share a short station. A company event can use a brief target game and then give the room back to the rest of the agenda.",
    faqs: [
      ["Do you travel to Frederick for family parties and company events?", "Yes. Frederick is a Weld County town on I-25 at Highway 52, south of Berthoud and north of the Denver metro communities we already serve. We deliver the simulator for the event and remove it after. Request a quote with the date, the street address, whether the setup is indoors or outside, and the guest count. We answer with travel, the space, and a price together. We do not install a simulator in a home, and we do not sell one."],
      ["Is a Frederick event different from one in Firestone or Dacono?", "The three towns share the Carbon Valley. Firestone has its own guide. We also serve nearby Dacono, which does not have a separate page. If the gathering is in Frederick, send the Frederick address. If it is in Firestone, use that page. If it is in Dacono, name Dacono and the street, because the carry-in and the drive from I-25 still follow that door. A historic downtown block and a newer subdivision will not load in the same way. Photos of the gate, the floor or the yard, and anything overhead tell us which one you have."],
      ["What should I send for a Frederick house or rented room?", "For a house, photograph the route from the street and note the ceiling or the tree cover. For a rented room, send the doorway width and the hours the room is yours, including setup. Tell us if children will be in the line, because a family party and a company agenda do not want the same pace. An outdoor plan needs a second spot if the weather turns. Those details are what the quote is built from."],
    ],
    nearby: ["erie", "firestone", "berthoud", "longmont", "johnstown", "mead"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
  {
    slug: "firestone",
    city: "Firestone",
    region: "Northern Front Range",
    angle: "Neighborhood parties, company events, and family gatherings",
    title: "Firestone Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Firestone, Colorado for neighborhood parties, company events, and family gatherings in the Carbon Valley. Request a quote.",
    local: [
      "Firestone is a statutory town in southwestern Weld County. It sits in the Carbon Valley along I-25, on the northern edge of the Denver-Boulder metro area and just east of Longmont, between the Denver metro and Fort Collins. Frederick, Firestone, and Dacono are the Tri-Towns. Firestone is the northern town. Frederick lies in the middle, generally on the north side of Colorado Highway 52, and Dacono is the southern town, on the south side of that highway. From the Frederick line, Firestone reaches north past Firestone Boulevard toward State Highway 66. Center Cut Golf Co rents a mobile simulator for the event at your address and removes it when the rental ends. We do not install a system in a house, and we do not sell simulators.",
      "The older blocks and the newer subdivisions do not share a carry-in. One stop can be a short walk from a residential street near Firestone Boulevard. Another can be a longer driveway in a newer neighborhood closer to Highway 52 or farther north toward Highway 66. Guests often come from Frederick, Erie, Longmont, or Johnstown. We also serve nearby Dacono. Dacono does not have its own page, so a gathering there should name Dacono and the street on the quote. A Frederick party belongs on the Frederick guide. The interstate exit is not a substitute for the door.",
      "Neighborhood parties, small company events, and family gatherings are the bookings that fit this part of the I-25 corridor. An indoor room is the more predictable plan. A yard or a covered patio can be reviewed when the surface is level, power is close, and there is room for a swing plus a few people standing off to the side. Weather matters on open ground east of the foothills, so an outdoor plan needs a second spot. Tell us whether children will be in the line. A family party and a company agenda do not want the same pace.",
      "Highway frontage along I-25, a retail lot, and town open space are not setup sites. Permission from that property owner is separate from a picnic reservation, and we do not treat a public visit as approval. Send a house, a rented room, or another private address. Include photos of the path from the curb, the surface, and anything overhead, and say whether the station would be indoors or outside. The form does not hold the date. Travel, the space, and the price are confirmed together for that Firestone or Dacono stop.",
    ],
    venue: "Firestone gatherings are usually a house or a rented room in the Carbon Valley, between Frederick to the south and the Highway 66 side of town to the north. The golf stays at that party instead of becoming a separate stop on I-25.",
    planning: "I-25 frontage, a retail lot on Firestone Boulevard, and town open space need that owner's own approval, which a store visit or a park hold does not provide. A home or a private room is what we can review from the quote form. Include power, photos of the carry-in, and whether you want the station indoors or in the yard.",
    format: "A family party can keep casual turns so children and adults share a short station. A company event can use a brief target game and then give the room back to the rest of the agenda.",
    faqs: [
      ["Do you travel to Firestone for neighborhood parties and company events?", "Yes. Firestone is a Weld County town in the Carbon Valley, east of Longmont and north of Frederick along I-25. We bring the simulator to the address and remove it after the rental. Request a quote with the date, the street, indoor or outdoor plans, and the guest count. We answer with travel, the space, and a price together. Sending the form does not hold the date. We do not install a simulator in a home, and we do not sell one."],
      ["Is a Firestone event different from one in Frederick or Dacono?", "The three towns share the Carbon Valley, and the drive still follows the street. Frederick has its own guide. We also serve nearby Dacono, which does not have a separate page, so a Dacono address can be quoted from this request if you name the town. A block near Firestone Boulevard and a newer yard toward Highway 52 or Highway 66 will not load in the same way. Photos of the gate, the floor or the yard, and anything overhead tell us which one you have."],
      ["What should I send for a Firestone house or rented room?", "For a house, send the street, a photo from the curb to the spot you have in mind, and a note on gates, stairs, or a narrow side yard. For a rented room, include the door you want us to use and the hours that room is actually yours. Say how many people will hit and how many will only watch. A loose rotation fits a birthday. A short target game fits a company hour with a clear start and stop. If the plan is outside, name the indoor backup. Clubs and whether someone is there to run the station are set in the quote after we see the space."],
    ],
    nearby: ["frederick", "longmont", "erie", "johnstown", "berthoud", "mead"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "weddings",
  },
  {
    slug: "englewood",
    city: "Englewood",
    region: "Denver Metro",
    angle: "Broadway gatherings, CityCenter events, and neighborhood parties",
    title: "Englewood Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Englewood, Colorado for Broadway gatherings, CityCenter events, and neighborhood parties south of Denver. Request a quote.",
    local: [
      "Englewood is a home-rule city in western Arapahoe County, immediately south of Denver in the South Platte River Valley. The 2020 census counted 33,659 residents. Recorded history here starts in 1858, when gold was found near the mouth of Little Dry Creek where it meets the South Platte. Thomas Skerritt, treated as the city's founder, settled in 1860 at a place called Orchard Place. The town incorporated on May 9, 1903. Broadway became the commercial street, and it is still the historic downtown. U.S. 285, called Hampden Avenue through the city, runs east-west across the northern part of town. U.S. 85, Santa Fe Drive, runs north-south on the west side, with the South Platte River and the South Platte Regional Trail just beyond it.",
      "Denver is the city to the north. Sheridan and Bow Mar sit to the west, Littleton to the south, and Cherry Hills Village and Greenwood Village to the east and southeast. We also serve nearby Sheridan. If the gathering is on the Sheridan side of that line, send the Sheridan street instead of treating a shared ZIP code as Englewood. That tight ring is why a quote needs the street, not the ZIP label. The name Englewood is used on four ZIP codes, 80110 through 80113, and those codes also cover addresses in Sheridan, Cherry Hills Village, Greenwood Village, Centennial, and Meridian in unincorporated Douglas County. Part of the Denver Tech Center is often described as Englewood even though the city limits sit several miles west of I-25. If the invitation says Englewood and the building is actually on the interstate, say so. The drive, the door, and the rules follow the real address.",
      "The civic campus people mean by CityCenter Englewood stands on the site of Cinderella City. That mall opened on March 7, 1968, and was described at the time as the largest west of the Mississippi. It closed in 1997 and was demolished. The Civic Center that replaced it holds the public library, the Museum of Outdoor Arts, and the city offices, and the RTD Englewood Station is part of the same block. A second Southwest light-rail stop, Oxford Station, is also inside the city. South of Hampden, Swedish Medical Center grew out of the Swedish National Sanatorium founded in 1905, and Craig Hospital shares that medical district. Those campuses are landmarks and major employers. A simulator rental is a separate question from a hospital campus or a civic lawn.",
      "What we can review is a house, a rented room near Broadway, or another private gathering that is actually inside Englewood. Older blocks northwest of Hampden and Broadway date to the early twentieth century and often mean a narrow lot, street parking, and a short path from an alley. Streets farther south can have a wider yard and a longer carry from the driveway. Guests may come from Littleton, Denver, or Cherry Hills Village and still expect the activity to stay at the party. We bring the simulator for that event and take it down when the rental ends. Center Cut Golf Co does not install a system in a house, and we do not sell simulators.",
    ],
    venue: "An Englewood gathering is usually a room near Broadway, a house in one of the older neighborhoods, or a private event near CityCenter rather than a stop on the light-rail platform. The golf can be one station during the party the host is already running.",
    planning: "A light-rail platform, the Broadway sidewalk, the South Platte trail, and a city park are not setup sites. A park, the Civic Center grounds, or a hospital campus needs that property's written permission, and a shelter hold is not that permission. Send a private address or the approved room, with photos, power, and the path from the curb.",
    format: "A neighborhood birthday can rotate a few swings so the rest of the yard stays a party. A rented room near downtown can use a short target game and then give the floor back to dinner.",
    faqs: [
      ["Do you travel to Englewood for neighborhood parties and private events?", "Yes. Englewood is in Arapahoe County, directly south of Denver, and it is inside the metro area we cover from Castle Rock to Wellington. We come to the address for the rental and leave afterward. Put the date, the street, whether the plan is indoors or outside, and the guest count on the quote form. We look at the drive and the carry-in before we confirm. The price is for that booking. We do not install home simulators or sell them."],
      ["What if the invitation says Englewood but the building is in another city?", "Check the map, not only the ZIP. Codes 80110, 80111, 80112, and 80113 cover Englewood and also Sheridan, Cherry Hills Village, Greenwood Village, Centennial, and parts of unincorporated Douglas County near the Tech Center. The city itself sits west of I-25. Tell us the street and the city the building is actually in. A house off Broadway and an office on the interstate are different reviews, and only the real address tells us which one you have."],
      ["Will an older Englewood lot near Broadway work?", "Sometimes. Blocks northwest of Hampden and Broadway are older and tighter than many south-metro subdivisions. Photograph the gate or the alley, the surface, and anything overhead, and measure the open ground. If the yard is too small for a safe swing, a rented room is the clearer plan. A wider lot farther south is a separate review. We decide after we see the photos, not from the city name."],
    ],
    nearby: ["denver", "littleton", "cherry-hills-village", "greenwood-village", "lakewood"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
  {
    slug: "cherry-hills-village",
    city: "Cherry Hills Village",
    region: "Denver Metro",
    angle: "Home gatherings, private parties, and neighborhood celebrations",
    title: "Cherry Hills Village Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Cherry Hills Village, Colorado for home gatherings and private parties in the residential city south of Denver. Request a quote.",
    local: [
      "Cherry Hills Village is a home-rule city in Arapahoe County, just south of Denver. Residents incorporated it as a town in June 1945 so the area would not be annexed by Denver, and it became a home-rule city in 1966. The city's master plan describes a predominantly residential community of 6.5 square miles. The 2020 census counted 6,400 people. There is no office corridor and no commercial main street of the kind a hotel district would have. The blocks are houses, pastures, and open ground, which is why a booking here is almost always a private home.",
      "Denver is the city to the north and the east. Englewood is the city to the west. Greenwood Village is the city to the south. A guest list can mix those three with people who live inside Cherry Hills Village, and the party still happens on a residential lot. Large yards are common. So are mature trees, horses, and a driveway that is longer than it looks from the street. Say which property you have. Two addresses a few blocks apart can mean a flat lawn or a lot broken up by a fence, a ditch, and a line of cottonwoods.",
      "The High Line Canal crosses the city, and the city counts nearly four miles of that trail inside its limits. The canal was built as an irrigation ditch in the 1880s and is now a recreational trail about 71 miles long. Quincy Farm, 17.5 acres on both sides of the canal south of East Quincy Avenue, is listed on the National Register of Historic Places. Catherine Anderson gifted it to the city under a conservation easement so the pastures and buildings would stay an amenity. Public parks include John Meade Park, Blackmer Common, Dahlia Hollow Park, Three Pond Park, and Woodie Hollow Park. The Village Trail, about six miles, links the canal, Quincy Farm, the Village Center, and John Meade Park. Unpaved stretches are used on horseback as well as on foot. Those landscapes are part of the city's character. They are not a floor we schedule for a swing.",
      "The gatherings we can review are a birthday, a wedding party, or a small company social at a house the host controls. An indoor room, a barn, or a covered patio may be simpler than an open lawn if trees or a grade cut into the swing. Send photos from the street to the spot you have in mind, and note the ceiling or the branches. We rent the simulator for the event and pack it out the same day. We do not install a home system, and there is nothing on this page for sale.",
    ],
    venue: "Cherry Hills Village events are hosted at private homes, not in a downtown hotel district. The activity has to fit the lot the host already has, for the hours the gathering is actually using that space.",
    planning: "Quincy Farm, the High Line Canal trail, John Meade Park, and the other city parks need the city's own permission before any equipment can be considered, and we do not treat a trail visit as that permission. Send the house or another private address, plus power, photos of the carry-in, and whether the swing would be indoors or in a yard.",
    format: "A home celebration can leave the format loose so guests hit between dinner and conversation. A short accuracy game fits when the host wants everyone to take one turn and then sit down.",
    faqs: [
      ["Do you come to Cherry Hills Village for private parties?", "Yes. Cherry Hills Village is in Arapahoe County, inside our metro service area, between Denver, Englewood, and Greenwood Village. We bring the simulator to the property and remove it when the event ends. Use the quote form with the date, the street address, the guest count, and whether you are looking at a room, a patio, or a yard. We review access before we confirm. The quote includes the price for that date. We do not install home simulators, and we do not sell them."],
      ["Is a Cherry Hills Village party different from one in Greenwood Village or Englewood?", "Yes. Those cities share borders with Cherry Hills Village, but this one is houses and open ground rather than offices or a Broadway commercial street. There is rarely a loading dock. Expect a driveway, a gate, and possibly a long walk past trees or a fence. Tell us if the lot includes a ditch, a pasture, or a steep grade. If the open lawn is attractive and still too tight for a swing, describe an indoor room on the same property. We quote the spot you can actually use."],
      ["What should I send for a house party in Cherry Hills Village?", "Send the address, photos of the path from the drive, and a note on overhead trees or ceiling height. Say how many people will play and how many will only watch, because a safe swing needs room for both. A loose rotation fits a family party. A short accuracy game fits a group that wants one turn each. An outdoor plan needs a second spot if the weather turns. Those details are what the quote is built from."],
    ],
    nearby: ["denver", "englewood", "greenwood-village", "littleton"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "northglenn",
    city: "Northglenn",
    region: "Denver Metro",
    angle: "Family parties, company gatherings, and neighborhood events",
    title: "Northglenn Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Northglenn, Colorado for family parties and company gatherings between Thornton and Westminster on I-25. Request a quote.",
    local: [
      "Northglenn is a home-rule city about nine miles north of Denver. Perl-Mack laid out a planned subdivision here in 1959 on about 280 acres of unincorporated Adams County. Residents voted to incorporate on October 13, 1964. Thornton opposed that vote in court. The Colorado Supreme Court upheld it on January 31, 1969, and the city incorporated on April 19, 1969. A home-rule charter followed in 1975. The city's own profile describes the main city as about 6.5 square miles and roughly 39,000 residents. Thornton borders it on the north, the east, and the south. Westminster is the city on the west. A Northglenn street and a Thornton street can face each other, so the quote needs the city on the deed, not only the nearest highway exit.",
      "Interstate 25 runs north-south through Northglenn. The civic campus, including city hall, sits near I-25 and 120th Avenue, and 120th is the commercial edge on that north side. The Northglenn Mall, once the large indoor center here, was torn down in 1999, and the Northglenn Marketplace was built on the site as an open-air shopping center. Webster Lake Promenade, at 120th Avenue and Grant Street, is a later retail block on the same side of town. West of the interstate, residential streets run toward Westminster. East of it, York Street is the city line, and the blocks across that street are in Thornton.",
      "E.B. Rains Jr. Memorial Park is the central public park. The city renamed Webster Lake Park on May 27, 1985, for Officer E.B. Rains Jr. The city's history describes a 39-acre park around the 11-acre Webster Lake, an old irrigation pond, with a renovation unveiled on July 4, 2001. It is where Northglenn gathers outdoors. The RTD N Line's only station inside the city is Northglenn and 112th, at 11355 York Street on that eastern edge. It opened with the rest of the N Line on September 21, 2020. Trains run between Denver Union Station and the Eastlake and 124th station in Thornton. Guests can arrive that way. The platform itself is not a setup.",
      "Family parties, company gatherings, and neighborhood celebrations are the event types that fit this page. A mid-century house west of I-25 often has a backyard and a gate on a residential street. A meeting room near 120th Avenue is a different carry-in, usually a door off a parking lot rather than a freight elevator in a tower. Tell us which one you have, and whether children will be in the line. We deliver the simulator for the event on the form and take it with us. We do not install or sell home simulators.",
    ],
    venue: "Northglenn gatherings are usually a house between I-25 and Westminster or a rented room near 120th Avenue. The golf stays at that party instead of becoming a separate stop on the interstate.",
    planning: "E.B. Rains Jr. Memorial Park, the Northglenn Marketplace lot, and the N Line platform need that owner's permission, which we do not assume from a picnic reservation or a store visit. A home or a private room is what we can review from the quote form. Include power, photos of the carry-in, and whether you want the station indoors or in the yard.",
    format: "A family party can keep casual turns so children and adults share a short station. A company gathering near 120th can use a brief target game and then return the room to the rest of the agenda.",
    faqs: [
      ["Do you travel to Northglenn for family parties and company events?", "Yes. Northglenn is in Adams County, about nine miles north of Denver, and it is inside the metro area we cover. We bring the simulator to the address and remove it after the rental. Request a quote with the date, the street, indoor or outdoor plans, and the guest count. We answer with travel, the space, and a price together. Sending the form does not hold the date. We do not install a simulator in a home, and we do not sell one."],
      ["How is a Northglenn address different from Thornton or Westminster?", "Thornton wraps Northglenn on three sides, and Westminster is the west border, so the wrong city on the form sends us to the wrong door. York Street at the 112th station is Northglenn on one side and Thornton on the other. A house toward Westminster is a different driveway from a room at 120th and I-25. Put the full street address on the quote, and say whether there is a yard gate, a flight of stairs, or a single door off a lot. We review that stop before we say the date works."],
      ["Can a Northglenn backyard or meeting room use a short game?", "Yes, when there is room for a swing and a few people waiting off to the side. A backyard west of I-25 and a meeting room near the civic campus will not load in the same way. Photograph the surface and anything overhead. Tell us if children will play, because a family party and a staff agenda do not want the same pace. An outdoor plan needs a second spot if the weather turns. Clubs and whether someone is there to run the station are set in the quote."],
    ],
    nearby: ["thornton", "westminster", "denver", "brighton", "commerce-city"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "superior",
    city: "Superior",
    region: "Boulder County",
    angle: "Neighborhood parties, weddings, and company gatherings",
    title: "Superior Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Superior, Colorado for weddings, neighborhood parties, and company events between Louisville and Broomfield. Request a quote.",
    local: [
      "Superior is a home-rule town in Boulder County, between Boulder and Denver on U.S. 36. The town says it was founded in 1896 and incorporated on June 4, 1904, and that the name reportedly refers to the quality of the coal mined here. The Industrial Mine closed in 1945. For a long time afterward the population stayed near 250, and Superior was a quiet ranching and farming community. The town now reports 13,087 residents. Rock Creek Ranch is the largest residential development. Original Town, the older blocks tied to the mine, is a much smaller piece of the same municipality, west of McCaslin Boulevard.",
      "U.S. 36, the Denver-Boulder Turnpike, forms the town's north edge and separates Superior from Louisville, aside from a small piece of Louisville that remains south of the highway on the west, where Louisville's water treatment plant sits. Broomfield, its own city and county, lies to the east and the south. Boulder County open space lies to the west. McCaslin Boulevard is the main north-south road. Its interchange with U.S. 36 was rebuilt as a diverging diamond, finished in 2016, and an RTD park-n-ride is part of that interchange. Coal Creek Drive is the way into Original Town, south of Marshall Road. Rock Creek Parkway runs east-west from McCaslin toward Coalton Road through the newer neighborhoods.",
      "The Marshall Fire on December 30, 2021 burned through Superior, Louisville, and unincorporated Boulder County. It is recorded as the most destructive wildfire in Colorado history. Superior lost 398 structures, and in Original Town only seven of the historic houses survived. Rebuilding has changed those blocks. A party in Original Town and a party in Rock Creek are not the same site, and a house that looks new may sit beside a lot that is still under construction or behind a fence line that was replaced after the fire. Say which part of town you are in, and send a current photo rather than one from an older listing.",
      "Weddings, neighborhood parties, and smaller company gatherings can use a mobile rental, often with guests driving from Louisville, Broomfield, and Boulder. The activity stays at the Superior address. We do not send the group to a simulator shop in another town. An Original Town lot can be a short walk from Coal Creek Drive, with a new house close to the property line. A Rock Creek yard is often wider and still needs a note on the surface and anything overhead. The rental comes for the event and leaves with us. We do not install or sell home simulators.",
    ],
    venue: "Superior events are usually a house in Rock Creek or Original Town, or a rented room the host has already reserved. The golf can be one station during the gathering rather than a drive over U.S. 36 into Louisville.",
    planning: "The U.S. 36 park-n-ride, Marshall Road, and town open space are not setup sites. A trail or a park needs the town's permission, and we do not treat a shelter reservation as that permission. Send a private address or the approved room, plus photos, power, and a weather backup if the plan is outside.",
    format: "A wedding can open a short target station during the hour before dinner. A neighborhood party can skip the scoreboard and let people hit when they walk past.",
    faqs: [
      ["Do you travel to Superior for weddings and neighborhood parties?", "Yes. Superior is in Boulder County, inside our service area, between Louisville and Broomfield on U.S. 36. We bring the simulator to the venue and remove it when the event ends. Use the quote form with the date, the address, the guest count, and whether the plan is indoors or outside. We look at the carry-in before we confirm. The quote includes the price for that date. We do not install home simulators, and we do not sell them."],
      ["Should the quote say Superior or Louisville?", "Use the city where the event actually is. U.S. 36 is the line between them for almost the whole border. A house south of the highway in Superior is not a Louisville stop, even when some guests live on the Louisville side. Louisville has its own page for an event on that side of the turnpike. Put the Superior street on this form, and say whether you are in Original Town, near Coal Creek Drive, or in Rock Creek. The turn off McCaslin and the path from the curb follow that choice."],
      ["What should I know about a Superior yard since the Marshall Fire?", "Tell us whether the house is in Original Town or in a later area such as Rock Creek, and send photos taken recently. Original Town lost most of its historic houses on December 30, 2021, and many lots have been rebuilt, so the carry-in can include a new drive, nearby construction, or a tight side yard. A Rock Creek lot is a different review and may be more open. Note trees, roof lines, and the surface. If the gathering is outside, name an indoor backup. We quote the space in the photos."],
    ],
    nearby: ["louisville", "broomfield", "boulder", "lafayette", "erie"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "commerce-city",
    city: "Commerce City",
    region: "Denver Metro",
    angle: "Family parties, company gatherings, and neighborhood celebrations",
    title: "Commerce City Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Commerce City, Colorado for family parties, company events, and neighborhood celebrations north of Denver. Request a quote.",
    local: [
      "Commerce City is a home-rule city in Adams County, north and northeast of Denver. On July 8, 1952, residents voted 251 to 24 to incorporate Commerce Town, taking in neighborhoods such as Rose Hill and southern Adams City while Denver was considering annexation. In 1962 the town annexed Derby and took the name Commerce City. The population grew more than fourfold with that annexation. A home-rule charter was in effect by 1970, with a council-manager government, and the city then had about 16,000 residents. Derby itself was a Burlington Railroad stop laid out as a town in 1889. People still call that older commercial center old town Derby.",
      "The city spreads in a crescent because the Rocky Mountain Arsenal National Wildlife Refuge sits in the middle. The Army established the arsenal in 1942 on about 17,000 acres of farmland. The city describes today's refuge as the largest land-based urban wildlife refuge in the United States, with a visitor center and about 27 square miles of lakes, wetlands, and grassland. Denver is the city to the south. Thornton lies to the west, Brighton to the north, and Aurora and Denver International Airport to the east. Interstate 76 and Interstate 270 are the usual highway approaches. The RTD N Line stops in Commerce City at the Commerce City and 72nd station, between the Denver stops and Original Thornton and 88th.",
      "The southern part of the city includes industrial land along those highways. The places people host a party are more often a house or a local room. Reunion is the large residential area in the northern range, along East 104th Avenue between Chambers Road and Tower Road. Belle Creek is another northern neighborhood, at the northwest corner of State Highway 85 and East 104th Avenue. Derby, closer to the older core, is a tighter street than those northern blocks. Dick's Sporting Goods Park, home of the Colorado Rapids, sits on former arsenal land. The city describes it as the major-league sports stadium outside the downtown Denver core, with 24 outdoor community soccer fields beside the stadium. The refuge, the stadium, and those fields draw visitors. A family party is much more often a house in Reunion, Belle Creek, or near Derby.",
      "Company gatherings, neighborhood parties, and family celebrations are the bookings that fit a mobile rental. Send the street, not only the city, because a Derby block, a site near I-270, and a Reunion backyard do not share a carry-in. We look at a private room or a yard at the address you send. We bring the equipment for that date and take it away. Center Cut Golf Co does not install simulators in homes, and we do not sell them.",
    ],
    venue: "Commerce City events mix older Derby blocks with houses in the northern range. A simulator can be one part of a gathering that is already on the calendar, instead of a separate trip south into Denver.",
    planning: "The Rocky Mountain Arsenal National Wildlife Refuge and Dick's Sporting Goods Park need that site's own permission, which a trail visit or a match ticket does not provide. Send the house, the neighborhood room, or another private address, and say whether the plan is indoors or outside. Add power, the path from the street, and a backup if the sky is part of the plan.",
    format: "A family party in the northern range can keep casual turns so people move between the yard and the table. A company gathering can use short target turns so late arrivals still get a chance to play.",
    faqs: [
      ["Do you come to Commerce City for family parties and company events?", "Yes. Commerce City is in Adams County, north of Denver, and it is inside the metro area we travel. The simulator comes to that address for the rental and goes home with us. On the quote form, include the date, how many guests, and whether you are looking at a house, a meeting room, or an outdoor yard. The form itself does not reserve the calendar. We price that stop on its own. Home installation and simulator sales are not services we offer."],
      ["Which Commerce City address should I put on the quote?", "The full street. Derby, the older center, is not the same stop as Reunion or Belle Creek along East 104th Avenue, and a site near I-270 is different again. Thornton, Brighton, Denver, and Aurora all meet this city, so a nearby town name is not a substitute for the door we should use. Tell us about stairs, a yard gate, or a single entrance. The N Line station at 72nd is a way some guests arrive. It is not the setup. We review the address on the form before we say the date works."],
      ["Can a Commerce City neighborhood party stay casual?", "Yes. A house in Reunion or Belle Creek can use open turns so guests play between the rest of the party. A shorter target game fits a company agenda with a clear start and stop. Say how many people will hit and how many will watch, and send photos if the plan is a yard. Note the surface and anything overhead. An outdoor plan should name a second spot. Clubs and whether an attendant is included are spelled out in the quote after we see the space."],
    ],
    nearby: ["denver", "thornton", "brighton", "aurora", "northglenn"],
    events: ["corporate-events", "private-parties", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "morrison",
    city: "Morrison",
    region: "West Metro",
    angle: "Foothills weddings, private gatherings, and small celebrations",
    title: "Morrison Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Morrison, Colorado for foothills weddings and private gatherings where Bear Creek meets the Dakota hogback. Request a quote.",
    local: [
      "Morrison is a home-rule town in Jefferson County, about 20 miles southwest of downtown Denver, where Bear Creek leaves the foothills. George Morrison, a stonemason who had settled at Mount Vernon, platted the town in 1874 beside the creek. The Denver, South Park and Pacific Railroad reached it the same year, on a spur that hauled quarry stone and weekend visitors. The town incorporated on January 29, 1906, after a unanimous election on January 9. The 2020 census counted 396 residents. The current town limits cover about 1.6 square miles, and the elevation in the center of town is 6,368 feet. Bear Creek Avenue is the main street. The Morrison Historic District, the older commercial blocks and houses along that street, was listed on the National Register of Historic Places in 1976. State Highway 8, Morrison Road, meets State Highway 74, the road up Bear Creek Canyon, in the middle of town. Golden, the Jefferson County seat, is to the north. Lakewood is the larger city to the east. Littleton is to the southeast, and Denver is the city most guests are driving from. Center Cut Golf Co brings the simulator to the address for the event and packs it out the same day. We do not install a system in a house, and we do not sell simulators.",
      "The town limits and a Morrison mailing address are not the same map, and that is the first thing a quote has to get right. ZIP code 80465 belongs to the town and also covers a wide stretch of unincorporated Jefferson County, west up Turkey Creek and south of the incorporated blocks. Thousands of addresses that print as Morrison sit outside the town. Red Rocks Park and Amphitheatre is the landmark everyone uses for directions, and it sits beside the town as part of the Denver Mountain Parks system. A concert calendar is not a floor plan, and the amphitheatre grounds are not a town park we can book from this page. East of the historic street, the Dakota Hogback stands between Bear Creek and C-470. Dinosaur Ridge runs along that ridge. The rock layer called the Morrison Formation was named for the outcrops near this town, and the type section is the roadcut on the north side of West Alameda Parkway about two miles north of the downtown blocks. West of those blocks, Highway 74 follows the creek into the canyon. An address toward Idledale or farther up the canyon can share the Morrison post office and still be a narrower road, a different gate, and a different question about whether the drive is one we can make. Write the street, and say which of those three places you actually have.",
      "A party on Bear Creek Avenue and a party east of the hogback do not load in the same way. The older blocks are small. Houses from the quarry years sit close to the curb, parking is along the street, and the walk from the car to a yard may be a gate, a short stair, or a side yard pinched by the creek and the slope. Cottonwoods and roof lines sit low over those lots. East of the hogback, toward C-470 and Rooney Valley, the ground opens. A house on that side can have a longer driveway and more open sky, and it still needs a photo of the surface and of anything overhead. Some of that valley is inside Morrison, some of it is Lakewood, and some of it is unincorporated Jefferson County. Lakewood has its own guide. If the deed says Lakewood, use that page. Guests often come from Lakewood, Golden, Littleton, or Denver and expect the activity to stay at the gathering. Tell us which road we should use. Morrison Road from the east, the hogback roads from Golden to the north, and Highway 74 from the canyon are three different arrivals, and the exit is not a substitute for the door.",
      "Weddings, private celebrations, and smaller company gatherings are the event types that fit this part of the foothills. An indoor room is the more predictable plan when a roof, a tree, or the canyon wall cuts into the swing. A yard or a patio can be reviewed when the ground is level, power is close, and people who are waiting have a place that is not in the swing. Weather changes quickly against the foothills, so an outdoor plan needs a second spot. Red Rocks, Dinosaur Ridge, the Bear Creek Trail, Mount Falcon Park, and the shoulder of C-470 are public land. A trail walk, a park pass, or a concert ticket is not approval to place equipment. Send a house, a rented room, or another private address, with photos of the path from the curb, the surface, and the ceiling or the branches. Say how many people will hit and how many will only watch. The form does not hold the date. Travel from the Castle Rock to Wellington service area, the space, and the price are confirmed together for that Morrison stop. The rental leaves when the event ends.",
    ],
    venue: "Morrison gatherings are usually a house or a small rented room, either on the Bear Creek blocks or east of the hogback toward C-470. The golf stays at that party instead of a drive back into Lakewood or north to Golden.",
    planning: "Red Rocks, the Bear Creek Trail, Dinosaur Ridge, Mount Falcon Park, and the highway shoulder need that owner's own permission, which a concert ticket or a trail walk does not provide. A home or a private room is what we can review from the quote form. Include power, photos of the carry-in, and a weather backup if the plan is outside.",
    format: "A wedding can open a short target station during the hour before dinner. A house party on Bear Creek can skip the scoreboard and let people hit when they walk past. A small company gathering can keep each turn brief so the rest of the visit still fits.",
    faqs: [
      ["Do you travel to Morrison for weddings and private gatherings?", "Yes. Morrison is in Jefferson County, inside the west-metro portion of the area we cover from Castle Rock to Wellington. We come to the address for the rental and leave afterward. Put the date, the street, whether the plan is indoors or outside, and the guest count on the quote form. We look at the drive and the carry-in before we confirm. A canyon road and a house east of the hogback are different reviews. The price is for that booking. Sending the form does not hold the date. We do not install home simulators, and we do not sell them."],
      ["What if the invitation says Morrison but the house is outside the town?", "Check the map, not only the ZIP. Code 80465 covers the town and a much larger area of unincorporated Jefferson County, including ground west up Turkey Creek and south of the incorporated blocks. Red Rocks is beside the town and is a Denver Mountain Parks property, so a landmark in the invitation is not the same thing as a Morrison street. Lakewood, to the east, has its own page. Tell us whether you are on Bear Creek Avenue, east of the Dakota Hogback toward C-470, or up Highway 74. The road, the gate, and the question of whether we can travel there all follow that answer."],
      ["What should I send for a Morrison house or small celebration?", "Send the street, photos from the curb to the spot you have in mind, and a note on stairs, a narrow side yard, overhead branches, or a low roof. Older lots along the creek are tight. A place east of the hogback may be more open and still needs the surface and the power source in the photos. Say how many guests will play and how many will watch. A short target game fits the hour before a wedding dinner. A loose rotation fits a house party. If the plan is outside, name the indoor backup, because foothills weather is part of the review. Clubs and whether someone is there to run the station are set in the quote after we see the space."],
    ],
    nearby: ["golden", "lakewood", "littleton", "denver", "arvada"],
    events: ["weddings", "private-parties", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "wheat-ridge",
    city: "Wheat Ridge",
    region: "West Metro",
    angle: "Neighborhood parties, family gatherings, and company events",
    title: "Wheat Ridge Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Wheat Ridge and Edgewater, Colorado for neighborhood parties, family gatherings, and small company events. Request a quote.",
    local: [
      "Wheat Ridge is a home-rule city in Jefferson County, immediately west of Denver. It grew from a gold-rush rest stop into a farming community that was known as the Carnation City, and it incorporated on June 17, 1969, when annexation pressure from neighboring cities made a separate city the practical choice. The 2020 census counted 32,398 residents. West 38th Avenue is the city's main street. The blocks between Sheridan Boulevard and Wadsworth Boulevard are the downtown stretch, and the avenue continues west past Kipling Street. Interstate 70 runs along the north side of the city. Wadsworth Boulevard is the north-south road through the middle, and Kipling Street is the north-south road on the west side. Clear Creek flows through the north and central part of the city, with a trail and a string of small lakes along it. Arvada is the city to the north. Lakewood is the city to the south. Denver is to the east, and Golden is the county seat farther west. Center Cut Golf Co rents a mobile simulator for the gathering at the address you send. We bring it for the event and take it with us. We do not install a home system, and we do not sell simulators.",
      "Edgewater is a separate city, and this is the page that covers it. Edgewater does not have its own page. The city's history describes a narrow vote to incorporate in 1901 and state recognition on November 5, 1904. The name comes from the shore of Sloans Lake. The lake that once reached into Edgewater now sits entirely inside Denver, just east of the city line. The 2020 census counted 5,005 residents on less than one square mile. Denver is to the east, Lakewood is to the south and the west, and Wheat Ridge is to the north, which is why Edgewater has been landlocked since those neighbors incorporated in the 1960s. Twenty-fifth Avenue was the early commercial street. Sheridan Boulevard is the east edge, and Harlan Street runs through the small grid. Lots are shorter than many Wheat Ridge blocks, alleys are common, and a safe swing may fit a rented room more easily than a backyard. ZIP code 80214 is used in both Wheat Ridge and Edgewater. If the gathering is in Edgewater, write Edgewater and the street on this quote. If it is in Wheat Ridge, write Wheat Ridge. The shared ZIP is not the door.",
      "Inside Wheat Ridge, the carry-in changes with the side of town. Blocks off 38th Avenue between Sheridan and Wadsworth are an older grid, with mature trees, detached garages, and sometimes an alley. The city's own neighborhood work treats the area between 32nd Avenue and 38th Avenue, from Kipling Street to Wadsworth, as the Lutheran and Crown Hill district. A house there is a different stop from a room near the I-70 and Wadsworth crossing, where the arrival is more often a parking lot than a backyard gate. Farther west, Applewood takes its name from the Bunger apple orchard and was named in 1954. That district runs from 38th Avenue south toward Colfax, from near Kipling west up the slopes of South Table Mountain. Mailing addresses in Applewood can read Wheat Ridge, Lakewood, or unincorporated Jefferson County. Lakewood has its own page. Use the city the county uses, not the neighborhood nickname. The city's comprehensive plan also names established neighborhoods such as Paramont Heights, Applewood Hills, and Bel-Aire. Two of those can sit a short drive apart and still mean a different gate, a different tree cover, and a different walk from the curb.",
      "Lakeside and Mountain View are separate towns on the east edge, between Wheat Ridge and Denver. If the address is in one of those towns, name that town on the quote so we do not plan a Wheat Ridge driveway for a different city. Family parties, neighborhood celebrations, and smaller company gatherings are the bookings that fit Wheat Ridge and Edgewater. Guests may come from Arvada, Lakewood, Denver, or Golden and still expect the activity to stay at the party. An indoor room is the simpler plan on a tight Edgewater lot or under the trees of an older Wheat Ridge block. A yard can be reviewed when it is level, power is close, and people waiting can stand out of the swing. Clear Creek Trail, Crown Hill Park, Anderson Park, and the shore of Sloans Lake are public places. A park reservation is not approval for equipment. Send a house or a rented room, with photos of the path, the surface, and anything overhead. Say whether children will be in the line, because a birthday and a company hour do not want the same pace. The form does not hold the date. Travel, the space, and the price are confirmed together, and the rental leaves when the event ends.",
    ],
    venue: "Wheat Ridge and Edgewater gatherings are usually a house or a rented room between Denver and the foothills. A block off 38th Avenue, an Edgewater lot near Sheridan, and a west-side yard toward Kipling are three different carry-ins, and the golf stays at the one you actually have.",
    planning: "Clear Creek Trail, Crown Hill Park, Anderson Park, Sloans Lake, and a highway shoulder need that owner's permission, which a picnic hold or a walk on the trail does not provide. A home or a private room is what we can review from the quote form. Name Wheat Ridge or Edgewater, and include power, photos of the carry-in, and whether the station would be indoors or in a yard.",
    format: "A family party can rotate a few swings so the rest of the yard stays a party. An Edgewater gathering on a small lot can use one short target game and then give the room back. A company hour near 38th Avenue can keep the turns brief so late arrivals still get a chance.",
    faqs: [
      ["Do you travel to Wheat Ridge and Edgewater for neighborhood parties?", "Yes. Both are in Jefferson County, inside the west-metro area we cover from Castle Rock to Wellington. Edgewater does not have a separate page, so an Edgewater address is quoted here. We bring the simulator to the street on the form and remove it after the rental. Request a quote with the date, the city, whether the setup is indoors or outside, and the guest count. We answer with travel, the space, and a price together. Sending the form does not hold the date. We do not install a simulator in a home, and we do not sell one."],
      ["How is a Wheat Ridge address different from Edgewater, Lakewood, or Arvada?", "Those cities share borders, and a ZIP code will not sort them out. Code 80214 is used in both Wheat Ridge and Edgewater. Lakewood is the city to the south and has its own guide, including many Applewood mailing addresses. Arvada is the city to the north and has its own guide too. Lakeside and Mountain View are separate towns on the east edge. Put the city that is actually on the address, then say whether you are near 38th Avenue, on an Edgewater block off Sheridan or 25th Avenue, or on the west side toward Kipling. A yard gate, an alley, and a door off a parking lot are different carry-ins. We review that stop before we say the date works."],
      ["What should I send for a Wheat Ridge or Edgewater house party?", "Send the street, photos from the sidewalk or the driveway to the spot you have in mind, and a note on tree cover, a low roof, or a narrow side yard. Edgewater lots are small, so measure the open ground before you assume a swing fits. A Wheat Ridge house west of Wadsworth may have more yard and still needs the surface in the photo. Say how many people will hit and how many will only watch. A loose rotation fits a birthday. A short target game fits a company gathering with a clear start and stop. If the plan is outside, name an indoor backup. Clubs and whether someone is there to run the station are set in the quote after we see the space."],
    ],
    nearby: ["lakewood", "arvada", "denver", "golden", "westminster"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
  {
    slug: "mead",
    city: "Mead",
    region: "Northern Front Range",
    angle: "Backyard parties, weddings, and small company gatherings",
    title: "Mead, CO Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Mead, Colorado for backyard parties, weddings, and small company gatherings along Highway 66 in Weld County. Request a quote.",
    local: [
      "Mead is a statutory town in Weld County, on the plains north of Longmont. Paul Mead platted it in 1906 beside the Great Western Railway, on the line that ran between Johnstown and Longmont to carry sugar beets. He named the town for his father, Dr. Martin Mead. His uncle, L. C. Mead, had already founded the nearby community of Highlandlake, and the railroad is what put the new plat on the map instead of the older settlement. Mead incorporated on March 17, 1908. The 2020 census counted 4,781 residents. The town's own profile has since listed 6,622 residents and about 15 square miles of incorporated land, which is a useful warning that the original Main Street plat and the town limits are no longer the same size. Colorado Highway 66 is the east-west road, and Interstate 25 crosses it on the east side of town. Denver's capitol is about 35 miles south. Longmont is the city to the southwest. Berthoud is the town to the north. Firestone and Frederick are to the south, along the interstate. Johnstown is to the northeast. Center Cut Golf Co brings the simulator to the Mead address for the event and takes it away the same day. We do not install a home system, and we do not sell simulators.",
      "Old Town and the newer streets do not share a carry-in. The historic core is Main Street, a short commercial block and the houses around the original plat. A stop there can mean street parking, a gate, and a lot that was laid out for a railroad town. Growth since the 1990s has added subdivisions around that center, with longer driveways and more open sky, and houses on county roads still use Mead as a mailing town while sitting outside the incorporated limits. ZIP code 80542 is the town's code. Send the street either way. Highway 66 will get us to the area, and it will not get us to the door. West of town the highway runs toward Longmont. East of town it runs toward Platteville. If the gathering is in Platteville, write Platteville on the quote so we review that street rather than a Mead subdivision. Firestone, Frederick, Berthoud, Longmont, and Johnstown already have their own guides. A guest who lives in one of those towns is still booked at the Mead address when the event is here.",
      "Backyard parties, weddings, and smaller company gatherings can use a mobile rental on this stretch of Highway 66. This is not a downtown hotel district. The site is often a house, a garage, or a local room the host already has. An indoor spot is easier to confirm when the wind is up, which it often is on the open ground east of the foothills. A yard can be reviewed when the surface is level, power is close, and there is room for a swing plus a few people waiting off to the side. Guests commonly drive from Longmont, Berthoud, Firestone, or the north side of the Denver metro and expect the activity to stay at the party. Tell us whether children will play. A birthday and a short company hour do not want the same pace, and a wedding cocktail hour is a third schedule. Say how long the station should stay open, including the time we need to set up and take down inside the hours you actually have the space.",
      "Highland Lake, on the northwest side of the original town, belongs to the older Highlandlake story and is not a setup site. A walk around the lake is not approval to place equipment. Interstate 25 frontage, the Highway 66 shoulder, and town open space are public right-of-way or land that needs that owner's own permission. A picnic reservation does not provide it. Send a house, a rented room, or another private address. Include photos of the path from the road, the surface, and anything overhead, and say whether the station would be indoors or outside. If the plan is a yard, name a second spot for weather. The form does not hold the date. Travel inside the area we cover from Castle Rock to Wellington, the space, and the price are confirmed together for that Mead stop. Nothing stays on site after the rental, and there is nothing on this page for sale.",
    ],
    venue: "Mead gatherings are usually a house or a small rented room, either on the original Main Street blocks or in a newer neighborhood toward Highway 66. The golf stays at that party instead of a drive southwest into Longmont or south to Firestone.",
    planning: "Highland Lake, I-25 frontage, and the Highway 66 shoulder are not setup sites. A shelter hold is not approval for equipment. Send a private address or the approved room, with photos, power, and a weather backup if the plan is outside. If the street is in Platteville, name Platteville rather than Mead.",
    format: "A wedding can open a short target station during the hour before dinner. A backyard party can skip the scoreboard and let people hit when they walk past. A small company gathering can keep one target game and then give the room back to the rest of the agenda.",
    notes: [
      {
        heading: "Mead addresses and nearby Windsor",
        paragraphs: [
          [
            "Mead is on Highway 66, west of the towns closer to Greeley. Windsor is a separate Weld County town with its own streets, lake, and downtown. If the event is in Mead, keep the Mead address on this form. If the gathering is in Windsor, use the ",
            { href: "/locations/windsor", label: "golf simulator rentals in Windsor, CO" },
            " guide. Search results sometimes mix nearby Northern Colorado towns. The quote follows the street where guests will actually be.",
          ],
        ],
      },
    ],
    faqs: [
      ["Do you travel to Mead for backyard parties and weddings?", "Yes. Mead is in Weld County, north of Longmont along Highway 66, and it is inside the northern Front Range area we cover from Castle Rock to Wellington. We come to the address for the rental and leave afterward. Put the date, indoor or outdoor plan, guest count, and the street on the quote form. We look at the drive and the carry-in before confirming. The price is for that booking. Sending the form does not hold the date. We do not install home simulators, and we do not sell them."],
      ["Should the quote say Mead, Firestone, Berthoud, or Longmont?", "Use the town where the event actually is. Firestone and Frederick are south of here and have their own pages. Berthoud is to the north, Longmont is to the southwest, and Johnstown is to the northeast. Each of those has a guide. Highway 66 and I-25 explain the region, and they do not replace the street. A Main Street lot and a newer driveway toward the interstate will not load in the same way. If the gathering is in Platteville, east on Highway 66, write Platteville so we do not plan a Mead stop for a different town. Photos of the gate, the surface, and anything overhead tell us which Mead address you have."],
      ["What should I send for a Mead house or company gathering?", "Send the address, photos from the road to the spot you have in mind, and a note on overhead trees, a roof line, or ceiling height. Say whether you are in the original town or in a newer subdivision, and whether the path is a short walk from Main Street, a subdivision driveway, or a county-road lane. A loose rotation fits a family party. A short accuracy game fits a group that wants one turn each. An outdoor plan needs a second spot if the weather turns, because wind on the plains is part of the review. If coworkers are coming from Longmont or Berthoud, the setup is still the Mead address. Those details are what the quote is built from."],
    ],
    nearby: ["longmont", "berthoud", "firestone", "frederick", "johnstown"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "weddings",
  },
  {
    slug: "milliken",
    city: "Milliken",
    region: "Northern Front Range",
    angle: "Family parties, neighborhood gatherings, and company events",
    title: "Milliken Mobile Golf Simulator Rental | Center Cut",
    description: "Mobile golf simulator rental in Milliken, Colorado for family parties, neighborhood gatherings, and company events east of Johnstown. Request a quote.",
    local: [
      "Milliken is a statutory town in Weld County, east of Johnstown and west of Greeley. It was named for Judge John D. Milliken and incorporated on October 1, 1910. The same year, the town annexed Hillsboro, the older settlement on what is now the southwestern corner. Hillsboro had grown up as a trading post on the Denver, Laramie and Northwestern Railroad. That railroad was abandoned in 1917, and the town that remained was a farming community, known for sugar beets and, later, potatoes. The 2020 census counted 8,386 residents, which is a different town from the few hundred people who lived here through the middle of the last century. ZIP code 80543 is the town's code. Colorado Highway 60 enters from Johnstown, where the same highway is First Street, and becomes Broad Street in Milliken. Colorado Highway 257, Quentine Avenue, meets Broad Street in town and runs north toward Windsor. About two miles east of town, Highway 60 turns south, crosses the South Platte River, and ends at U.S. 85 in the unincorporated community of Houston. Center Cut Golf Co rents a mobile simulator for the gathering at your address. We bring it for the event and take it with us. We do not install a home system, and we do not sell simulators.",
      "Johnstown and Milliken share a highway and a school district, and the quote still has to name the right town. Weld RE-5J serves Milliken, and the high school is in Johnstown, so a guest list often mixes the two. Johnstown has its own guide. If the event is on the Johnstown side of that line, use the Johnstown page. If it is in Milliken, put the Milliken street on this form. Windsor is the town to the north, up Quentine Avenue, and Windsor has its own page too. Greeley is the Weld County seat to the east. Evans, directly south of Greeley, is covered on the Greeley page rather than here. A party in the older blocks along Broad Street and a party in a newer neighborhood are different carry-ins. One may be a short walk from the original grid, with a gate and a lot laid out when the town was still a farm stop. The other may be a subdivision street with a longer driveway. The Hillsboro corner, on the southwest side near Quentine and Broad, is yet another path. Send the street. The nearest city name is not the door.",
      "Family parties, neighborhood gatherings, and small company events are the event types that fit. This is not a convention district, and it is not a second copy of a Greeley exhibition hall. The site is often a house, a garage, or a local room. An indoor spot is easier to confirm. A yard can be reviewed when the ground is level, power is close, and there is room for a swing and a few people waiting off to the side. Wind on the plains is part of an outdoor plan, so name a backup room if the sky is part of the idea. Tell us whether children will play, because a birthday and a short company hour do not want the same pace. Guests may drive from Johnstown, Windsor, Greeley, or Loveland and expect the activity to stay at the Milliken address. We do not send the group to a simulator business in another city. Say how long you want the station open, and include setup and teardown inside the hours the space is actually yours.",
      "The Daniels School is the landmark people use when they talk about the older town. The brick two-room school was built in 1911 on land James Daniels had given the district in 1879, and it was listed on the National Register of Historic Places in 2005. It is a piece of town history, not a floor we schedule. Broad Street, the Highway 60 shoulder, Quentine Avenue, and town parks are public corridors. A walk downtown or a shelter reservation is not approval to place equipment. We review a private address, or a room where the host already has permission for a vendor. Include photos, power, and whether the station would be indoors or outside. If the address is in Houston, at the U.S. 85 end of Highway 60, write Houston rather than Milliken. Travel inside the Castle Rock to Wellington service area is confirmed for the specific stop, along with the price. Sending the quote form does not reserve the date, and the rental leaves when the event ends.",
    ],
    venue: "Milliken gatherings are usually a house or a small rented room east of Johnstown, on the older Broad Street blocks, in the Hillsboro corner, or in a newer neighborhood. The golf stays at that party instead of a drive west into Johnstown or east to Greeley.",
    planning: "Broad Street, Highway 60, Quentine Avenue, and town parks need that owner's permission, which we do not assume from a downtown visit or a shelter hold. A home or a private room is what we can review from the quote form. Include power, photos of the carry-in, and a weather backup if you want the station outside.",
    format: "A family party can rotate a few swings so the rest of the yard stays a party. A neighborhood celebration can stay casual so people join when they are ready. A small company gathering can use one target game and then give the space back.",
    faqs: [
      ["Do you travel to Milliken for family parties and neighborhood gatherings?", "Yes. Milliken is in Weld County, east of Johnstown on Highway 60, inside the Northern Colorado area we cover from Castle Rock to Wellington. We bring the simulator to the address and remove it after the rental. Request a quote with the date, the street, indoor or outdoor plans, and the guest count. We answer with travel, the space, and a price together. Sending the form does not hold the date. We do not install a simulator in a home, and we do not sell one."],
      ["Is a Milliken address different from Johnstown, Windsor, or Greeley?", "Yes. Johnstown is the town to the west, and Highway 60 is First Street there before it becomes Broad Street here. Johnstown has its own page. Windsor is north on Quentine Avenue, which is Highway 257, and Windsor has its own page too. Greeley is east, and Evans is covered on the Greeley page, so an Evans street should be named Evans on that form. The two towns share a school district, which is why guest lists mix, and the carry-in still follows the city on the deed. Tell us if you are on the older Broad Street grid, in the Hillsboro corner, or on a newer subdivision street. We review that stop before we say the date works."],
      ["What should I send for a Milliken house party?", "Send the address, photos from the road to the spot you have in mind, and a note on overhead trees or a ceiling. Say how many guests will play and how many will watch. A birthday can use casual turns. A company gathering can use a short target game with a clear start and stop. If the plan is a yard, name an indoor backup, because wind on the plains is part of the review. A room needs the door you want us to use and the hours that room is actually yours, including setup. Clubs and whether an attendant is included are spelled out in the quote after we see the space."],
    ],
    nearby: ["johnstown", "greeley", "windsor", "loveland", "berthoud"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
];

const liveEventSlugs = new Set(events.map(event => event.slug));

const longFormCities = new Set(["morrison", "wheat-ridge", "mead", "milliken"]);

function uniqueCopy(item: Location) {
  return [...item.local, item.venue, item.planning, item.format, ...item.faqs.flat()].join(" ");
}

function richWords(parts: RichText) {
  return parts.map(part => typeof part === "string" ? part : part.label).join("");
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function pageCopyWords(item: Location, items: readonly Location[]) {
  const nearbyNames = item.nearby.map(slug => {
    const match = items.find(entry => entry.slug === slug);
    if (!match) throw new Error(`${item.slug} nearby is missing: ${slug}`);
    return match.city;
  });
  const eventNames = item.events.map(slug => {
    const match = events.find(event => event.slug === slug);
    if (!match) throw new Error(`${item.slug} event is missing: ${slug}`);
    return match.name;
  });
  const parts = [
    `Mobile Golf Simulator Rental in ${item.city}, CO`,
    item.angle,
    "Bring an interactive golf experience to the event you're already planning.",
    ...item.local,
    item.venue,
    item.format,
    `Golf entertainment for ${item.city} events`,
    `Planning a setup in ${item.city}`,
    item.planning,
    "Space, power, access, and staffing are confirmed with your quote. The FAQ covers questions to ask your venue.",
    ...(item.notes ?? []).flatMap(note => [note.heading, ...note.paragraphs.map(richWords)]),
    `${item.city} event FAQ`,
    ...item.faqs.flat(),
    "Nearby service areas",
    "We also travel to these nearby communities. Open the matching city guide when the event is there. Center Cut Golf Co travels to the venue, and each quote confirms the trip, the space, and availability.",
    ...nearbyNames,
    "Event guides",
    ...eventNames,
    `Get a quote in ${item.city}`,
    "Share your date, venue, and guest count. We'll review availability, setup requirements, and any travel terms before confirming your event.",
  ];
  return wordCount(parts.join(" "));
}

function noteWords(note: LocationNote) {
  return wordCount(note.paragraphs.map(richWords).join(" "));
}

function noteLinks(item: Location) {
  return (item.notes ?? []).flatMap(note => note.paragraphs.flatMap(parts => parts.filter(part => typeof part !== "string")));
}

function assertLocations(items: readonly Location[]) {
  const slugs = new Set(items.map(item => item.slug));
  if (slugs.size !== items.length) throw new Error("Duplicate location slug");
  for (const item of items) {
    if (item.local.length < 2) throw new Error(`${item.slug} needs local context`);
    if (longFormCities.has(item.slug)) {
      const words = uniqueCopy(item).split(/\s+/).filter(Boolean).length;
      if (words < 1000) throw new Error(`${item.slug} unique copy is ${words} words`);
    }
    const expectedFaqs = item.slug === "denver" || item.slug === "fort-collins" ? 6 : item.slug === "highlands-ranch" || item.slug === "brighton" || item.slug === "loveland" || item.slug === "aurora" || item.slug === "parker" || item.slug === "lakewood" || item.slug === "longmont" || item.slug === "windsor" || item.slug === "castle-rock" || item.slug === "lone-tree" || item.slug === "centennial" || item.slug === "arvada" || item.slug === "golden" || item.slug === "littleton" || item.slug === "wellington" || item.slug === "broomfield" || item.slug === "westminster" ? 5 : item.slug === "boulder" ? 4 : 3;
    if (item.faqs.length !== expectedFaqs) throw new Error(`${item.slug} needs ${expectedFaqs} FAQs`);
    for (const note of item.notes ?? []) {
      for (const part of note.paragraphs.flat()) {
        if (typeof part === "string") continue;
        const city = part.href.match(/^\/locations\/([a-z0-9-]+)$/);
        const event = part.href.match(/^\/events\/([a-z0-9-]+)$/);
        if (part.href === "/book" || part.href === "/events" || part.href === "/faq" || part.href === "/") continue;
        if (city && slugs.has(city[1])) continue;
        if (event && liveEventSlugs.has(event[1])) continue;
        throw new Error(`${item.slug} note links a page that is not live: ${part.href}`);
      }
    }
    if (item.slug === "denver") {
      const words = pageCopyWords(item, items);
      if (words < 1300 || words > 1500) throw new Error(`denver page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Golf simulator rental for Denver events|Indoor or outdoor setups in Denver|How booking works") {
        throw new Error(`denver notes changed: ${headings.join("|")}`);
      }
      const copy = [uniqueCopy(item), ...(item.notes ?? []).flatMap(note => [note.heading, ...note.paragraphs.map(richWords)])].join(" ");
      for (const phrase of ["golf simulator rental in Denver", "event golf simulator rental", "indoor golf simulator rental"]) {
        if (!copy.includes(phrase)) throw new Error(`denver is missing “${phrase}”`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/", "/book", "/events", "/events/corporate-events", "/events/conferences-trade-shows", "/events/private-parties", "/events/weddings", "/events/tournaments-fundraisers", "/locations/lakewood", "/locations/aurora", "/locations/englewood", "/locations/westminster"]) {
        if (!hrefs.has(href)) throw new Error(`denver note is missing ${href}`);
      }
    }
    if (item.slug === "boulder") {
      const note = item.notes?.[0];
      if (!note || item.notes?.length !== 1 || note.heading !== "An indoor golf simulator near Boulder") {
        throw new Error("boulder note is missing");
      }
      const words = noteWords(note);
      if (words < 180 || words > 320) throw new Error(`boulder note is ${words} words`);
      const copy = [uniqueCopy(item), note.heading, ...note.paragraphs.map(richWords)].join(" ");
      if ((copy.match(/not a walk-in/g) ?? []).length !== 2) throw new Error("boulder should say not a walk-in once in the body and once in the FAQ");
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      if (!hrefs.has("/book") || !hrefs.has("/events")) throw new Error("boulder note needs /book and /events");
    }
    if (item.slug === "fort-collins") {
      const words = pageCopyWords(item, items);
      if (words < 1100 || words > 1250) throw new Error(`fort-collins page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Fort Collins golf simulator rental at the office or house|Indoor and covered outdoor setups in Fort Collins|Nearby Northern Colorado cities and event length") {
        throw new Error(`fort-collins notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/corporate-events", "/events/private-parties", "/locations/loveland", "/locations/windsor", "/locations/timnath", "/locations/wellington"]) {
        if (!hrefs.has(href)) throw new Error(`fort-collins note is missing ${href}`);
      }
    }
    if (item.slug === "highlands-ranch") {
      const note = item.notes?.[0];
      if (!note || item.notes?.length !== 1 || note.heading !== "HOA, clubhouse, and neighborhood setups in Highlands Ranch") {
        throw new Error("highlands-ranch note is missing");
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/locations/lone-tree", "/locations/littleton", "/locations/parker"]) {
        if (!hrefs.has(href)) throw new Error(`highlands-ranch note is missing ${href}`);
      }
      if (!item.description?.includes("HOA gatherings")) throw new Error("highlands-ranch description must keep HOA capitalized");
    }
    if (item.slug === "brighton") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`brighton page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Brighton golf simulator rental for family and company gatherings|Mobile event setups across Brighton") {
        throw new Error(`brighton notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/private-parties", "/events/corporate-events", "/locations/thornton", "/locations/commerce-city", "/locations/erie", "/locations/frederick"]) {
        if (!hrefs.has(href)) throw new Error(`brighton note is missing ${href}`);
      }
    }
    if (item.slug === "loveland") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`loveland page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Loveland golf simulator rental during a reception or party|Centerra, downtown, and west Loveland event setups") {
        throw new Error(`loveland notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/corporate-events", "/events/private-parties", "/locations/fort-collins", "/locations/windsor", "/locations/berthoud", "/locations/johnstown"]) {
        if (!hrefs.has(href)) throw new Error(`loveland note is missing ${href}`);
      }
    }
    if (item.slug === "aurora") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`aurora page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Golf simulator party rental for Aurora events|Corporate, backyard, and neighborhood setups across Aurora") {
        throw new Error(`aurora notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/private-parties", "/events/corporate-events", "/locations/denver", "/locations/centennial", "/locations/parker", "/locations/greenwood-village", "/locations/commerce-city"]) {
        if (!hrefs.has(href)) throw new Error(`aurora note is missing ${href}`);
      }
    }
    if (item.slug === "parker") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`parker page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Parker golf simulator rental for a reception or backyard party|Old Town, neighborhood, and backyard setups in Parker") {
        throw new Error(`parker notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/", "/book", "/events/private-parties", "/events/corporate-events", "/locations/castle-rock", "/locations/castle-pines", "/locations/lone-tree", "/locations/highlands-ranch", "/locations/centennial", "/locations/aurora"]) {
        if (!hrefs.has(href)) throw new Error(`parker note is missing ${href}`);
      }
    }
    if (item.slug === "lakewood") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`lakewood page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Lakewood golf simulator rental for receptions and fundraisers|Belmar, Green Mountain, and west metro event setups") {
        throw new Error(`lakewood notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/private-parties", "/events/corporate-events", "/locations/denver", "/locations/golden", "/locations/wheat-ridge", "/locations/morrison"]) {
        if (!hrefs.has(href)) throw new Error(`lakewood note is missing ${href}`);
      }
    }
    if (item.slug === "longmont") {
      const words = pageCopyWords(item, items);
      if (words < 1150 || words > 1250) throw new Error(`longmont page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Longmont golf simulator rental for a party already planned|Downtown, Prospect, and backyard setups in Longmont") {
        throw new Error(`longmont notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/private-parties", "/events/corporate-events", "/locations/boulder", "/locations/loveland", "/locations/berthoud", "/locations/erie"]) {
        if (!hrefs.has(href)) throw new Error(`longmont note is missing ${href}`);
      }
    }
    if (item.slug === "windsor") {
      const words = pageCopyWords(item, items);
      if (words < 1050 || words > 1250) throw new Error(`windsor page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Windsor golf simulator rental for neighborhood and golf events|Downtown, Windsor Lake, Water Valley, and nearby towns") {
        throw new Error(`windsor notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/private-parties", "/events/corporate-events", "/events/tournaments-fundraisers", "/events/weddings", "/locations/greeley", "/locations/fort-collins", "/locations/loveland", "/locations/severance", "/locations/timnath", "/locations/johnstown"]) {
        if (!hrefs.has(href)) throw new Error(`windsor note is missing ${href}`);
      }
    }
    if (item.slug === "lone-tree" || item.slug === "centennial" || item.slug === "arvada" || item.slug === "golden") {
      const words = pageCopyWords(item, items);
      if (words < 1050 || words > 1250) throw new Error(`${item.slug} page is ${words} words`);
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      if (!hrefs.has("/events/tournaments-fundraisers")) throw new Error(`${item.slug} note is missing tournaments link`);
      const copy = [uniqueCopy(item), ...(item.notes ?? []).flatMap(note => [note.heading, ...note.paragraphs.map(richWords)])].join(" ");
      if (!copy.includes(`indoor golf in ${item.city}`)) throw new Error(`${item.slug} is missing indoor golf passage`);
      if (!copy.includes("not a walk-in facility")) throw new Error(`${item.slug} is missing walk-in clarifier`);
    }
    if (item.slug === "castle-rock") {
      const words = pageCopyWords(item, items);
      if (words < 1050 || words > 1250) throw new Error(`castle-rock page is ${words} words`);
      const headings = (item.notes ?? []).map(note => note.heading);
      if (headings.join("|") !== "Castle Rock golf simulator rental at the gathering|Indoor golf searches, downtown rooms, and neighborhood setups") {
        throw new Error(`castle-rock notes changed: ${headings.join("|")}`);
      }
      const hrefs = new Set(noteLinks(item).map(part => part.href));
      for (const href of ["/book", "/events", "/events/weddings", "/events/private-parties", "/events/corporate-events", "/locations/castle-pines", "/locations/parker", "/locations/highlands-ranch", "/locations/lone-tree", "/locations/littleton"]) {
        if (!hrefs.has(href)) throw new Error(`castle-rock note is missing ${href}`);
      }
    }
    if (item.slug !== "denver" && item.slug !== "boulder" && item.slug !== "fort-collins" && item.slug !== "highlands-ranch" && item.slug !== "brighton" && item.slug !== "loveland" && item.slug !== "aurora" && item.slug !== "parker" && item.slug !== "lakewood" && item.slug !== "longmont" && item.slug !== "windsor" && item.slug !== "castle-rock" && item.slug !== "mead" && item.slug !== "severance" && item.slug !== "timnath" && item.slug !== "lone-tree" && item.slug !== "centennial" && item.slug !== "arvada" && item.slug !== "golden" && item.slug !== "littleton" && item.slug !== "wellington" && item.slug !== "broomfield" && item.slug !== "westminster" && item.notes) {
      throw new Error(`${item.slug} should keep the shared city template`);
    }
    if (item.slug === "littleton" || item.slug === "wellington" || item.slug === "broomfield" || item.slug === "westminster") {
      const words = pageCopyWords(item, items);
      if (words < 1000 || words > 1250) throw new Error(`${item.slug} page is ${words} words`);
    }
    if (item.nearby.length < 3 || item.nearby.length > 6) throw new Error(`${item.slug} needs 3 to 6 nearby cities`);
    const title = item.title ?? cityTitle(item.city);
    const description = item.description ?? cityDescription(item.city, item.angle);
    if (item.title || item.description) {
      if (title.length < 50 || title.length > 60) throw new Error(`${item.slug} title is ${title.length} characters: ${title}`);
      if (description.length < 150 || description.length > 160) throw new Error(`${item.slug} description is ${description.length} characters: ${description}`);
    }
    if (new Set(item.nearby).size !== item.nearby.length) throw new Error(`${item.slug} repeats a nearby city`);
    for (const slug of item.nearby) {
      if (slug === item.slug || !slugs.has(slug)) throw new Error(`${item.slug} nearby is not a live city page: ${slug}`);
    }
    if (item.events.length < 2) throw new Error(`${item.slug} needs relevant event pages`);
    for (const slug of item.events) {
      if (!liveEventSlugs.has(slug)) throw new Error(`${item.slug} event is not a live page: ${slug}`);
    }
  }
  for (const event of events) {
    if (event.cities.length < 4 || event.cities.length > 6) throw new Error(`${event.slug} needs 4 to 6 city links`);
    if (new Set(event.cities).size !== event.cities.length) throw new Error(`${event.slug} repeats a city link`);
    for (const slug of event.cities) {
      if (!slugs.has(slug)) throw new Error(`${event.slug} links a city page that is not live: ${slug}`);
    }
  }
}

assertLocations(locations);

export const locationBySlug = (slug: string) => locations.find(location => location.slug === slug);
