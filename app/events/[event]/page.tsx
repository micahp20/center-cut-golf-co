import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import JsonLd from "../../json-ld";
import { pageMeta } from "../../seo";
import { faqJsonLd, serviceJsonLd } from "../../schema";
import { locationBySlug } from "../../locations/catalog";
import { eventPhoto, eventPhotoSize, events, siteUrl, type RichText } from "../catalog";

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
        {details.holiday ? (
          <div className="event-note">
            <h2>{details.holiday.heading}</h2>
            {details.holiday.paragraphs.map((parts, index) => <RichParagraph key={index} parts={parts} />)}
          </div>
        ) : null}
        {details.faqs ? (
          <div className="event-faqs">
            <h2>Company holiday party questions</h2>
            {details.faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                <p>{answer}</p>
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

function RichParagraph({ parts }: { parts: RichText }) {
  return (
    <p>
      {parts.map((part, index) => typeof part === "string"
        ? <Fragment key={index}>{part}</Fragment>
        : <Link key={index} href={part.href}>{part.label}</Link>)}
    </p>
  );
}
