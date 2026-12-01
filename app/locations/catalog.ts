import { events } from "../events/catalog";

export type Location = {
  slug: string;
  city: string;
  region: string;
  angle: string;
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
    nearby: ["aurora", "lakewood", "westminster", "arvada", "golden"],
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
    nearby: ["parker", "highlands-ranch", "lone-tree", "centennial", "littleton"],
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
      "Groups ask about a skills contest during a golf outing, a reception activity, or a post-round gathering. Indoor rooms are the more predictable plan. An outdoor hospitality area can be reviewed if it is level, has power, and the venue allows temporary equipment. Foothills sites sometimes have slopes, tight access, or weather exposure, so photos help. Send the venue rules and the placement area with your quote request. Pricing is written for that event after we see the date, the space, and the travel.",
      "Clear Creek and the compact downtown do not make a path or a sidewalk a setup site. We need a defined indoor room or an outdoor area the property has approved, with level ground and power you can point to on a photo.",
    ],
    venue: "Golden-area golf events and private venues can be a fit for a simulator skills contest, a reception activity, or a post-round gathering.",
    planning: "If the setup is at a course or venue, share the exact placement area, power source, load-in instructions, and any vendor rules.",
    format: "A closest-to-the-pin contest can complement tournament check-in or a fundraiser; an informal driving challenge may work better for a group celebration.",
    faqs: [
      ["Do you bring a simulator to Golden events?", "Yes. Golden is within the west-metro portion of our service area. We travel to the venue for weddings, team events, and golf-related gatherings. The equipment is rented for the event only. Include the address, indoor or outdoor placement, and the schedule on the quote form. We will say whether access and the space look workable and whether the date is open. We do not publish a rate card, and we do not sell or install home simulators."],
      ["What should I know about an outdoor Golden setup?", "Outdoor feasibility depends on a level surface, overhead clearance, power, weather, and permission from the property. A hillside patio or a tight downtown courtyard may not leave a safe swing. An indoor room avoids most of that. Describe both options if you have them, and send photos. A closest-to-the-pin station can fit a fundraiser or check-in period. A looser driving challenge may fit a celebration better. We confirm the format in the quote."],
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
    nearby: ["denver", "centennial", "parker", "highlands-ranch", "littleton"],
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
    nearby: ["westminster", "boulder", "arvada", "denver"],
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
      ["Can the Boulder setup be outside?", "Sometimes. Outdoor use depends on level ground, overhead clearance, power, weather, and the venue's permission. A hillside or open patio may need a different plan than a ballroom. Send photos and a backup location if you have one. A casual target challenge fits a mixed social reception. A longest-drive contest is only worth discussing for a more competitive group, and only if the space allows it. We settle the format in the quote."],
      ["Can the setup be outdoors at a Boulder venue?", "Outdoor feasibility depends on site conditions, weather, power, and the selected equipment. We'll review your location and discuss a backup plan."],
    ],
    nearby: ["broomfield", "longmont", "arvada", "westminster", "golden"],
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
    nearby: ["boulder", "loveland", "broomfield", "windsor", "fort-collins"],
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
    nearby: ["fort-collins", "windsor", "longmont", "wellington", "greeley"],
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
      ["Can beginners play at a Fort Collins reception?", "Yes. The plan can stay with short, informal swings or a simple target game so guests who do not golf can still join. A corporate reception usually wants those turns kept brief. A family event can be looser. Tell us the group and the hours. Clubs, the games available that day, and attendant coverage are spelled out in the quote, along with any travel terms for the Fort Collins address. The venue still has to approve the equipment."],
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
      "Parker is a Douglas County town in the South Metro area, east of I-25 and south of Denver. Downtown Parker and the surrounding neighborhoods host receptions, family celebrations, and company gatherings. If you are considering a specific arts venue or event room, confirm with that venue whether a third-party simulator is allowed. Nothing on this page implies a partnership with a venue. We rent a mobile simulator for the event. We do not install or sell home simulators.",
      "Plan the operating window inside the venue's rental block, including setup and teardown. A floor plan helps, especially if you want the activity away from dining and the dance floor. A two-shot challenge can fit a cocktail hour. A team score can fit a company reception without asking every guest to play a full round. Send the timeline through the quote form, along with the address and whether the space is indoors or on a terrace. We review permission, space, and travel, then quote that Parker event on its own.",
    ],
    venue: "The PACE Center in downtown Parker offers multiple event spaces, including an event room and terrace. If you are planning a reception there or elsewhere in Parker, ask the venue separately whether a third-party simulator is permitted; no venue affiliation is implied.",
    planning: "Coordinate the simulator operating window with the venue rental block, which must also cover setup and teardown. Provide a floor plan and ask whether a separate activity area is available away from dining and dance-floor traffic.",
    format: "During a wedding cocktail hour, try a two-shot target challenge that guests can join before dinner. For a company reception, use a team score rather than requiring everyone to complete a round.",
    faqs: [
      ["Do you travel to Parker for receptions?", "Yes. Parker is in Douglas County and inside our South Metro service area. We come to the venue for the event and leave afterward. Start with the quote form and include the date, address, guest count, and indoor or outdoor plan. Ask your venue separately if a third-party simulator is permitted. We do not have an affiliation to imply. Pricing is quoted for the event. We do not install home simulators or sell them."],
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
      "Highlands Ranch is a large unincorporated community in Douglas County, south of Denver, rather than its own city. Much of it is residential, with HOA amenities, recreation centers, and private homes used for graduations, birthdays, and neighborhood gatherings. Permission depends on whether the event is at a private residence or in a shared facility. We can review either one. The service is a mobile event rental. We do not install simulators in homes and we do not sell them.",
      "Ask the HOA or facility manager about vendors, noise, parking, and temporary equipment before you reserve entertainment. At a home, photograph the path from the street and note slopes or trees overhead. A graduation open house, with guests coming and going all afternoon, usually fits a rolling target game better than a scheduled tournament. Send the approved area, the hours, and the expected turnout through the quote form. We look at access and space, then quote travel and the rental for that Highlands Ranch event.",
    ],
    venue: "For a Highlands Ranch neighborhood event, the key distinction is whether you are hosting at a private residence or reserving a community facility. A driveway, clubhouse and shared green space each have different access and permission requirements.",
    planning: "Before reserving entertainment, ask the HOA or facility manager about commercial vendors, noise, parking and temporary structures. At a home, photograph the route from the street to the proposed setup and check for slopes and overhead trees.",
    format: "For a graduation open house with guests arriving throughout the afternoon, use a rolling target challenge with an optional family leaderboard instead of a scheduled tournament.",
    faqs: [
      ["Do you come to Highlands Ranch parties and HOA events?", "Yes. Highlands Ranch is in our South Metro service area. We travel to private homes and, when the association or facility allows it, to community spaces. Booking starts on the quote form with the date, address, and whether the spot is indoors or outside. Get permission before you count on a shared clubhouse or green space. We confirm the site and availability in the quote. Prices are not published. We do not install or sell home simulators."],
      ["What is different about a shared Highlands Ranch facility?", "A private driveway and a clubhouse are not the same request. Shared spaces often have rules for vendors, noise, parking, insurance, and temporary equipment. Ask the manager first and send us whatever they require, plus the size of the approved area. A home still needs a level path and overhead clearance. A drop-in graduation party fits casual turns. We will tell you if the space looks too small or the access looks unrealistic."],
      ["Can I arrange a simulator for a Highlands Ranch HOA event?", "Ask the association for permission and any insurance or vendor requirements first. Send the approved activity area, event hours and expected turnout so we can review the setup."],
    ],
    nearby: ["littleton", "lone-tree", "centennial", "castle-rock", "parker"],
    events: ["private-parties", "corporate-events", "weddings"],
    image: "private-parties",
  },
  {
    slug: "lone-tree",
    city: "Lone Tree",
    region: "South Metro",
    angle: "Business meetings, receptions and client entertainment",
    local: [
      "Lone Tree is a Douglas County city along the I-25 corridor in the South Metro area, with hotels, offices, and event spaces used for meetings and client entertaining. A simulator at the meeting site can be an optional social activity between sessions. If you are looking at an arts venue, a hotel, or an office, confirm the outside-vendor policy for that specific room. These are examples of settings in town, not partner locations. We do not install home simulators and we do not sell them.",
      "Reserve a dedicated area that is not needed for presentations. Door width, floor protection, and whether the equipment can stay put during room turns all matter. A team target game during the social portion lets guests hit a shot or two without a full round. Share the agenda, the room layout, and the hours you want play available when you request a quote. We assess fit and travel to Lone Tree before pricing the event. There is no rate card on this page.",
    ],
    venue: "Lone Tree Arts Center has rentable event spaces, and the surrounding I-25 corridor also lends itself to business gatherings. If considering an arts venue, hotel or office, confirm the exact room and outside-vendor policy directly; these are examples, not partner locations.",
    planning: "For a meeting with breakout sessions, reserve a dedicated area that is not needed for presentations. Check door widths, floor protection and whether event equipment can remain in place during room changes.",
    format: "Run a team target competition during the social portion of a conference. Guests can take turns between sessions without committing to a full simulated round.",
    faqs: [
      ["Do you travel to Lone Tree business events?", "Yes. Lone Tree is in Douglas County, inside our South Metro service area. We bring the simulator to the meeting, reception, or client event and remove it afterward. Use the quote form with the date, room, guest count, and whether the space is indoors. Confirm the venue's vendor rules yourself. We are not affiliated with hotels, offices, or arts venues in town. The quote covers availability, setup, and price. Home installation and sales are separate from this rental and not something we do."],
      ["Can a simulator fit a Lone Tree meeting agenda?", "Often only if it has its own space and a defined social window. A ballroom that is also the presentation room may not work while sessions are in that room. Send the agenda, a floor plan, door widths, and the play window. A team target game can run between sessions. Guests should be able to skip it. We will say whether a reception-only plan looks more realistic than leaving the equipment up all day, then quote the option that fits."],
      ["Can the simulator fit into a Lone Tree corporate agenda?", "Share the agenda, room layout and desired play window. We can help assess whether a reception-only or staggered challenge is the better fit before quoting."],
    ],
    nearby: ["highlands-ranch", "centennial", "parker", "littleton", "castle-rock"],
    events: ["corporate-events", "conferences-trade-shows", "weddings"],
    image: "corporate-events",
  },
  {
    slug: "centennial",
    city: "Centennial",
    region: "South Metro",
    angle: "Company picnics and community event entertainment",
    local: [
      "Centennial is an Arapahoe County city in the south metro, between Denver and the Douglas County communities farther south. It has business campuses, city parks, and residential neighborhoods. A company picnic or community event may be a fit when the property owner or the city has approved the equipment. A park shelter reservation, by itself, is not the same thing as permission for a simulator. We rent the simulator for events. We do not install or sell home systems.",
      "Private business campuses and rented event rooms are often simpler to evaluate than a public park. Identify the authorized area, power, and a safe path for guests, and keep any line away from food service. A short accuracy challenge can sit beside other picnic activities, with a separate place for people watching. If a public site requires city approval, get that first and send us the approved plan. We then look at setup, travel, and the date. The quote is custom. Nothing on this page is a price.",
    ],
    venue: "Centennial Center Park has reservable facilities, but the city restricts inflatable and amusement equipment without specific permission. Private business campuses and rented event rooms are alternative settings to evaluate for a simulator.",
    planning: "Do not assume a shelter reservation covers golf entertainment. Obtain any required park or property approval and identify an authorized equipment area, suitable power and a safe path for guests.",
    format: "A short accuracy challenge can work at a company picnic where families participate in several activities. Offer a separate spectator area and avoid placing the queue near food service.",
    faqs: [
      ["Do you bring simulators to Centennial company events?", "Yes. Centennial is in our South Metro service area. We travel to business campuses, rented rooms, and other sites once we know the property allows the equipment. Request a quote with the date, address, indoor or outdoor plan, and guest count. If the site is a city park, the city has to authorize restricted equipment. We do not treat a shelter booking as that approval. Pricing is per event. We do not install or sell home golf simulators."],
      ["Can a Centennial picnic be indoors or outside?", "Either can be reviewed. An indoor room avoids weather and most permit questions. An outdoor picnic needs a level authorized area, power, a path that is safe for guests, and a plan if it rains. Keep the queue off the food line. A short accuracy game fits a schedule that already has other activities. Send the site plan with your quote request. We will say whether the footprint looks usable before we talk about booking."],
      ["Can I rent a simulator for Centennial Center Park?", "The city must specifically authorize any restricted equipment. Contact park staff first and send us the approved site plan; we can then evaluate setup feasibility and availability."],
    ],
    nearby: ["aurora", "littleton", "highlands-ranch", "lone-tree", "parker"],
    events: ["corporate-events", "private-parties", "tournaments-fundraisers"],
    image: "corporate-events",
  },
  {
    slug: "littleton",
    city: "Littleton",
    region: "South Metro",
    angle: "Garden weddings, milestone celebrations and nonprofit events",
    local: [
      "Littleton is the Arapahoe County seat in the southwest metro, and the city's boundaries also reach into Jefferson and Douglas counties. Historic downtown, garden venues, and indoor event rooms are part of the mix for weddings, milestone parties, and nonprofit gatherings. Any specific garden or park has its own permission process. We are not affiliated with those venues. The rental comes to an approved event space and leaves with us. We do not install or sell home simulators.",
      "An outdoor plan needs an activity zone that stays off landscaped beds and main walkways, plus a sheltered backup if the weather turns. Ask the venue about load-in, surface protection, and power. Relaxed target play can come before a reception. A nonprofit may want a separately scheduled closest-to-the-pin contest with rules that are clear to guests. Describe the surface and the backup location on the quote form. We assess the Littleton site, travel, and the date, then send a price for that event only.",
    ],
    venue: "Hudson Gardens in Littleton offers indoor and outdoor event settings and requires advance permission for organized events. For a garden reception or other Littleton venue, discuss simulator placement directly with the event team; we are not affiliated with the venue.",
    planning: "Plan an activity zone that avoids landscaped beds and primary walkways. Ask about load-in paths, floor or lawn protection and a sheltered alternative if weather makes the outdoor plan unsuitable.",
    format: "For an anniversary or wedding, use relaxed target play before the main reception. For a nonprofit event, consider a separately scheduled closest-to-the-pin contest with clear entry rules.",
    faqs: [
      ["Do you travel to Littleton weddings and nonprofit events?", "Yes. Littleton is inside our southwest metro service area. We bring a mobile simulator to approved venues for weddings, milestone parties, and fundraisers. Booking starts with the quote form. Include the date, address, guest count, and whether you are planning indoors or outside. The venue must allow the equipment. We are not a partner of any garden or park. The quote states the price and any travel terms. Home simulator installation and sales are not offered."],
      ["What if the Littleton event is in a garden?", "Send the surface, overhead clearance, power, load-in path, and a sheltered backup. The venue has to approve placement, and we still have to decide if the site is safe and level enough. Stay off planted beds and the main walking routes. Relaxed target play can fit the hour before a reception. A contest for a nonprofit should be scheduled on its own so the rules are obvious. We confirm those details before booking."],
      ["What if the Littleton venue is outdoors?", "Provide the surface, overhead clearance, power and backup location. The venue must approve the equipment and placement, and we will assess weather and site suitability before confirming."],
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
      "Lakewood is a Jefferson County city immediately west of Denver, with neighborhood parks, community event sites, and indoor rental rooms. Belmar is the city's best-known downtown district. A fundraiser or reception may need a vendor plan that goes beyond booking a room, especially on public grounds. We can review a site after you know what the property allows. The simulator is a mobile rental for the event. We do not install one at a home and we do not sell simulators.",
      "For a public festival or park event, ask the organizer about permits, insurance, and load-in timing, and send us those written requirements. For a smaller indoor room, measure the open floor after tables and chairs are in place, not only the empty room. A skills station with a simple leaderboard can support a fundraiser. A casual target game fits a private celebration. Keep spectators in a planned spot so they are not in the swing. Request a quote with the date and address. Price and travel are part of the reply, not a listing on this page.",
    ],
    venue: "Heritage Lakewood Belmar Park has indoor and outdoor rental areas and publishes separate requirements for large special events. A fundraiser or reception in Lakewood may need a venue-specific vendor plan rather than just a room booking.",
    planning: "If the event uses public festival grounds, ask the organizer about permit lead times, insurance and vendor load-in. For smaller indoor rooms, check the unobstructed swing area after tables and seating are installed.",
    format: "A skills station with a simple leaderboard can complement a community fundraiser, while a casual target game fits a smaller private celebration.",
    faqs: [
      ["Do you cover Lakewood receptions and fundraisers?", "Yes. Lakewood is in the west metro, inside our service area. We travel to the venue for the event. Use the quote form with the date, address, indoor or outdoor plan, and guest count. If the grounds are public, the permit has to cover the equipment. We do not assume a room booking includes that. We confirm setup and availability in the quote and price the event then. We do not install or sell home golf simulators."],
      ["What should I check before a Lakewood public event?", "Ask whether the permit, insurance, power, floor or turf protection, and crowd flow cover a simulator, and send the written answers with your inquiry. Indoor rooms need the same honesty about furniture: measure the open floor after the banquet layout, and note the door and the load-in path. A leaderboard station can fit a fundraiser. A smaller party may only need casual play. We evaluate those constraints before we offer a quote."],
      ["What should I check for a Lakewood public event?", "Confirm the event permit covers the proposed equipment and ask about power, floor or turf protection and crowd circulation. Send written requirements with your inquiry so we can evaluate them."],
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
      "Arvada sits northwest of Denver in both Jefferson and Adams counties. Olde Town is the historic downtown, and the city also has recreation facilities and residential neighborhoods used for family parties, school fundraisers, and community events. An outside activity in a rented room is allowed only if that facility says so. We do not have a standing arrangement with any recreation district or school. We rent a mobile simulator for the event. We do not install or sell home simulators.",
      "Youth-oriented events need a supervised waiting area and a setup that stays clear of other sports and walkways. Check insurance and equipment rules before you lock the schedule. A short accuracy contest, with expectations matched to the ages attending, works better than a full round when families are moving among activities. An adult gathering can use a separate, still simple, format. Share room size, floor type, doorway access, and ages on the quote form. We review Arvada travel and the room, then quote that date.",
    ],
    venue: "Arvada's Apex Park and Recreation District offers facility rentals for groups and parties. For a recreation-center gathering or private event near Olde Town, ask whether an outside golf activity is allowed in the specific reserved space.",
    planning: "For a school or youth-oriented event, plan a supervised waiting area and keep the simulator clear of other sports and pedestrian routes. Check the facility's equipment and insurance requirements before setting the schedule.",
    format: "Use a short accuracy contest with age-appropriate participation and a separate adult leaderboard. Avoid a full-round format when families are moving among activities.",
    faqs: [
      ["Do you come to Arvada family parties and fundraisers?", "Yes. Arvada is in our west metro service area, across Jefferson and Adams counties. We travel to homes and to rented rooms when the operator allows outside equipment. Request a quote with the date, address, ages or guest mix, and whether the space is indoors or outside. We are not partnered with a recreation district or a school. The facility has to approve the setup. Pricing is in the quote. We do not install home simulators or sell them."],
      ["Can a rented Arvada recreation room work?", "Only with the facility's permission, and only if the room still has a safe swing after other uses of the building are considered. Send the real dimensions, floor type, doorway width, power, and participant ages. Plan a supervised place to wait, off to the side of other activities. A short accuracy contest fits families who are also doing something else. A full round usually does not. We assess that before confirming a booking."],
      ["Can we use a rented Arvada recreation room?", "The facility operator must approve outside equipment. Share the actual room dimensions, floor type, doorway access and participant ages so we can assess whether an appropriate setup is available."],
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
    nearby: ["broomfield", "arvada", "denver", "boulder", "golden"],
    events: ["corporate-events", "private-parties", "conferences-trade-shows"],
    image: "corporate-events",
  },
  {
    slug: "greeley",
    city: "Greeley",
    region: "Northern Front Range",
    angle: "Exhibitions, agricultural business gatherings and charity events",
    local: [
      "Greeley is the Weld County seat, east of Fort Collins and Loveland, with the University of Northern Colorado and a regional mix of agricultural business, exhibitions, and community fundraisers. A simulator at a show or a charity event depends on the organizer approving it inside your assigned footprint. There is no venue partnership implied. We bring the equipment for the rental and take it away. We do not install home simulators and we do not sell them.",
      "Ask for exhibitor rules, power, move-in windows, and whether the space fits both swings and a line that stays out of the main aisle. A two-shot target challenge can give visitors a reason to stop. A charity event may want a timed contest with rules that stay separate from admission or donations. Send the manual or the site notes with the quote form, plus the date and address. Travel to Greeley is confirmed per event, along with the price. We will say if the footprint is too small before we propose a booking.",
    ],
    venue: "Greeley's Island Grove Regional Park offers exhibition, meeting and reception spaces. For an expo there or at another Weld County event site, verify directly that the organizer approves a simulator within the assigned footprint; there is no implied venue partnership.",
    planning: "Ask the show organizer for exhibitor rules, power ordering, move-in windows and whether the booth has sufficient space for both swings and a queue. Keep spectators within the allocated area rather than the main aisle.",
    format: "A two-shot target challenge can give visitors a reason to stop at a trade show booth. For a charity event, discuss a timed contest and scoring rules separately from the admission or donation process.",
    faqs: [
      ["Do you travel to Greeley exhibitions and charity events?", "Yes. Greeley is in Weld County and inside our northern Colorado service area. We come to the assigned space for the event if the organizer allows the equipment and the footprint works. Request a quote with the date, address, indoor or outdoor plan, and expected traffic. We are not a partner of any fairground or venue. Pricing is quoted for that booking, including travel. We do not install or sell home golf simulators."],
      ["Can golf help at a Greeley trade show booth?", "It can, when the booth is large enough for a swing and a line that stays inside your space. Send the exhibitor manual, booth dimensions, power, move-in window, and the traffic you expect. A two-shot target game is usually a better fit than a long round. For a charity event, keep contest rules separate from tickets or donations and tell us how you want scoring to work. We review the organizer's rules before quoting."],
      ["Can I use golf to attract attendees to a Greeley trade show booth?", "Send the exhibitor manual, booth dimensions and expected traffic. We'll review the proposed setup and discuss a suitable short-play format, subject to organizer approval."],
    ],
    nearby: ["windsor", "loveland", "fort-collins", "longmont"],
    events: ["conferences-trade-shows", "tournaments-fundraisers", "corporate-events"],
    image: "conferences-trade-shows",
  },
  {
    slug: "windsor",
    city: "Windsor",
    region: "Northern Front Range",
    angle: "Neighborhood gatherings, golf fundraisers and company celebrations",
    local: [
      "Windsor is a Weld County town between Fort Collins and Greeley. Neighborhoods around Windsor Lake and private venues host community gatherings, company celebrations, and golf-themed fundraisers. A public recreation space needs its own authorization. A private yard or clubhouse needs the property owner's approval. We do not claim a partnership with the town, the lake, or any course. The simulator is rented for the event and leaves when it is over. We do not install or sell home simulators.",
      "For an outdoor event, look for a level spot off the walking path and ask whether temporary equipment is allowed. Wind, power, and a backup plan matter, especially in an open area. A short target contest can sit before or after the main fundraiser program. A neighborhood party can use casual turns so guests move between activities. Confirm permission first, then send the site, surface, access, and hours through the quote form. We evaluate Windsor travel and the setup, and we price that event only after the review.",
    ],
    venue: "For Windsor events near Windsor Lake or at a private neighborhood venue, the choice between public and private property matters. A public recreation space requires its own authorization; a private gathering needs approval from the property owner or facility.",
    planning: "For an outdoor event, identify a level location outside pedestrian paths and confirm whether anchoring or temporary equipment is allowed. Share wind exposure, available power and a backup plan rather than assuming a lakeside site will work.",
    format: "For a golf-themed fundraiser, schedule a short target competition before or after the main event. At a neighborhood celebration, offer casual turns so guests can move freely between activities.",
    faqs: [
      ["Do you come to Windsor neighborhood events and fundraisers?", "Yes. Windsor is between Fort Collins and Greeley and is inside our northern Colorado service area. We travel to private gatherings and to sites that have their own permission for temporary equipment. Use the quote form with the date, address, guest count, and indoor or outdoor plan. We are not affiliated with Windsor Lake or any venue. The quote confirms travel, the space, and the price. We do not install home simulators or sell them."],
      ["Can a Windsor event be outside?", "It can be reviewed, not assumed. We need a level location off pedestrian paths, power, a note on wind exposure, and a backup if weather turns. Public property needs municipal or owner permission before we can treat it as a plan. A fundraiser can schedule a short target contest beside the main program. A neighborhood party can stay casual. Send the approved site and the hours. We decide feasibility before booking."],
      ["Can the simulator be part of a Windsor outdoor community event?", "First confirm property-owner or municipal permission. Provide the approved site location, surface, access and event hours so we can evaluate equipment suitability and weather contingencies."],
    ],
    nearby: ["greeley", "loveland", "fort-collins", "longmont"],
    events: ["tournaments-fundraisers", "private-parties", "corporate-events"],
    image: "tournaments-fundraisers",
  },
];

const liveEventSlugs = new Set(events.map(event => event.slug));

function assertLocations(items: readonly Location[]) {
  const slugs = new Set(items.map(item => item.slug));
  if (slugs.size !== items.length) throw new Error("Duplicate location slug");
  for (const item of items) {
    if (item.local.length < 2) throw new Error(`${item.slug} needs local context`);
    if (item.faqs.length !== 3) throw new Error(`${item.slug} needs 3 FAQs`);
    if (item.nearby.length < 3 || item.nearby.length > 5) throw new Error(`${item.slug} needs 3 to 5 nearby cities`);
    if (new Set(item.nearby).size !== item.nearby.length) throw new Error(`${item.slug} repeats a nearby city`);
    for (const slug of item.nearby) {
      if (slug === item.slug || !slugs.has(slug)) throw new Error(`${item.slug} nearby is not a live city page: ${slug}`);
    }
    if (item.events.length < 2) throw new Error(`${item.slug} needs relevant event pages`);
    for (const slug of item.events) {
      if (!liveEventSlugs.has(slug)) throw new Error(`${item.slug} event is not a live page: ${slug}`);
    }
  }
}

assertLocations(locations);

export const locationBySlug = (slug: string) => locations.find(location => location.slug === slug);
