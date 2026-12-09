import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./club.css";
import EventMenu from "./event-menu";
import JsonLd from "./json-ld";
import { locations } from "./locations/catalog";
import { siteJsonLd } from "./schema";
import PhoneClickTracker from "./phone-click";
import { pageMeta } from "./seo";

const { title, description } = pageMeta(
  "Center Cut Golf Co | Colorado Mobile Golf Simulator",
  "Bring mobile simulator golf to weddings, company events and family parties in South Denver, Denver Metro, and Northern Colorado.",
);

export const metadata: Metadata = {
  metadataBase: new URL("https://centercutgolfco.com"),
  title,
  description,
  openGraph: {
    siteName: "Center Cut Golf Co",
    type: "website",
    locale: "en_US",
    images: [{
      url: "/center-cut/simulator.jpg",
      width: 1536,
      height: 1024,
      alt: "Mobile golf simulator set up indoors for an event",
    }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const pages = ["FAQ", "Contact"];
const serviceRegions = [
  {
    "title": "South Denver",
    "cities": [
      "Castle Rock",
      "Parker",
      "Highlands Ranch",
      "Lone Tree",
      "Castle Pines",
      "Centennial",
      "Littleton"
    ]
  },
  {
    "title": "Denver Metro",
    "cities": [
      "Denver",
      "Englewood",
      "Cherry Hills Village",
      "Aurora",
      "Commerce City",
      "Lakewood",
      "Wheat Ridge",
      "Arvada",
      "Golden",
      "Morrison",
      "Westminster",
      "Northglenn",
      "Thornton",
      "Broomfield",
      "Brighton",
      "Greenwood Village"
    ]
  },
  {
    "title": "Northern Colorado",
    "cities": [
      "Fort Collins",
      "Timnath",
      "Loveland",
      "Longmont",
      "Boulder",
      "Greeley",
      "Windsor",
      "Severance",
      "Erie",
      "Lafayette",
      "Louisville",
      "Superior",
      "Berthoud",
      "Mead",
      "Johnstown",
      "Milliken",
      "Frederick",
      "Firestone",
      "Wellington"
    ]
  }
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const analyticsEnabled = measurementId && /^G-[A-Z0-9]+$/.test(measurementId);

  return <html lang="en"><body>
    {analyticsEnabled && (
      <script
        id="center-cut-analytics"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',${JSON.stringify(measurementId)},{allow_google_signals:false,allow_ad_personalization_signals:false});`,
        }}
      />
    )}
    <JsonLd data={siteJsonLd()} />
    <header className="club-header">
      <Link className="club-brand" href="/">
        <Image src="/center-cut/emblem.png" alt="" width={50} height={50} sizes="(max-width: 420px) 42px, 50px" quality={90} />
        <span>Center Cut Golf Co</span>
      </Link>
      <a className="header-phone" href="tel:+17209281208">(720) 928-1208</a>
      <nav aria-label="Main navigation">
        <EventMenu />
        <Link href="/locations">Service Areas</Link>
        {pages.map(page =>
        <Link href={"/" + page.toLowerCase()} key={page}>{page}</Link>
      )}</nav>
      <Link className="book-link" href="/book">Get a quote</Link>
    </header>
    <main>{children}</main>
    <footer>
    <div className="container footer-areas">
      <div className="footer-areas-heading"><h2>Popular Service Areas</h2><Link href="/locations">View all service areas</Link></div>
      <div className="footer-region-grid">
        {serviceRegions.map(region => (
          <section className="footer-region" key={region.title} aria-label={region.title}>
            <h3>{region.title}</h3>
            <ul>
              {region.cities.map(city => {
                const page = locations.find(location => location.city === city);
                return <li key={city}>{page ? <Link href={`/locations/${page.slug}`}>{city}</Link> : <span>{city}</span>}</li>;
              })}
            </ul>
          </section>
        ))}
      </div>
      <p>Mobile golf simulator rentals from Castle Rock to Wellington. Venue suitability and availability are confirmed with each quote.</p>
    </div>
    <div className="container club-footer">
      <div><strong>Center Cut Golf Co</strong><p>South Denver · Denver Metro · Northern Colorado</p></div>
      <div><a href="mailto:info@centercutgolfco.com">info@centercutgolfco.com</a>
      <p><a href="tel:+17209281208">(720) 928-1208</a></p>
      <p><Link href="/locations">Service Areas</Link> · <Link href="/faq">FAQ</Link> · <Link href="/privacy">Privacy policy</Link> · <Link href="/admin">Team login</Link></p></div>
    </div></footer>
    {analyticsEnabled && (
      <>
        <PhoneClickTracker />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      </>
    )}
  </body></html>;
}
