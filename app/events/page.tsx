import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { eventPhoto, eventPhotoSize, events, siteUrl } from "./catalog";
import { pageMeta } from "../seo";

const { title, description } = pageMeta(
  "Denver Mobile Golf Simulator Event Rentals | Center Cut",
  "Explore event ideas for a golf simulator party, corporate events, weddings, trade shows, and tournaments in Denver and Northern Colorado.",
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/events` },
};

export default function EventsPage() {
  return (
    <>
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
    </>
  );
}
