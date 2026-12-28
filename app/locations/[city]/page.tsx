import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { eventPhotoSize, events, type RichText } from "../../events/catalog";
import JsonLd from "../../json-ld";
import { cityBreadcrumbJsonLd, cityServiceJsonLd, faqJsonLd } from "../../schema";
import { cityDescription, cityTitle, pageMeta } from "../../seo";
import { locations, locationBySlug } from "../catalog";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map(loc => ({ city: loc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const loc = locationBySlug(city);
  if (!loc) notFound();
  const { title, description } = pageMeta(loc.title ?? cityTitle(loc.city), loc.description ?? cityDescription(loc.city, loc.angle));
  const url = `https://centercutgolfco.com/locations/${loc.slug}`;
  const size = eventPhotoSize(loc.image);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{
        url: `https://centercutgolfco.com/center-cut/events/optimized/${loc.image}.webp`,
        width: size.width,
        height: size.height,
        alt: `Golf simulator event experience for ${loc.city}`,
      }],
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const loc = locationBySlug(city);
  if (!loc) notFound();
  const quote = { pathname: "/book", query: { city: loc.city } };
  const quoteArticle = /^[aeiou]/i.test(loc.city) ? "an" : "a";
  const size = eventPhotoSize(loc.image);
  const nearby = loc.nearby.map(slug => {
    const match = locationBySlug(slug);
    if (!match) throw new Error(`Nearby city page is not live: ${slug}`);
    return match;
  });
  const relatedEvents = loc.events.map(slug => {
    const match = events.find(event => event.slug === slug);
    if (!match) throw new Error(`Event page is not live: ${slug}`);
    return match;
  });

  return <>
    <JsonLd data={cityBreadcrumbJsonLd(loc)} />
    <JsonLd data={cityServiceJsonLd(loc)} />
    <JsonLd data={faqJsonLd([{ items: loc.faqs }])} />
    <section className="location-feature">
      <div className="container location-feature-grid">
        <div>
          <Link className="event-back" href="/locations">All Service Areas</Link>
          <div className="eyebrow">{loc.region}</div>
          <h1>Mobile Golf Simulator Rental in {loc.city}, CO</h1>
          <p className="location-lead">{loc.angle}</p>
          <p>Bring an interactive golf experience to the event you're already planning.</p>
          <Link className="button" href={quote}>Get {quoteArticle} {loc.city} Quote</Link>
        </div>
        <Image src={`/center-cut/events/optimized/${loc.image}.webp`} alt={`Example mobile golf simulator setup for ${loc.city} event planning`} width={size.width} height={size.height} priority fetchPriority="high" sizes="(max-width: 620px) 90vw, (max-width: 1220px) 45vw, 520px" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
      </div>
    </section>
    <section className="container section city-details">
      <article>
        <h2>Golf entertainment for {loc.city} events</h2>
        {loc.local.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <p>{loc.venue}</p>
        <p>{loc.format}</p>
      </article>
      <article>
        <h2>Planning a setup in {loc.city}</h2>
        <p>{loc.planning}</p>
        <p>Space, power, access, and staffing are confirmed with your quote. The <Link href="/faq">FAQ</Link> covers questions to ask your venue.</p>
      </article>
      {loc.notes?.map(note => (
        <article className="city-note" key={note.heading}>
          <h2>{note.heading}</h2>
          {note.paragraphs.map((parts, index) => <RichParagraph key={index} parts={parts} />)}
        </article>
      ))}
      <article className="city-faq">
        <h2>{loc.city} event FAQ</h2>
        {loc.faqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      </article>
      <article className="city-nearby">
        <h2>Nearby service areas</h2>
        <p>We also travel to these nearby communities. Open the matching city guide when the event is there. Center Cut Golf Co travels to the venue, and each quote confirms the trip, the space, and availability.</p>
        <ul>
          {nearby.map(item => <li key={item.slug}><Link href={`/locations/${item.slug}`}>{item.city}</Link></li>)}
        </ul>
        <h3>Event guides</h3>
        <ul>
          {relatedEvents.map(event => <li key={event.slug}><Link href={`/events/${event.slug}`}>{event.name}</Link></li>)}
        </ul>
      </article>
    </section>
    <section className="plan">
      <div className="container plan-inner">
        <div>
          <h2>Get a quote in {loc.city}</h2>
          <p>Share your date, venue, and guest count. We'll review availability, setup requirements, and any travel terms before confirming your event.</p>
        </div>
        <Link className="button" href={quote}>Get My Event Quote</Link>
      </div>
    </section>
  </>;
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
