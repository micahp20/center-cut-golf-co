import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { eventPhoto, eventPhotoSize, events, siteUrl } from "./catalog";
import { pageMeta } from "../seo";

const { title, description } = pageMeta(
  "Denver Mobile Golf Simulator Event Rentals | Center Cut",
  "Explore mobile golf simulator rentals for corporate events, parties, weddings, trade shows, and tournaments in the Denver area and Northern Colorado.",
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
          <p>Bring golf to your venue in South Denver, Denver Metro, or Northern Colorado. Explore ideas for your event, then tell us your date and location for a custom quote.</p>
          <Link href="/book" className="button">Get a Custom Quote</Link>
        </div>
      </section>
      <section className="container section" aria-label="Event types">
        <div className="event-cards">
          {events.map(event => (
            <article key={event.slug} className="event-card">
              <Image src={eventPhoto(event.slug)} alt={event.alt} width={eventPhotoSize(event.slug).width} height={eventPhotoSize(event.slug).height} sizes="(max-width: 620px) 90vw, (max-width: 850px) 45vw, 340px" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
              <div>
                <h2><Link href={`/events/${event.slug}`}>{event.name}</Link></h2>
                <p>{event.tagline}</p>
                <Link className="text-link" href={`/events/${event.slug}`}>Explore {event.name}</Link>
              </div>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/packages">Explore rental packages</Link>
      </section>
    </>
  );
}
