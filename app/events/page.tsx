import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { eventPhoto, eventPhotoSize, events, siteUrl } from "./catalog";
import JsonLd from "../json-ld";
import { faqJsonLd } from "../schema";
import { pageMeta } from "../seo";

const { title, description } = pageMeta(
  "Denver Mobile Golf Simulator Event Rentals | Center Cut",
  "Golf simulator party and mobile golf simulator event rentals across Denver and Colorado's Front Range, Castle Rock to Wellington. Request a custom quote.",
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/events` },
};

const faqs = [
  ["What is a golf simulator party?", "A golf simulator party is a birthday, reunion, backyard gathering, or other private event where the simulator comes to the host. Guests stay at the party and take short turns. Center Cut Golf Co brings the equipment for the rental and takes it down afterward. It is not a bay guests drive to, and it is not a home installation."],
  ["How does a golf simulator rental for events get quoted?", "Each golf simulator rental for events is quoted on its own. The quote follows the date, the venue, the rental duration, the setup, any staffing, and how guests will take turns. A short hourly-style window and a longer half-day or full-day block are both worth describing. This page does not list a price. Send the hours you want play available on the quote form."],
  ["What is included in a mobile golf simulator event rental?", "A mobile golf simulator event rental covers delivery to the venue, setup, the play window you booked, and teardown. Whether an on-site host is included is confirmed in the quote. Indoor rooms and outdoor sites can both be reviewed when access, space, power, and weather allow. We do not install or sell home simulators."],
  ["Where do you bring mobile golf simulator event rentals?", "Center Cut Golf Co travels across Denver and Colorado's Front Range, from Castle Rock to Wellington. Open a city guide on the service areas page, or put the venue address on the quote form. A submitted request does not hold the date until travel, the space, and availability are confirmed."],
] as const;

export default function EventsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd([{ items: faqs }])} />
      <section className="pagehero event-hero">
        <div className="container">
          <h1>Mobile Golf Simulator Rentals for Events</h1>
          <p>Bring golf to your venue in South Denver, Denver Metro, or Northern Colorado. Explore a corporate golf simulator rental or a golf simulator rental for parties, then tell us your date and location for a custom quote.</p>
          <Link href="/book" className="button">Get a Custom Quote</Link>
        </div>
      </section>
      <section className="container section" aria-label="Event types">
        <div className="event-cards">
          {events.map(event => {
            const card = event.slug === "private-parties"
              ? { name: "Golf Simulator Parties: Birthdays & Private Events", blurb: "A golf simulator rental for parties, from a birthday or reunion to a backyard gathering." }
              : event.slug === "corporate-events"
                ? { name: event.name, blurb: "A corporate golf simulator rental for team outings, client events, and company parties." }
                : { name: event.name, blurb: event.tagline };
            return (
              <article key={event.slug} className="event-card">
                <Image src={eventPhoto(event.slug)} alt={event.alt} width={eventPhotoSize(event.slug).width} height={eventPhotoSize(event.slug).height} sizes="(max-width: 620px) 90vw, (max-width: 850px) 45vw, 340px" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
                <div>
                  <h2><Link href={`/events/${event.slug}`}>{card.name}</Link></h2>
                  <p>{card.blurb}</p>
                  <Link className="text-link" href={`/events/${event.slug}`}>Explore {event.name}</Link>
                </div>
              </article>
            );
          })}
        </div>
        <Link className="text-link" href="/packages">Explore rental packages</Link>
      </section>
      <section className="container event-hub" aria-labelledby="event-hub-party-title">
        <h2 id="event-hub-party-title">Golf simulator party and event rentals</h2>
        <p>A <Link href="/events/private-parties">golf simulator party</Link> keeps the activity at the gathering you are already hosting. Guests can take a short turn, then go back to food, photos, or conversation. The same mobile golf simulator event rentals work for a company reception, a <Link href="/events/weddings">wedding golf simulator rental</Link> during cocktail hour, a <Link href="/events/conferences-trade-shows">trade show golf simulator rental</Link> at a conference break, or a fundraiser station. Center Cut Golf Co brings the simulator to the venue for the hours you name and packs it out when the rental ends.</p>
        <p>These golf simulator rental for events bookings cover Denver and Colorado&apos;s Front Range, from Castle Rock to Wellington. The quote follows the address, the date, the guest count, and the play window. We do not install a simulator in a house, and we do not sell home systems. Open the <Link href="/locations">service areas</Link> for a city guide, or start on the <Link href="/book">quote form</Link>.</p>
      </section>
      <section className="home-duration container" aria-labelledby="event-hub-duration-title">
        <h2 id="event-hub-duration-title">Flexible and hourly-style event rental blocks</h2>
        <p>Each rental is built around the hours guests will actually play. A golf simulator hourly rental can cover a short window at a party. A longer booking can stay up for a half-day company gathering or a full-day tournament. Pricing is a custom quote based on duration, location, and guest flow. This page does not list an hourly rate or a flat package price.</p>
        <dl>
          <div>
            <dt>Multi-hour parties</dt>
            <dd>A birthday, reunion, or backyard gathering can keep the station open while guests eat, talk, and take a turn. Short swings keep the line moving. See <Link href="/events/private-parties">private parties</Link> for how a family event usually runs.</dd>
          </div>
          <div>
            <dt>Half-day corporate events</dt>
            <dd>A team outing, client reception, or office celebration often needs the simulator for part of the day, around remarks or a meal. The <Link href="/events/corporate-events">corporate events</Link> guide covers that format. Tell us the play window so the quote matches the agenda.</dd>
          </div>
          <div>
            <dt>Longer tournament windows</dt>
            <dd>A longer rental can cover a skills station at check-in, between groups, or after a round. Setup and teardown sit inside the hours you request. The quote is based on event duration, the venue, and travel.</dd>
          </div>
        </dl>
      </section>
      <section className="container event-hub" aria-labelledby="event-hub-setup-title">
        <h2 id="event-hub-setup-title">Turnkey mobile indoor and outdoor setup</h2>
        <p>A turnkey mobile setup means we coordinate delivery, load-in, setup, the play window, and teardown with you or the venue. Tell us about docks, stairs, elevators, parking limits, and any vendor arrival window. Whether an on-site host is included is confirmed in the quote, along with clubs and the games available that day.</p>
        <p>An indoor room is often the simpler plan: an office, a reserved event room, or a space at home. An outdoor patio or yard can be reviewed when the ground is level, overhead clearance and power are workable, and a weather backup is named. Share photos or rough dimensions. Space, power, access, and staffing are confirmed before the date is booked. The <Link href="/faq">FAQ</Link> covers questions to ask your venue.</p>
      </section>
      <section className="container event-hub" aria-labelledby="event-hub-types-title">
        <h2 id="event-hub-types-title">Choose the event type</h2>
        <p>The right next page depends on how the day is organized. Each guide covers the usual format, the planning notes, and what to send with a quote.</p>
        <ul className="event-hub-links">
          <li><Link href="/events/private-parties">Golf simulator party</Link> rentals for birthdays, reunions, and private gatherings at a house or rented room.</li>
          <li><Link href="/events/corporate-events">Corporate events</Link> for team outings, client receptions, and company celebrations.</li>
          <li><Link href="/events/weddings">Wedding golf simulator rental</Link> for a short station during a cocktail hour, reception, or welcome party.</li>
          <li><Link href="/events/conferences-trade-shows">Trade show golf simulator rental</Link> for a booth, conference activity area, or evening reception that still leaves room for a swing.</li>
          <li><Link href="/events/tournaments-fundraisers">Tournaments and fundraisers</Link> for a skills station at check-in or beside the main program.</li>
        </ul>
      </section>
      <section className="container section event-faqs" aria-labelledby="event-hub-faq-title">
        <h2 id="event-hub-faq-title">Event rental FAQ</h2>
        {faqs.map(([question, answer]) => (
          <details className="faq-item" key={question}>
            <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <section className="plan">
        <div className="container plan-inner">
          <div>
            <h2>Plan a golf simulator rental for your event</h2>
            <p>Send the date, venue, guest count, and hours you want the simulator running. We travel from Castle Rock to Wellington and confirm availability before anyone is booked.</p>
          </div>
          <div className="event-hub-actions">
            <Link href="/book" className="button">Get a Custom Quote</Link>
            <Link href="/locations" className="text-link">Browse service areas</Link>
          </div>
        </div>
      </section>
    </>
  );
}
