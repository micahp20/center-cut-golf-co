import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import JsonLd from "../json-ld";
import { eventPhotoSize } from "../events/catalog";
import { pageMeta } from "../seo";
import { locationsItemListJsonLd } from "../schema";
import type { Location } from "./catalog";
import { alsoServesNote, countyGroups, locationsInCountyOrder } from "./counties";

const { title, description } = pageMeta(
  "Colorado Mobile Golf Simulator Service Areas | Center Cut",
  "Explore mobile golf simulator rental service areas from Castle Rock to Wellington, including Denver Metro, Boulder County, and Northern Colorado.",
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centercutgolfco.com/locations" },
};

function CityCard({ loc }: { loc: Location }) {
  const note = alsoServesNote(loc.slug);
  return (
    <article className="location-card">
      <Image src={`/center-cut/events/optimized/${loc.image}.webp`} alt={`Example of mobile golf simulator entertainment for ${loc.city} events`} width={eventPhotoSize(loc.image).width} height={eventPhotoSize(loc.image).height} sizes="(max-width: 620px) 90vw, (max-width: 850px) 45vw, 340px" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
      <div>
        <span className="location-region">{loc.region}</span>
        <h3><Link href={`/locations/${loc.slug}`}>{loc.city}, Colorado</Link></h3>
        <p>{loc.angle}</p>
        {note ? <p className="location-also">{note}</p> : null}
        <Link className="text-link" href={`/locations/${loc.slug}`}>Explore {loc.city}</Link>
      </div>
    </article>
  );
}

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={locationsItemListJsonLd(locationsInCountyOrder)} />
      <section className="pagehero locations-hero">
        <div className="container">
          <div className="eyebrow">Our service area</div>
          <h1>We bring the golf to you.</h1>
          <p>Mobile golf simulator experiences across the Denver region and Northern Colorado — from Castle Rock to Wellington. Find your city and plan your event.</p>
          <Link className="button" href="/book">Get a Custom Quote</Link>
        </div>
      </section>
      <section className="container section">
        <div className="location-intro">
          <h2>Where we bring the simulator</h2>
          <p>Explore our location guides for venue planning, event ideas, and local quote requests. The exact venue, equipment needs, travel terms, and availability are confirmed before booking.</p>
        </div>
        <nav className="county-jumps" aria-label="Jump to a county">
          {countyGroups.map(({ county }) => <a key={county.id} href={`#${county.id}`}>{county.jump}</a>)}
        </nav>
        {countyGroups.map(({ county, cities }) => (
          <section className="county-section" id={county.id} key={county.id} aria-labelledby={`${county.id}-heading`}>
            <h2 id={`${county.id}-heading`}>Golf simulator rentals in {county.name}</h2>
            <p>{county.intro}</p>
            <div className="location-grid">
              {cities.map(loc => <CityCard key={loc.slug} loc={loc} />)}
            </div>
          </section>
        ))}
      </section>
      <section className="plan">
        <div className="container plan-inner">
          <div>
            <h2>Don&apos;t see your venue?</h2>
            <p>Our current planned coverage runs from Castle Rock to Wellington. Send your location for a travel and setup review.</p>
          </div>
          <Link className="button" href="/book">Request a Quote</Link>
        </div>
      </section>
    </>
  );
}
