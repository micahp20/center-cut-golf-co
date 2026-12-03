import { events } from "../events/catalog";
import { cityDescription, cityTitle } from "../seo";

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
    local: [
      "Denver is the City and County of Denver and the capital of Colorado, in the middle of the metro area we cover. Events here are often in downtown hotels, office buildings, ballrooms, and private homes in the city's neighborhoods. Center Cut Golf Co brings a mobile simulator to the venue for the event and takes it down afterward. We do not install home simulators, and we do not sell them.",
      "A conference reception, a company celebration, or a private party can all use a short golf activity between the rest of the program. Guests who rarely play can take a turn without committing to a full round. Downtown plans usually depend on a loading dock or freight elevator, a vendor arrival window, and a place for people to wait that does not block a hallway. Send the address and those details with the quote form. We review the space and the date before anyone is booked, and the price is prepared for that event.",
    ],
    venue: "Denver event plans can range from office receptions and hotel ballrooms to private celebrations. A mobile simulator can give guests an activity between presentations, dining, and conversation.",
    planning: "If the event is downtown, share loading-dock access, freight elevator details, vendor arrival windows, and where guests can line up safely.",
    format: "For a networking reception, consider short closest-to-the-pin turns rather than a long round. For a private gathering, a casual driving-range challenge lets guests play at their own pace.",
    faqs: [
      ["Do you travel to Denver for events?", "Yes. Denver is inside the area we travel for events, from Castle Rock north to Wellington. The simulator goes to your venue for the date you request. It is a rental for that gathering, not a system left behind in a house. Use the quote form and include the address, whether the setup would be indoors or outside, the guest count, and the hours you want it running. We look at access, power, and space before confirming. Pricing is quoted for the event rather than published as a flat rate."],
      ["What kinds of Denver settings are worth asking about?", "Hotel ballrooms, office receptions, conference socials, and private celebrations are the settings we can review. The right format depends on the room and the schedule. A networking hour usually fits short turns. A private party can be more casual. The venue has to allow the equipment, and there has to be room for a swing plus a few people watching. Tell us which kind of space you have when you request a quote so we can say whether it looks workable."],
      ["What should I ask my Denver venue about?", "Ask about load-in, parking, power, floor protection, and the permitted activity footprint. Send these details with your inquiry so setup feasibility can be assessed."],
    ],
    nearby: ["aurora", "lakewood", "westminster", "arvada", "thornton", "brighton"],
    events: ["corporate-events", "conferences-trade-shows", "private-parties", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "castle-rock",
    city: "Castle Rock",
    region: "South Metro",
    angle: "Wedding receptions, birthdays, and private celebrations",
    local: [
      "Castle Rock is a Douglas County town along I-25 and the southern end of the area we travel, which runs from Castle Rock north to Wellington. It is a South Metro community with a walkable downtown, neighborhoods of houses, and rooms used for weddings and private celebrations. The rental comes to the event you are already hosting. It is not a simulator we install in a home, and it is not equipment for sale.",
      "Hosts here often ask about wedding receptions, birthdays, and neighborhood gatherings. A backyard, a covered patio, an HOA clubhouse, or an indoor event room can be worth a look when the ground is level, the path from the street is realistic, and there is room for a safe swing and a few spectators. Weather matters for anything outside, so an indoor backup is worth naming. Send photos and rough dimensions with the quote form. We confirm travel to Castle Rock, the site, and the price for that date before booking.",
      "The walkable downtown and the surrounding neighborhoods host different parties. Say whether you have a reception room or a private yard so the access review matches that site, including stairs, gates, and where guests would stand.",
    ],
    venue: "For a Castle Rock wedding or a hosted neighborhood celebration, golf can be part of the reception rather than a separate outing.",
    planning: "Let us know whether the proposed setup is indoors, on a covered patio, or in a backyard. Include dimensions, ground conditions, and a weather backup for outdoor plans.",
    format: "A relaxed target challenge works during a wedding cocktail hour, while a friendly scoreboard can make a birthday gathering more interactive.",
    faqs: [
      ["Is Castle Rock inside the service area?", "Yes. Castle Rock is the southern edge of the area we cover for events. We travel to the venue rather than asking guests to go to a separate simulator business. Share the address on the quote form so we can review the drive, access, and setup. A request is not a reservation until availability and the site are confirmed. We quote each event on its own. We do not install or sell home golf simulators."],
      ["Can a Castle Rock wedding or backyard party use the rental?", "That is the usual request: a reception, a birthday, or another private celebration. Indoors is often simpler. A patio or yard can work when the surface, overhead clearance, power, and a weather plan are suitable. We need those details before we can say yes. Tell us the date, about how many guests will play or watch, and whether you want a short cocktail-hour challenge or casual turns. The quote covers the rental for the event, not a permanent setup."],
      ["Can a Castle Rock backyard work?", "Possibly. Send a photo of the space and its dimensions, including overhead clearance. We will review suitability and access before confirming a booking."],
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
    local: [
      "Golden is the Jefferson County seat, west of Denver where the plains meet the foothills along Clear Creek. It is a smaller city with a compact downtown and private venues used for weddings, team gatherings, and events tied to a day of golf. We bring the simulator to the site for the event and remove it when the event is over. This is not a home installation and not a retail sale.",
      "Groups ask about a skills contest during a golf outing, a reception activity, or a post-round gathering. Indoor rooms are the more predictable plan. An outdoor hospitality area can be reviewed if it is level and has power. Foothills sites sometimes have slopes, tight access, or weather exposure, so photos help. Send the placement area with your quote request. Pricing is written for that event after we see the date, the space, and the travel.",
      "Clear Creek and the compact downtown do not make a path or a sidewalk a setup site. We need a defined indoor room or an outdoor area the property has approved, with level ground and power you can point to on a photo.",
    ],
    venue: "Golden-area golf events and private venues can be a fit for a simulator skills contest, a reception activity, or a post-round gathering.",
    planning: "If the setup is at a course or venue, share the exact placement area, power source, and load-in instructions.",
    format: "A closest-to-the-pin contest can complement tournament check-in or a fundraiser; an informal driving challenge may work better for a group celebration.",
    faqs: [
      ["Do you bring a simulator to Golden events?", "Yes. Golden is within the west-metro portion of our service area. We travel to the venue for weddings, team events, and golf-related gatherings. The equipment is rented for the event only. Include the address, indoor or outdoor placement, and the schedule on the quote form. We will say whether access and the space look workable and whether the date is open. We do not publish a rate card, and we do not sell or install home simulators."],
      ["What should I know about an outdoor Golden setup?", "Outdoor feasibility depends on a level surface, overhead clearance, power, and weather. A hillside patio or a tight downtown courtyard may not leave a safe swing. An indoor room avoids most of that. Describe both options if you have them, and send photos. A closest-to-the-pin station can fit a fundraiser or check-in period. A looser driving challenge may fit a celebration better. We confirm the format in the quote."],
      ["Can this be part of a golf fundraiser in Golden?", "Tell us your tournament schedule, expected participation, and contest goal. We can discuss how a simulator station could fit and what equipment or staffing would need to be confirmed."],
    ],
    nearby: ["arvada", "lakewood", "westminster", "denver", "broomfield"],
    events: ["tournaments-fundraisers", "weddings", "corporate-events"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "aurora",
    city: "Aurora",
    region: "East Metro",
    angle: "Corporate outings, private parties, and trade show experiences",
    local: [
      "Aurora is one of Colorado's largest cities, east of Denver, with land in both Arapahoe and Adams counties. The city includes residential neighborhoods, hotels, office and medical campuses, and community facilities, so the events we hear about vary. A mobile simulator can be a shared activity for guests who do not all play golf, if the room and the venue rules allow it. We rent it for the event. We do not install or sell home systems.",
      "Corporate outings, private parties, and trade-show or conference footprints are the requests that fit this page. Circulation matters as much as the swing: people waiting need a spot that does not block a hallway or a booth aisle. Tell us the address, whether the area is a room, an outdoor site, or an exhibitor space, and the hours you want it running. Show rules and load-in windows belong in the quote request too. We assess fit first. The price is part of that quote, not a number listed here.",
      "Aurora stretches east of Denver, so a hotel ballroom, a neighborhood party room, and a show floor are different reviews. The street address matters more than assuming a downtown loading dock. Describe the actual room when you write.",
    ],
    venue: "Aurora hosts different kinds of gathering spaces, from community facilities to business-event venues. A mobile golf experience can work as a shared activity for guests of mixed skill levels.",
    planning: "Provide the venue address and whether the activity area is a room, outdoor space, or exhibitor booth. Confirm clear dimensions and how attendees will circulate.",
    format: "Keep the format simple for a large crowd: quick target shots, brief turn-taking, and a space for guests to cheer.",
    faqs: [
      ["Will you travel to an Aurora venue?", "Yes. Aurora is part of the Denver metro area we serve for events. We come to the address you send, set up for the rental period, and leave when the event is done. Use the quote form with the date, venue, indoor or outdoor plan, and guest count. A submitted request does not hold the date. We confirm travel, space, and availability together, and we price that event on its own. Home simulator installation and sales are not part of the service."],
      ["Can the setup work at an Aurora conference or in a private room?", "Both are worth describing. A private party in a rented room is often a straightforward review of dimensions, power, and door access. A conference or trade show also needs the show's rules, the booth or activity footprint, and how visitors will line up. Quick target shots keep a crowd moving. Share measurements and the schedule when you request a quote. We will tell you if the space looks too tight before proposing anything."],
      ["Can you operate at an Aurora conference or trade show?", "Share the booth or activity-space measurements, show rules, and setup windows. We can assess the simulator's fit before proposing a quote."],
    ],
    nearby: ["denver", "centennial", "parker", "highlands-ranch", "littleton", "greenwood-village"],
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
      "Office parks along U.S. 36 and the neighborhoods around them are different stops. An office load-in is usually an elevator and a freight path. A home event is a yard or a room and the outlet closest to it.",
    ],
    venue: "Broomfield sits between Denver and Boulder, making it a natural setting for team celebrations and neighborhood parties with guests traveling from different parts of the metro.",
    planning: "For an office or event center, confirm elevator and load-in access. For a home party, share your level footprint, available power, and ceiling or overhead clearance.",
    format: "A quick competition can be easy to join during a work social, while casual play is well suited to a birthday or reunion.",
    faqs: [
      ["Do you cover Broomfield office events and home parties?", "Yes. Broomfield is between Denver and Boulder and is inside our service area. We can review an office, an event center, or a residential party. The service is a mobile rental for the event, booked through the quote form. Include which kind of site it is, the date, and about how many people will be there. We confirm access and whether an indoor or outdoor spot is suitable. Pricing depends on that plan. We do not install or sell home golf simulators."],
      ["Will coworkers who do not golf be able to join in Broomfield?", "The event can be planned around a short, beginner-friendly target challenge instead of a full round. That tends to fit a work social where people are also eating and talking. A home reunion can stay even more casual. Tell us the audience when you request a quote. Exact games, clubs, and whether someone is there to run the station are confirmed in the quote, along with travel to the Broomfield address."],
      ["Will the simulator work for coworkers who don't golf?", "The event can be planned around beginner-friendly target challenges rather than full-course play. Final game and staff options are confirmed during quoting."],
    ],
    nearby: ["westminster", "boulder", "louisville", "denver", "erie", "lafayette"],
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
    faqs: [
      ["Do you travel to Boulder for weddings and company events?", "Yes. Boulder is inside our service area. We bring the simulator to the venue for a company social, a wedding celebration, or a private gathering, then pack it up. Share the venue address, date, and whether you are looking at an indoor room or an outdoor site. The quote form is how booking starts. We review access and the space before confirming, and we price the rental for that event. This is not a home simulator installation or a product for sale."],
      ["Can the Boulder setup be outside?", "Sometimes. Outdoor use depends on level ground, overhead clearance, power, and weather. A hillside or open patio may need a different plan than a ballroom. Send photos and a backup location if you have one. A casual target challenge fits a mixed social reception. A longest-drive contest is only worth discussing for a more competitive group, and only if the space allows it. We settle the format in the quote."],
      ["Can the setup be outdoors at a Boulder venue?", "Outdoor feasibility depends on site conditions, weather, power, and the selected equipment. We'll review your location and discuss a backup plan."],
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
    local: [
      "Longmont is a Boulder County city on the northern Front Range, northeast of Boulder and south of Loveland. Downtown blocks, residential neighborhoods, and local event rooms are the usual backdrop for a backyard birthday, a wedding, or a smaller company gathering. The service is a mobile rental that comes to that address for the event. Center Cut Golf Co does not install a simulator in a house and does not sell home units.",
      "For a home, we need the yard, garage, or patio dimensions and a realistic path from the street, including slopes and anything overhead. For a rented room, we need the vendor arrival window and enough space for guests who are watching. A small birthday can rotate through casual swings. A larger reception usually works better as a short challenge so the line keeps moving. Put the date, address, photos or measurements, and preferred hours on the quote form. We confirm whether Longmont travel and the site work, then quote that event.",
      "Guests often come from more than one direction between Boulder and Loveland. The quote still needs the venue address, whether that is a house, a downtown room, or a rented hall, plus how we would carry equipment in.",
    ],
    venue: "Longmont offers a mix of private residential spaces and event facilities. A golf simulator can bring entertainment to the venue guests already plan to use.",
    planning: "For a home, provide the yard or garage dimensions and an access route. For a venue, confirm when vendors can load in and whether spectators have space to gather.",
    format: "A small birthday group could rotate through casual swings; a larger reception may benefit from a structured challenge to keep the line moving.",
    faqs: [
      ["Do you come to Longmont for backyard parties and weddings?", "Yes. Longmont is on the northern Front Range portion of our service area, between Boulder and Loveland. We travel to homes and to event facilities for birthdays, weddings, and company events. Booking starts with the quote form. Include the address, indoor or outdoor plan, guest count, and date. We review access before we agree to the site. The rental ends when the event ends. We do not install or sell home golf simulators, and we do not list a standard price."],
      ["What should I send for a Longmont home or venue?", "Send the date, the address or the general area of the venue, photos or measurements, about how many guests, and the hours you want play available. Note stairs, slopes, and overhead trees or ceiling height. If the party is outside, name a weather backup. A casual rotation fits a small group. A structured challenge fits a busier reception. We use what you send to judge setup and travel, then reply with a quote for that plan."],
      ["What should I send for a Longmont backyard party?", "Send a date, address or general venue area, photos or measurements of the proposed setup site, approximate guest count, and preferred operating hours."],
    ],
    nearby: ["boulder", "loveland", "berthoud", "windsor", "fort-collins", "erie"],
    events: ["private-parties", "weddings", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "loveland",
    city: "Loveland",
    region: "Northern Front Range",
    angle: "Wedding receptions, company parties, and charity golf",
    local: [
      "Loveland is a Larimer County city between Fort Collins and Longmont. Downtown is known for public art, and the city has a regular calendar of weddings, company parties, and community fundraisers. A simulator can sit inside the reception or gathering you are already hosting, including as a short activity around a charity event. It is a mobile rental for that date. We do not install home simulators and we do not sell them.",
      "Share the timeline, especially if guests arrive in waves and you only want the station open for part of the day. Indoor reception rooms and outdoor ceremony sites need different notes on power, surface, and a rain plan. Closest-to-the-pin is one format to discuss for a fundraiser. Open play may fit a wedding reception better. The quote covers travel to Loveland, the setup you describe, and the price for that event. Send the venue address through the quote form so we can review it before confirming.",
      "Downtown Loveland and a reserved reception hall are different sites. Name the one you have, and say whether guests would play before the ceremony, during a cocktail hour, or at a separate fundraiser station. We quote the window you actually need.",
    ],
    venue: "Loveland-area weddings and community gatherings can use a simulator as an activity during the reception, at check-in, or around a fundraising event.",
    planning: "For a larger event, share the timeline and desired operating hours. If guests are arriving in waves, we can discuss short-play options for the available time.",
    format: "Closest-to-the-pin is one possibility for a fundraiser, while an open-play format may fit a wedding reception.",
    faqs: [
      ["Do you travel to Loveland weddings and fundraisers?", "Yes. Loveland is in Larimer County, inside the northern Front Range area we serve. We bring the simulator to the reception, company party, or charity event and remove it afterward. Start with the quote form: date, venue address, indoor or outdoor location, and guest count. We confirm travel and whether the space works. A request does not reserve the date by itself. Pricing is quoted per event. Home installation and simulator sales are not services we offer."],
      ["How should a Loveland reception schedule the activity?", "Match the operating window to the part of the day when guests can actually play, including setup and teardown inside the venue's rental block. If people arrive in waves, short turns work better than a long round. An outdoor site needs a surface, power, and a backup if the weather turns. Tell us the schedule when you request a quote. For a fundraiser, we can discuss a skills contest only after the venue rules and the available time are clear."],
      ["Can a Loveland fundraiser have a skills contest?", "A short contest is worth discussing. We will confirm the available game format, scoring, staffing, and venue requirements before booking."],
    ],
    nearby: ["fort-collins", "windsor", "longmont", "wellington", "berthoud", "johnstown"],
    events: ["weddings", "corporate-events", "tournaments-fundraisers"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "fort-collins",
    city: "Fort Collins",
    region: "Northern Front Range",
    angle: "Corporate celebrations, private events, and reception entertainment",
    local: [
      "Fort Collins is the Larimer County seat and the largest city in this part of Northern Colorado. Old Town, the Colorado State University community, breweries, and business venues give hosts a wide set of indoor rooms and private gathering spots. Bringing a simulator to the event can give guests an activity without arranging a separate golf outing. The rental is for the event. Center Cut Golf Co does not install simulators in homes and does not sell them.",
      "Corporate celebrations and family events are both common shapes for a request here. A quick target challenge fits a business reception. Casual turns fit a family party. Include room or activity-area dimensions, the building's load-in policy, and power notes in the quote request. An open area for people waiting matters as much as swing clearance. Beginners can take part when the format stays short. We confirm clubs, games, travel from our service area, and whether an attendant is included before booking. The price is in that quote.",
      "Old Town is not itself a setup site. We need a private room or another venue that has approved a vendor, with a defined footprint. A public sidewalk or a festival street needs the organizer's permission before we can review it as a plan.",
    ],
    venue: "Fort Collins event spaces include business venues and private gathering locations. Bringing a simulator to the event can give guests an easy activity without arranging a separate golf outing.",
    planning: "Include room or booth dimensions, the venue's load-in policy, and any required power or event-vendor details. An open space for waiting guests matters as much as swing clearance.",
    format: "A quick target challenge can suit a corporate reception, while casual turns work for a family event.",
    faqs: [
      ["Do you serve Fort Collins events?", "Yes. Fort Collins is in our northern Colorado service area, which runs up to Wellington. We travel to business venues and private gatherings for the rental period. Use the quote form with the date, address, event type, and whether the space is indoors or outside. We review load-in and the room before confirming availability. Pricing is prepared for that booking. We do not offer home simulator installation or sales."],
      ["Can beginners play at a Fort Collins reception?", "Yes. The plan can stay with short, informal swings or a simple target game so guests who do not golf can still join. A corporate reception usually wants those turns kept brief. A family event can be looser. Tell us the group and the hours. Clubs, the games available that day, and attendant coverage are spelled out in the quote, along with any travel terms for the Fort Collins address."],
      ["Can beginners participate at a Fort Collins event?", "Yes, the event can be planned around short, informal play. Exact clubs, available games, and attendant coverage will be confirmed in the quote."],
    ],
    nearby: ["wellington", "loveland", "windsor", "greeley"],
    events: ["corporate-events", "private-parties", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "wellington",
    city: "Wellington",
    region: "Northern Service Boundary",
    angle: "Community celebrations, backyard parties, and private events",
    local: [
      "Wellington is a Larimer County town just north of Fort Collins, and it is the northern boundary of our service area. Gatherings here are often community celebrations, backyard parties, and private events rather than large convention programs. The mobile rental brings golf entertainment to the party location instead of asking guests to drive to a simulator business. We do not install a unit at the house, and we do not sell home simulators.",
      "Because Wellington is at the edge of the area we cover, the quote has to account for travel as well as the site. Please send the address, how the equipment would get in, power, the surface, and overhead clearance. A casual birthday game or a short target contest can work for mixed ages when the space is large enough. An outdoor plan needs a weather backup. We confirm availability and any travel terms before booking. There is no published price. Send the event through the quote form and we will review it.",
      "A backyard at the north end of town and a community-room rental can both be reviewed, but only with the address and the carry-in path. Weekend dates should be sent early. Sending the form does not hold the calendar until we confirm it.",
    ],
    venue: "For a Wellington gathering, the mobile format can bring golf entertainment to an existing party or event location rather than requiring a trip to a golf facility.",
    planning: "Wellington is our northern service boundary. Please provide your exact address, available power, equipment access, surface conditions, and overhead clearance so travel and setup can be evaluated.",
    format: "A casual birthday game or short target competition can fit a family celebration and allow beginners to join.",
    faqs: [
      ["Is Wellington far enough north that you still travel there?", "Wellington is included as the northern boundary, not beyond it. We will review the specific address, the drive, and the setup before confirming an event. Community celebrations, backyard parties, and other private events are the fit. Request a quote with the date and whether the setup is indoors or outside. Pricing includes whatever travel terms apply to that booking. We do not install or sell home golf simulators."],
      ["What belongs in a Wellington quote request?", "Send the exact address, power access, the surface, overhead clearance, and the path the equipment would take from the street. Add the guest count and the hours you want. A family party often works as casual turns. A short contest can work if you want something more structured. If the plan is outside, include a backup. We use that information to judge feasibility. Nothing is reserved until we confirm the site and the date."],
      ["Is Wellington within your service area?", "Wellington is included as the northern boundary of our planned service area. Exact venue access, availability, travel terms, and setup feasibility will be confirmed with your quote."],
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
    local: [
      "Parker is a Douglas County town in the South Metro area, east of I-25 and south of Denver. Downtown Parker and the surrounding neighborhoods host receptions, family celebrations, and company gatherings. We rent a mobile simulator for the event. We do not install or sell home simulators.",
      "Plan the operating window inside the venue's rental block, including setup and teardown. A floor plan helps, especially if you want the activity away from dining and the dance floor. A two-shot challenge can fit a cocktail hour. A team score can fit a company reception without asking every guest to play a full round. Send the timeline through the quote form, along with the address and whether the space is indoors or on a terrace. We review the space and the travel, then quote that Parker event on its own.",
    ],
    venue: "The PACE Center in downtown Parker offers multiple event spaces, including an event room and terrace. If you are planning a reception there or elsewhere in Parker, ask the venue separately whether a third-party simulator is permitted; no venue affiliation is implied.",
    planning: "Coordinate the simulator operating window with the venue rental block, which must also cover setup and teardown. Provide a floor plan and ask whether a separate activity area is available away from dining and dance-floor traffic.",
    format: "During a wedding cocktail hour, try a two-shot target challenge that guests can join before dinner. For a company reception, use a team score rather than requiring everyone to complete a round.",
    faqs: [
      ["Do you travel to Parker for receptions?", "Yes. Parker is in Douglas County and inside our South Metro service area. We come to the venue for the event and leave afterward. Start with the quote form and include the date, address, guest count, and indoor or outdoor plan. Pricing is quoted for the event. We do not install home simulators or sell them."],
      ["How do I keep golf from taking over a Parker reception?", "Give the activity its own window and, if you can, its own corner away from dinner and speeches. A two-shot challenge lets guests join and then go back to the party. A company reception can use a team score so nobody has to finish a round. Send the reception timeline and the venue's vendor access times. We will say whether a short-play format fits the room, subject to space and the date being open."],
      ["How do I plan golf entertainment around a Parker wedding reception?", "Share the reception timeline and the venue's approved vendor access times. We can discuss a short-play format that does not interrupt speeches or dinner, subject to space and availability."],
    ],
    nearby: ["castle-rock", "centennial", "highlands-ranch", "lone-tree", "aurora"],
    events: ["weddings", "corporate-events", "private-parties"],
    image: "weddings",
  },
  {
    slug: "highlands-ranch",
    city: "Highlands Ranch",
    region: "South Metro",
    angle: "HOA gatherings, graduation parties and neighborhood celebrations",
    local: [
      "Highlands Ranch is a large unincorporated community in Douglas County, south of Denver, rather than its own city. Much of it is residential, with HOA amenities, recreation centers, and private homes used for graduations, birthdays, and neighborhood gatherings. The service is a mobile event rental. We do not install simulators in homes and we do not sell them.",
      "At a home, photograph the path from the street and note slopes or trees overhead. A graduation open house, with guests coming and going all afternoon, usually fits a rolling target game better than a scheduled tournament. Send the area, the hours, and the expected turnout through the quote form. We look at access and space, then quote travel and the rental for that Highlands Ranch event.",
    ],
    venue: "For a Highlands Ranch neighborhood event, hosts use private residences, clubhouses, and shared green space. A driveway and a reserved community room are different kinds of access, so the quote follows the site you actually have.",
    planning: "Before reserving entertainment, ask the HOA or facility manager about commercial vendors, noise, parking and temporary structures. At a home, photograph the route from the street to the proposed setup and check for slopes and overhead trees.",
    format: "For a graduation open house with guests arriving throughout the afternoon, use a rolling target challenge with an optional family leaderboard instead of a scheduled tournament.",
    faqs: [
      ["Do you come to Highlands Ranch parties and HOA events?", "Yes. Highlands Ranch is in our South Metro service area. We travel to private homes and to community spaces when the event is set there. Booking starts on the quote form with the date, address, and whether the spot is indoors or outside. We confirm the site and availability in the quote. Prices are not published. We do not install or sell home simulators."],
      ["What is different about a shared Highlands Ranch facility?", "A private driveway and a clubhouse are not the same request. Send the size of the area you have, plus any insurance or vendor notes the manager already gave you. A home still needs a level path and overhead clearance. A drop-in graduation party fits casual turns. We will tell you if the space looks too small or the access looks unrealistic."],
      ["Can I arrange a simulator for a Highlands Ranch HOA event?", "Send the activity area the association has approved, the event hours, and the expected turnout so we can review the setup. Include any insurance or vendor notes you already have."],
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
    local: [
      "Lone Tree is a Douglas County city along the I-25 corridor in the South Metro area, with hotels, offices, and event spaces used for meetings and client entertaining. A simulator at the meeting site can be an optional social activity between sessions. We do not install home simulators and we do not sell them.",
      "Reserve a dedicated area that is not needed for presentations. Door width, floor protection, and whether the equipment can stay put during room turns all matter. A team target game during the social portion lets guests hit a shot or two without a full round. Share the agenda, the room layout, and the hours you want play available when you request a quote. We assess fit and travel to Lone Tree before pricing the event. There is no rate card on this page.",
    ],
    venue: "Lone Tree Arts Center has rentable event spaces, and the surrounding I-25 corridor also lends itself to business gatherings. If considering an arts venue, hotel or office, confirm the exact room and outside-vendor policy directly; these are examples, not partner locations.",
    planning: "For a meeting with breakout sessions, reserve a dedicated area that is not needed for presentations. Check door widths, floor protection and whether event equipment can remain in place during room changes.",
    format: "Run a team target competition during the social portion of a conference. Guests can take turns between sessions without committing to a full simulated round.",
    faqs: [
      ["Do you travel to Lone Tree business events?", "Yes. Lone Tree is in Douglas County, inside our South Metro service area. We bring the simulator to the meeting, reception, or client event and remove it afterward. Use the quote form with the date, room, guest count, and whether the space is indoors. The quote covers availability, setup, and price. Home installation and sales are separate from this rental and not something we do."],
      ["Can a simulator fit a Lone Tree meeting agenda?", "Often only if it has its own space and a defined social window. A ballroom that is also the presentation room may not work while sessions are in that room. Send the agenda, a floor plan, door widths, and the play window. A team target game can run between sessions. Guests should be able to skip it. We will say whether a reception-only plan looks more realistic than leaving the equipment up all day, then quote the option that fits."],
      ["Can the simulator fit into a Lone Tree corporate agenda?", "Share the agenda, room layout and desired play window. We can help assess whether a reception-only or staggered challenge is the better fit before quoting."],
    ],
    nearby: ["castle-pines", "highlands-ranch", "centennial", "parker", "littleton", "greenwood-village"],
    events: ["corporate-events", "conferences-trade-shows", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "centennial",
    city: "Centennial",
    region: "South Metro",
    angle: "Company picnics and community event entertainment",
    local: [
      "Centennial is an Arapahoe County city in the south metro, between Denver and the Douglas County communities farther south. It has business campuses, city parks, and residential neighborhoods. Private business campuses and rented event rooms are the settings we can review most directly. We rent the simulator for events. We do not install or sell home systems.",
      "A company picnic on a business campus is usually easier to measure than a shelter at a city park. Identify power and a safe path for guests, and keep any line away from food service. A short accuracy challenge can sit beside other picnic activities, with a separate place for people watching. We then look at setup, travel, and the date. The quote is custom. Nothing on this page is a price.",
    ],
    venue: "Centennial Center Park has reservable facilities. Private business campuses and rented event rooms are other settings to evaluate for a simulator.",
    planning: "Do not assume a shelter reservation at Centennial Center Park covers golf entertainment. The city restricts inflatable and amusement equipment unless it has given permission. Identify an authorized equipment area, suitable power, and a safe path for guests, or choose a private campus or rented room instead.",
    format: "A short accuracy challenge can work at a company picnic where families participate in several activities. Offer a separate spectator area and avoid placing the queue near food service.",
    faqs: [
      ["Do you bring simulators to Centennial company events?", "Yes. Centennial is in our South Metro service area. We travel to business campuses, rented rooms, and other sites for company events. Request a quote with the date, address, indoor or outdoor plan, and guest count. Pricing is per event. We do not install or sell home golf simulators."],
      ["Can a Centennial picnic be indoors or outside?", "Either can be reviewed. An indoor room avoids weather. An outdoor picnic needs a level area, power, a path that is safe for guests, and a plan if it rains. Keep the queue off the food line. A short accuracy game fits a schedule that already has other activities. Send the site plan with your quote request. We will say whether the footprint looks usable before we talk about booking."],
      ["Can I rent a simulator for Centennial Center Park?", "Send the site plan, the date, and how guests would reach the activity. We look at setup and availability once we have those details. A private campus or a rented room is often simpler to review than a public park."],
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
    ],
    venue: "Hudson Gardens in Littleton offers indoor and outdoor event settings and requires advance permission for organized events. For a garden reception or other Littleton venue, discuss simulator placement directly with the event team; we are not affiliated with the venue.",
    planning: "Plan an activity zone that avoids landscaped beds and primary walkways. Ask about load-in paths, floor or lawn protection and a sheltered alternative if weather makes the outdoor plan unsuitable.",
    format: "For an anniversary or wedding, use relaxed target play before the main reception. For a nonprofit event, consider a separately scheduled closest-to-the-pin contest with clear entry rules.",
    faqs: [
      ["Do you travel to Littleton weddings and nonprofit events?", "Yes. Littleton is inside our southwest metro service area. We bring a mobile simulator to weddings, milestone parties, and fundraisers. Booking starts with the quote form. Include the date, address, guest count, and whether you are planning indoors or outside. The quote states the price and any travel terms. Home simulator installation and sales are not offered."],
      ["What if the Littleton event is in a garden?", "Send the surface, overhead clearance, power, load-in path, and a sheltered backup. We still have to decide if the site is safe and level enough. Stay off planted beds and the main walking routes. Relaxed target play can fit the hour before a reception. A contest for a nonprofit should be scheduled on its own so the rules are obvious. We confirm those details before booking."],
      ["What if the Littleton venue is outdoors?", "Provide the surface, overhead clearance, power and backup location. We will assess weather and site suitability before confirming."],
    ],
    nearby: ["highlands-ranch", "lakewood", "centennial", "lone-tree", "denver"],
    events: ["weddings", "tournaments-fundraisers", "private-parties"],
    image: "weddings",
  },
  {
    slug: "lakewood",
    city: "Lakewood",
    region: "West Metro",
    angle: "West metro receptions and community fundraisers",
    local: [
      "Lakewood is a Jefferson County city immediately west of Denver, with neighborhood parks, community event sites, and indoor rental rooms. Belmar is the city's best-known downtown district. The simulator is a mobile rental for the event. We do not install one at a home and we do not sell simulators.",
      "For a smaller indoor room, measure the open floor after tables and chairs are in place, not only the empty room. A skills station with a simple leaderboard can support a fundraiser. A casual target game fits a private celebration. Keep spectators in a planned spot so they are not in the swing. Request a quote with the date and address. Price and travel are part of the reply, not a listing on this page.",
    ],
    venue: "Heritage Lakewood Belmar Park has indoor and outdoor rental areas. A fundraiser or reception in Lakewood can also use a smaller indoor room.",
    planning: "If the event uses public festival grounds at a site such as Heritage Lakewood Belmar Park, ask the organizer about permit lead times, insurance, and vendor load-in. The park publishes separate requirements for large special events. For smaller indoor rooms, check the unobstructed swing area after tables and seating are installed.",
    format: "A skills station with a simple leaderboard can complement a community fundraiser, while a casual target game fits a smaller private celebration.",
    faqs: [
      ["Do you cover Lakewood receptions and fundraisers?", "Yes. Lakewood is in the west metro, inside our service area. We travel to the venue for the event. Use the quote form with the date, address, indoor or outdoor plan, and guest count. We confirm setup and availability in the quote and price the event then. We do not install or sell home golf simulators."],
      ["What should I check before a Lakewood public event?", "Send the written notes you already have on power, floor or turf protection, and crowd flow. Indoor rooms need the same honesty about furniture: measure the open floor after the banquet layout, and note the door and the load-in path. A leaderboard station can fit a fundraiser. A smaller party may only need casual play. We evaluate those constraints before we offer a quote."],
      ["What should I check for a Lakewood public event?", "Send the power plan, the floor or turf surface, and how guests will move through the space. Written notes from the organizer help us evaluate the site with the rest of the quote."],
    ],
    nearby: ["denver", "golden", "arvada", "littleton", "westminster"],
    events: ["tournaments-fundraisers", "weddings", "private-parties"],
    image: "tournaments-fundraisers",
  },
  {
    slug: "arvada",
    city: "Arvada",
    region: "West Metro",
    angle: "Family parties, recreation events and school fundraisers",
    local: [
      "Arvada sits northwest of Denver in both Jefferson and Adams counties. Olde Town is the historic downtown, and the city also has recreation facilities and residential neighborhoods used for family parties, school fundraisers, and community events. We rent a mobile simulator for the event. We do not install or sell home simulators.",
      "Youth-oriented events need a supervised waiting area and a setup that stays clear of other sports and walkways. Check insurance and equipment rules before you lock the schedule. A short accuracy contest, with expectations matched to the ages attending, works better than a full round when families are moving among activities. An adult gathering can use a separate, still simple, format. Share room size, floor type, doorway access, and ages on the quote form. We review Arvada travel and the room, then quote that date.",
    ],
    venue: "Arvada's Apex Park and Recreation District offers facility rentals for groups and parties. Olde Town and the residential neighborhoods are other settings people ask about for a family party or fundraiser.",
    planning: "For a school or youth-oriented event, plan a supervised waiting area and keep the simulator clear of other sports and pedestrian routes. Check the facility's equipment and insurance requirements before setting the schedule. We do not have an arrangement with Apex or with a school.",
    format: "Use a short accuracy contest with age-appropriate participation and a separate adult leaderboard. Avoid a full-round format when families are moving among activities.",
    faqs: [
      ["Do you come to Arvada family parties and fundraisers?", "Yes. Arvada is in our west metro service area, across Jefferson and Adams counties. We travel to homes and to rented rooms. Request a quote with the date, address, ages or guest mix, and whether the space is indoors or outside. Pricing is in the quote. We do not install home simulators or sell them."],
      ["Can a rented Arvada recreation room work?", "It can, when the room still has a safe swing after other uses of the building are considered. Send the real dimensions, floor type, doorway width, power, and participant ages. Plan a supervised place to wait, off to the side of other activities. A short accuracy contest fits families who are also doing something else. A full round usually does not. We assess that before confirming a booking."],
      ["Can we use a rented Arvada recreation room?", "Share the actual room dimensions, floor type, doorway access and participant ages so we can assess whether an appropriate setup is available."],
    ],
    nearby: ["westminster", "golden", "lakewood", "broomfield", "denver"],
    events: ["private-parties", "tournaments-fundraisers", "corporate-events"],
    image: "private-parties",
  },
  {
    slug: "westminster",
    city: "Westminster",
    region: "Northwest Metro",
    angle: "Staff appreciation events and hotel meeting socials",
    local: [
      "Westminster straddles Adams and Jefferson counties along the U.S. 36 corridor between Denver and Boulder. Hotels, offices, and neighborhoods draw people from both directions, so an activity at the event site can be easier than adding another stop. We bring a mobile simulator for the social part of the event and remove it afterward. Staff appreciation gatherings and hotel meeting socials are the usual fit. We do not install home simulators and we do not sell them.",
      "Tell us whether you are looking at a ballroom, a meeting room, or a courtyard, and send a floor plan that shows the banquet layout plus the vendor entrance and access hours. A department-versus-department target game, with short turns, lets late arrivals join. Guests who do not want to play should have room to watch or to skip it entirely. Put the schedule and group size on the quote form. We confirm Westminster travel, the space, and availability, and we price that event rather than pointing at a package rate.",
    ],
    venue: "For a Westminster gathering along the US 36 corridor, meeting attendees may be coming from both Denver and Boulder. A simulator at the event site can provide an optional activity without adding a separate stop to the itinerary.",
    planning: "For hotel or office events, identify whether the proposed space is a ballroom, meeting room or outdoor courtyard. Obtain a floor plan with the banquet layout and confirm the vendor entrance and access hours.",
    format: "Try a department-versus-department target game at a staff appreciation social, with short turns and a shared scoreboard so late arrivals can participate.",
    faqs: [
      ["Do you travel to Westminster hotels and offices?", "Yes. Westminster is between Denver and Boulder and is inside our service area. We set up at the event site for staff appreciation events, meeting socials, and similar gatherings, then leave. Start with the quote form: date, venue address, indoor or outdoor space, and guest count. A request is not a hold on the calendar. We review load-in and the room first. The quote includes the price and any travel terms. Home installation and simulator sales are not part of the business."],
      ["How can a Westminster event keep golf optional?", "Choose a short, beginner-friendly format and leave physical room for people who only want to watch. A team target game with brief turns lets late arrivals join without a long commitment. Tell us the agenda and the group size so the activity matches the time you actually have, whether that is a ballroom, a meeting room, or a courtyard. Send the floor plan with the quote request. We will say if the layout leaves a safe swing."],
      ["How can a Westminster event keep golf optional for non-golfers?", "Choose a short, beginner-oriented format and leave room for people who only want to watch. Share the event schedule and group size so the proposed activity can be matched to the available time."],
    ],
    nearby: ["broomfield", "arvada", "denver", "boulder", "golden", "thornton"],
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
    ],
    venue: "Greeley's Island Grove Regional Park offers exhibition, meeting and reception spaces. For an expo there or at another Weld County event site, verify directly that the organizer approves a simulator within the assigned footprint; there is no implied venue partnership.",
    planning: "For a show, send the power plan, move-in window, and booth dimensions. The space needs room for swings and a line that stays out of the main aisle.",
    format: "A two-shot target challenge can give visitors a reason to stop at a trade show booth. For a charity event, discuss a timed contest and scoring rules separately from the admission or donation process.",
    faqs: [
      ["Do you travel to Greeley exhibitions and charity events?", "Yes. Greeley is in Weld County and inside our northern Colorado service area. We come to the assigned space for the event when the footprint works. Request a quote with the date, address, indoor or outdoor plan, and expected traffic. Pricing is quoted for that booking, including travel. We do not install or sell home golf simulators."],
      ["Can golf help at a Greeley trade show booth?", "It can, when the booth is large enough for a swing and a line that stays inside your space. Send the exhibitor manual, booth dimensions, power, move-in window, and the traffic you expect. A two-shot target game is usually a better fit than a long round. For a charity event, keep contest rules separate from tickets or donations and tell us how you want scoring to work."],
      ["Can I use golf to attract attendees to a Greeley trade show booth?", "Send the exhibitor manual, booth dimensions and expected traffic. We'll review the proposed setup and discuss a suitable short-play format."],
    ],
    nearby: ["windsor", "loveland", "johnstown", "fort-collins", "longmont"],
    events: ["conferences-trade-shows", "tournaments-fundraisers", "corporate-events"],
    image: "conferences-trade-shows",
  },
  {
    slug: "windsor",
    city: "Windsor",
    region: "Northern Front Range",
    angle: "Neighborhood gatherings, golf fundraisers and company celebrations",
    local: [
      "Windsor is a Weld County town between Fort Collins and Greeley. Neighborhoods around Windsor Lake and private venues host community gatherings, company celebrations, and golf-themed fundraisers. The simulator is rented for the event and leaves when it is over. We do not install or sell home simulators.",
      "For an outdoor event, look for a level spot off the walking path. Wind, power, and a backup plan matter, especially in an open area. A short target contest can sit before or after the main fundraiser program. A neighborhood party can use casual turns so guests move between activities. Send the site, surface, access, and hours through the quote form. We evaluate Windsor travel and the setup, and we price that event only after the review.",
    ],
    venue: "For Windsor events near Windsor Lake or at a private neighborhood venue, the choice between public and private property matters. A public recreation space requires its own authorization; a private gathering needs approval from the property owner or facility. We do not have a partnership with the town, the lake, or a golf course.",
    planning: "For an outdoor event, look for a level spot off the walking path. Share wind exposure, available power, and a backup plan rather than assuming a lakeside site will work.",
    format: "For a golf-themed fundraiser, schedule a short target competition before or after the main event. At a neighborhood celebration, offer casual turns so guests can move freely between activities.",
    faqs: [
      ["Do you come to Windsor neighborhood events and fundraisers?", "Yes. Windsor is between Fort Collins and Greeley and is inside our northern Colorado service area. We travel to private gatherings and to other event sites in town. Use the quote form with the date, address, guest count, and indoor or outdoor plan. The quote confirms travel, the space, and the price. We do not install home simulators or sell them."],
      ["Can a Windsor event be outside?", "It can be reviewed, not assumed. We need a level location off pedestrian paths, power, a note on wind exposure, and a backup if weather turns. A fundraiser can schedule a short target contest beside the main program. A neighborhood party can stay casual. Send the site and the hours. We decide feasibility before booking."],
      ["Can the simulator be part of a Windsor outdoor community event?", "Provide the site location, surface, access, and event hours so we can evaluate equipment suitability and weather contingencies."],
    ],
    nearby: ["greeley", "loveland", "fort-collins", "johnstown", "longmont"],
    events: ["tournaments-fundraisers", "private-parties", "corporate-events"],
    image: "tournaments-fundraisers",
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
    nearby: ["denver", "westminster", "brighton", "broomfield"],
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
      "People ask about backyard birthdays, weddings, and smaller company gatherings, with guests driving from Boulder, Lafayette, Longmont, and Broomfield. An Old Town lot can be narrow, with mature trees and street parking. A newer yard south of downtown is often wider and still needs a photo of anything overhead. Say which one you have, and whether the activity would be in a garage, a patio, or a rented room. We rent the simulator for the event and take it with us. We do not install or sell home simulators.",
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
    description: "Mobile golf simulator rental in Brighton, Colorado for community celebrations, company gatherings, and family parties north of Denver. Request a quote.",
    local: [
      "Brighton is the county seat of Adams County, and the city also extends into Weld County. It incorporated in 1887 and sits about 20 miles north of downtown Denver along the South Platte River. Interstate 76 is the usual highway approach from Denver and Thornton. The street grid downtown is still a small-city center, with farm country and newer subdivisions around it rather than a high-rise core. Guests for a north-metro party often come up I-76 from Thornton or across from the Weld County side.",
      "Historic downtown includes the Armory, a local landmark used as a performing arts center, along with shops on the main street. The city lists 22 neighborhood parks and five community parks. Benedict Park includes a disc golf course. Barr Lake State Park, east of town on Piccadilly Road, is a large reservoir park with trails, picnic sites, and a nature center, and it is known for birding along the Platte corridor.",
      "Requests from Brighton are often a family party, a company gathering, or a community fundraiser. A downtown block, a house in a subdivision near I-76, and a site closer to the river are different reviews. Send the actual address so the drive from Denver and the carry-in path match the place you have. A short activity at the party is the fit, not a trip to a separate simulator business. We bring the equipment for the rental and take it away. We do not install or sell home simulators.",
    ],
    venue: "Brighton gatherings mix downtown rooms, neighborhood houses, and private sites near the South Platte. A simulator can be one part of a celebration that is already on the calendar.",
    planning: "Barr Lake State Park and the city's parks need that agency's own approval, which we do not assume from a picnic reservation. A home, a rented room, or another private address is what we can review from the quote form. Include power, indoor or outdoor plans, and the guest count.",
    format: "A family party can keep casual turns so children and adults share a short station. A fundraiser can use a timed target contest if the schedule has a clear window for it.",
    faqs: [
      ["Do you travel to Brighton for community and company events?", "Yes. Brighton is the Adams County seat, about 20 miles north of downtown Denver, and it is inside the area we cover up to Wellington. We travel to the address you send and leave when the rental ends. Start with the quote form: date, venue, indoor or outdoor plan, and guest count. We confirm the drive and the space together. Pricing is per event. We do not install or sell home golf simulators."],
      ["Can the rental be part of a Brighton family party?", "That is a common request. Tell us whether the party is at home, in a rented room, or at another private site, and send photos if it is outside. A subdivision near I-76 and a house closer to downtown will not have the same access. Casual turns usually fit a mixed-age group better than a long round. We quote the hours you actually need."],
      ["How should I describe an outdoor Brighton party?", "Send the surface, the path from the street, power, and a backup if the weather turns. A house near I-76 and a site closer to downtown do not load in the same way. If you also have an indoor room, describe both and say which one you prefer. We compare those options, the guest count, and the date when we write the quote."],
    ],
    nearby: ["thornton", "denver", "westminster"],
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
      "Lafayette is a Boulder County city south of the Boulder-to-Erie stretch and north of Broomfield, with Louisville to the west. Old Town runs along Public Road, the main street, where small blocks, local shops, and houses sit close to the sidewalk. City hall is on South Public Road. Many gatherings people ask about draw guests from Boulder, Erie, and Broomfield in the same afternoon, so the party stays in town instead of adding a drive to a golf course.",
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
    nearby: ["denver", "centennial", "lone-tree", "aurora", "highlands-ranch"],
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
      "Historic downtown is on Main Street, and city hall is at 749 Main Street. The blocks are small, with older houses, local shops, and street parking rather than a highway interchange. A wedding or a birthday that draws people from Boulder, Lafayette, and Broomfield can stay on those blocks or in a neighborhood just off them. Superior does not have its own guide on this site, so a guest coming from that side is still booked at the Louisville address where the event actually is. An alley lot near Main Street and a wider yard toward Lafayette will not share the same path from the curb.",
      "People ask about weddings, neighborhood parties, and smaller company socials. Say whether you have a room near Main Street, a house, or a patio, and send a photo of anything overhead. This is a rental for the event. A home installation is a different business, and there is nothing on this page for sale.",
    ],
    venue: "Louisville events are often a Main Street room, a house a few blocks off downtown, or a neighborhood yard between Superior and Lafayette. The activity can stay on site for the part of the day you choose.",
    planning: "Main Street, the U.S. 36 shoulder, and a city park are not setup sites. A shelter reservation is not approval for equipment. Send a private address, or the written okay and the exact area, plus photos, power, and whether the swing would be indoors or in a yard the owner has cleared.",
    format: "On a Main Street wedding, a handful of shots before the reception starts keeps the line short. A house party can skip the scoreboard and let guests hit when they feel like it.",
    faqs: [
      ["Do you come to Louisville for weddings and neighborhood parties?", "Yes. Louisville is in Boulder County, inside our service area, between Superior, Lafayette, and Boulder. We bring the simulator to the venue and remove it when the event ends. Use the quote form with the date, the address, the guest count, and whether the plan is indoors or outside. We look at the carry-in before we confirm. The quote includes the price for that date. We do not install home simulators, and we do not sell them."],
      ["Will a house or room near Main Street in Louisville work?", "It depends on the lot. Houses just off Main Street often have a short yard, an alley, and trees close to the roof. Measure the open ground and the path from the curb, and photograph anything hanging over the swing. If that space is too narrow, describe a rented room instead. A newer yard toward Lafayette is a separate review, usually with a longer driveway and more open sky."],
      ["Can guests from Boulder, Lafayette, and Superior share a Louisville setup?", "That mix is common. Those towns are a short drive, which is why hosts keep the party in Louisville rather than sending everyone to a course. Share how many guests will actually play and whether the hour is a company social or a private celebration. We match a brief target game or a slower rotation to that group, then confirm travel and the hours in the quote."],
    ],
    nearby: ["lafayette", "boulder", "broomfield", "erie", "longmont"],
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
    nearby: ["loveland", "longmont", "johnstown", "windsor", "frederick"],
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
    nearby: ["loveland", "windsor", "greeley", "berthoud", "fort-collins"],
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
      "Frederick was laid out as a coal town, and it still has a historic downtown alongside newer residential streets. A party in the older blocks and a gathering in a newer subdivision are different paths from the curb. Guests drive in from Erie, Longmont, Berthoud, and the north side of the Denver metro. There is no separate simulator business to send them to. The activity has to fit the space you already have, with room for a swing and a few people waiting off to the side.",
      "Neighborhood celebrations, company events, and family parties are the usual request. Send the street, not only the town name, and say whether you are thinking of a garage, a yard, or a rented room. The visit is for the event on your form. We do not install a system in a house, and we do not sell simulators.",
    ],
    venue: "Frederick gatherings are usually a house or a rented room in the Carbon Valley, with the older downtown and the newer neighborhoods as the two common settings. The golf stays at that party instead of becoming a separate stop on I-25.",
    planning: "Highway 52 frontage and town open space need that property owner's own approval, which a picnic hold does not provide. A home, a rented room, or another private address is what we can review from the quote form. Include power, photos of the carry-in, and whether you want the station indoors or outside.",
    format: "A family party can keep casual turns so children and adults share a short station. A company event can use a brief target game and then give the room back to the rest of the agenda.",
    faqs: [
      ["Do you travel to Frederick for family parties and company events?", "Yes. Frederick is a Weld County town on I-25 at Highway 52, south of Berthoud and north of the Denver metro communities we already serve. We deliver the simulator for the event and remove it after. Request a quote with the date, the street address, whether the setup is indoors or outside, and the guest count. We answer with travel, the space, and a price together. We do not install a simulator in a home, and we do not sell one."],
      ["Is a Frederick event different from one in Firestone or Dacono?", "The three towns share the Carbon Valley, and Firestone and Dacono do not have their own pages here. If the gathering is in Frederick, send the Frederick address. If it is next door, say so, because the carry-in and the drive from I-25 still follow that street. A historic downtown block and a newer subdivision will not load in the same way. Photos of the gate, the floor or the yard, and anything overhead tell us which one you have."],
      ["What should I send for a Frederick house or rented room?", "For a house, photograph the route from the street and note the ceiling or the tree cover. For a rented room, send the doorway width and the hours the room is yours, including setup. Tell us if children will be in the line, because a family party and a company agenda do not want the same pace. An outdoor plan needs a second spot if the weather turns. Those details are what the quote is built from."],
    ],
    nearby: ["erie", "berthoud", "longmont", "thornton", "johnstown"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
];

const liveEventSlugs = new Set(events.map(event => event.slug));

function assertLocations(items: readonly Location[]) {
  const slugs = new Set(items.map(item => item.slug));
  if (slugs.size !== items.length) throw new Error("Duplicate location slug");
  for (const item of items) {
    if (item.local.length < 2) throw new Error(`${item.slug} needs local context`);
    if (item.faqs.length !== 3) throw new Error(`${item.slug} needs 3 FAQs`);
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
