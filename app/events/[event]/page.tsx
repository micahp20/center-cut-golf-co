import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import JsonLd from "../../json-ld";
import { pageMeta } from "../../seo";
import { faqJsonLd, serviceJsonLd } from "../../schema";
import { locationBySlug } from "../../locations/catalog";
import { eventPhoto, eventPhotoSize, events, siteUrl, type EventNote, type RichText } from "../catalog";

type EventPageProps = { params: Promise<{ event: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map(({ slug }) => ({ event: slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { event } = await params;
  const details = events.find(item => item.slug === event);
  if (!details) notFound();

  const { title, description } = pageMeta(details.title, details.description);
  const url = `${siteUrl}/events/${details.slug}`;
  const size = eventPhotoSize(details.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: siteUrl + eventPhoto(details.slug), width: size.width, height: size.height, alt: details.alt }],
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { event } = await params;
  const details = events.find(item => item.slug === event);
  if (!details) notFound();

  const quote = { pathname: "/book", query: { event: details.quoteType } };
  const size = eventPhotoSize(details.slug);
  const areaCities = details.cities.map(slug => {
    const match = locationBySlug(slug);
    if (!match) throw new Error(`Event page links a city that is not live: ${slug}`);
    return match;
  });
  for (const note of [details.feature, details.holiday, details.seasonal]) {
    if (!note) continue;
    for (const part of note.paragraphs.flat()) {
      if (typeof part === "string") continue;
      const city = part.href.match(/^\/locations\/([a-z0-9-]+)$/);
      if (city && !locationBySlug(city[1])) throw new Error(`Event page links a city that is not live: ${city[1]}`);
    }
  }
  if (details.faqs && !details.faqHeading) throw new Error(`Event page is missing an FAQ heading: ${details.slug}`);
  return (
    <>
      <JsonLd data={serviceJsonLd(details)} />
      {details.faqs ? <JsonLd data={faqJsonLd([{ items: details.faqs }])} /> : null}
      <section className="event-feature">
        <div className="container event-feature-inner">
          <div>
            <Link href="/events" className="event-back">All Events</Link>
            <h1>{details.heading}</h1>
            <p className="event-tagline">{details.tagline}</p>
            <Link href={quote} className="button">Get a Custom Quote</Link>
          </div>
          <Image src={eventPhoto(details.slug)} alt={details.alt} width={size.width} height={size.height} priority fetchPriority="high" sizes="(max-width: 620px) 90vw, 520px" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
        </div>
      </section>
      <section className="container section event-content">
        {details.sections.map(([heading, body]) => (
          <div key={heading}><h2>{heading}</h2><p>{body}</p></div>
        ))}
        {[details.feature, details.holiday, details.seasonal].map(note => note ? <EventNoteBlock key={note.heading} note={note} /> : null)}
        {details.faqs ? (
          <div className="event-faqs">
            <h2>{details.faqHeading}</h2>
            {details.faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                {typeof answer === "string" ? <p>{answer}</p> : <RichParagraph parts={answer} />}
              </details>
            ))}
          </div>
        ) : null}
      </section>
      <section className="container event-areas">
        <h2>Service areas</h2>
        <p>These city guides are the closest match for this kind of event. Each one covers local planning notes, and the quote confirms travel to that address.</p>
        <ul>
          {areaCities.map(city => <li key={city.slug}><Link href={`/locations/${city.slug}`}>{city.city}</Link></li>)}
        </ul>
        <Link href="/locations">All service areas</Link>
      </section>
      <section className="plan">
        <div className="container plan-inner">
          <div><h2>Have a date in mind?</h2><p>Send your date and venue for availability and a custom quote. Serving South Denver, Denver Metro, and Northern Colorado.</p></div>
          <Link href={quote} className="button">Get a Custom Quote</Link>
        </div>
      </section>
    </>
  );
}

function EventNoteBlock({ note }: { note: EventNote }) {
  return (
    <div className="event-note">
      <h2>{note.heading}</h2>
      {note.paragraphs.map((parts, index) => <RichParagraph key={index} parts={parts} />)}
    </div>
  );
}

function RichParagraph({ parts }: { parts: RichText }) {
  return (
    <p>
      {parts.map((part, index) => typeof part === "string"
        ? <Fragment key={index}>{part}</Fragment>
        : <Link key={index} href={part.href}>{part.label}</Link>)}
    </p>
  );
}
