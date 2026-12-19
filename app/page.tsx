import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { locations } from "./locations/catalog";
import { pageMeta } from "./seo";

const { title, description } = pageMeta(
  "Denver Mobile Golf Simulator Rentals | Center Cut",
  "Rent a mobile golf simulator for corporate events, weddings, parties, and tournaments in South Denver, Denver Metro, and Northern Colorado.",
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centercutgolfco.com/" },
};

const occasions = [
  ["Weddings", "/events/weddings", "Give the wedding party a reason to gather between the ceremony and the first dance."],
  ["Corporate Events", "/events/corporate-events", "Pair up colleagues for a friendly challenge at your next team or client event."],
  ["Birthdays & Private Parties", "/events/private-parties", "Put first-time golfers and family regulars on the same tee for a birthday or reunion."]
];

const mainAreaSlugs = ["castle-rock", "centennial", "lone-tree", "denver", "aurora", "boulder", "loveland", "fort-collins"];
const mainAreas = mainAreaSlugs.map(slug => {
  const match = locations.find(location => location.slug === slug);
  if (!match) throw new Error(`Home service area is not a live city page: ${slug}`);
  return match;
});

const rentalOptions = [
  {
    title: "Private Gatherings",
    description: "Give guests something to play between the food, photos, and festivities.",
    occasions: "Birthdays, reunions, and backyard parties",
    action: "Get a Party Quote",
    href: "/book?event=Private%20Party",
  },
  {
    title: "Corporate Experiences",
    description: "Give coworkers and clients an easy way to mingle over a friendly golf challenge.",
    occasions: "Team outings, client events, and company celebrations",
    action: "Get a Corporate Quote",
    href: "/book?event=Corporate",
  },
  {
    title: "Custom Events",
    description: "Tell us what you’re planning and we’ll put together a quote around your event.",
    occasions: "Weddings, tournaments, and fundraisers",
    action: "Request a Custom Quote",
    href: "/book",
  },
];

export default function Home() {
  return <>
    <section className="opening">
      <div className="opening-copy">
        <h1 className="rental-title">Mobile Golf{" "}<br />Simulator Rentals{" "}<br /><em>for Denver Events</em></h1>
        <p className="lead">We bring the simulator to your venue for corporate events, weddings, parties, and tournaments across South Denver, Denver Metro, and Northern Colorado. Center Cut Golf Co rents a mobile simulator for events. We do not install or sell home golf simulators.</p>
        <div className="opening-actions">
          <Link className="button home-quote-button" href="/book">Get My Event Quote</Link>
          <a href="#rental-options" className="text-link">Compare Rental Options</a>
        </div>
        <p className="home-quote-note">No payment required to request a quote.</p>
      </div>
      <figure className="venue"><Image src="/center-cut/simulator.jpg" alt="Center Cut’s enclosed simulator with a putting surface and projected golf course in an event space" fill priority fetchPriority="high" sizes="(max-width: 850px) 100vw, 55vw" style={{ objectFit: "cover", objectPosition: "50% 50%" }} /></figure>
    </section>
    <div className="motto">Community <span>•</span> Quality <span>•</span> Good times</div>
    <section className="home-rentals" id="rental-options" aria-labelledby="home-rentals-title">
      <div className="container">
        <div className="home-rentals-intro">
          <h2 id="home-rentals-title">Find the right fit for your event</h2>
          <p>Tell us your date, location, and guest count. We’ll check availability and quote your mobile golf simulator rental.</p>
        </div>
        <div className="home-rentals-grid">
          {rentalOptions.map(({ title, description, occasions, action, href }) => (
            <article className="home-rental" key={title}>
              <h3>{title}</h3>
              <p className="home-rental-occasions">{occasions}</p>
              <p>{description}</p>
              <Link className="home-rental-link" href={href}>{action}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="home-duration container" aria-labelledby="home-duration-title">
      <h2 id="home-duration-title">Flexible Event & Hourly Golf Simulator Rentals</h2>
      <p>Center Cut Golf Co builds each mobile golf simulator rental around the hours guests will actually play. A golf simulator hourly rental can cover a short window at a party. A longer booking can stay up for a half-day company gathering or a full-day tournament. We bring the simulator to the venue, set it up, and take it down when the rental ends. We do not install or sell home golf simulators.</p>
      <dl>
        <div>
          <dt>Multi-hour parties</dt>
          <dd>A birthday, reunion, or backyard gathering can keep the station open for a few hours while guests eat, talk, and take a turn. Short swings keep the line moving. See <Link href="/events/private-parties">private parties</Link> for how a family event usually runs.</dd>
        </div>
        <div>
          <dt>Half-day corporate events</dt>
          <dd>A team outing, client reception, or office celebration often needs the simulator for part of the day, around remarks or a meal. The <Link href="/events/corporate-events">corporate events</Link> guide covers that format. Tell us the play window so the quote matches the agenda.</dd>
        </div>
        <div>
          <dt>Full-day tournaments</dt>
          <dd>A longer rental can cover a skills station at check-in, between groups, or after a round. Setup and teardown sit inside the hours you request. The quote is based on event duration, the venue, and travel.</dd>
        </div>
      </dl>
      <p>We travel across Colorado’s Front Range, from Castle Rock to Wellington. City notes for <Link href="/locations/denver">Denver</Link> and <Link href="/locations/fort-collins">Fort Collins</Link> cover local planning. Send the date, address, guest count, and hours on the <Link href="/book">quote form</Link>. No payment is required to ask, and a request does not hold the date until we confirm availability.</p>
    </section>
    <section className="occasions container"><h2>Golf Simulator Rentals by Event</h2>
      <div className="occasion-list">{occasions.map(([title, href, copy]) =>
        <article key={title}><h3><Link href={href}>{title}</Link></h3><p>{copy}</p></article>
      )}</div><Link className="text-link" href="/events">Explore all event types</Link>
    </section>
    <section className="home-areas container" aria-labelledby="home-areas-title">
      <h2 id="home-areas-title">Service areas</h2>
      <p>We bring the simulator to the venue, from Castle Rock to Wellington. Open a city guide, or see every community we cover.</p>
      <ul>
        {mainAreas.map(city => <li key={city.slug}><Link href={`/locations/${city.slug}`}>{city.city}</Link></li>)}
      </ul>
      <Link className="text-link" href="/locations">All service areas</Link>
    </section>
    <section className="home-facts container" aria-labelledby="home-facts-title">
      <h2 id="home-facts-title">Center Cut Golf Co</h2>
      <dl>
        <div>
          <dt>Business</dt>
          <dd>Center Cut Golf Co provides mobile golf simulator rentals for events in Colorado. We bring the simulator to the venue for the event. We do not install or sell home golf simulators.</dd>
        </div>
        <div>
          <dt>Service area</dt>
          <dd>The Front Range and Denver region, including South Denver and Denver Metro, and Northern Colorado, from Castle Rock to Wellington.</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd><a href="tel:+17209281208">(720) 928-1208</a> · <a href="mailto:info@centercutgolfco.com">info@centercutgolfco.com</a></dd>
        </div>
      </dl>
    </section>
    <section className="plan"><div className="container plan-inner"><div>
      <h2>Have a date in mind?</h2><p>Send your date, venue and guest count. We’ll check availability and put together a quote for your event.</p>
    </div><Link href="/book" className="button home-quote-button">Get My Event Quote</Link></div></section>
  </>;
}
