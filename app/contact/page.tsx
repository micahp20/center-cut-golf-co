import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "../seo";

const { title, description } = pageMeta(
  "Contact Center Cut Golf Co | Event Quotes",
  "Questions about a mobile golf simulator for your Colorado event? Contact Center Cut Golf Co or request a custom quote.",
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://centercutgolfco.com/contact" },
};

export default function Page(){return <><section className="pagehero contact-photo-hero"><div className="container"><div className="eyebrow">Contact</div><h1>Let's talk golf.</h1><p>Have a venue question or an event idea? We'd love to hear about it.</p></div></section><section className="section container"><p className="intro">Serving South Denver, Denver Metro, and Northern Colorado. Submit your event details and we'll follow up about availability and a custom quote.</p><p>Call <a href="tel:+17209281208">(720) 928-1208</a>.</p><Link href="/book" className="button">Get a Custom Quote</Link></section></>}
