import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { ButtonLink, EventSummary, PageHero, SiteFrame } from "@/components/site-shell";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Events & Gatherings",
  description: "Discover upcoming Sunday gatherings and community events at CAC FITA London City of Refuge in London, Ontario.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events & Gatherings | CAC FITA London City of Refuge",
    description: "Join City of Refuge for worship, prayer, biblical teaching and community in London, Ontario.",
    url: "/events",
    images: [{ url: "/gallery/fullsizerender-2.jpg", alt: "Gather with City of Refuge in London" }],
  },
};

export default function EventsPage() { return <SiteFrame><main>
  <PageHero eyebrow="Gather with us" title={<>Faith grows<br /><em>in community.</em></>} copy="Discover what’s happening at City of Refuge and make plans to worship with us in London." image="/gallery/fullsizerender-2.jpg"><ButtonLink href="#upcoming">Upcoming gatherings</ButtonLink><ButtonLink href="/visit" tone="white">Plan your visit</ButtonLink></PageHero>

  <section className="section" id="upcoming"><div className="container"><div className="event-feature-head"><div><p className="event-label">November 2026</p><h2>Upcoming Sunday<br /><em>gatherings.</em></h2></div><p>We’ll be gathering twice in November as we continue establishing our church community. Beginning in December, we plan to transition into regular weekly Sunday services.</p></div><EventSummary />
    <div className="event-detail-grid upcoming-detail-grid">
      <article><CalendarDays /><small>Next gathering</small><strong>Sunday, November 15, 2026</strong><p>Service time will be announced shortly.</p></article>
      <article><CalendarDays /><small>Following gathering</small><strong>Sunday, November 29, 2026</strong><p>Service time will be announced shortly.</p></article>
      <article><MapPin /><small>Venue</small><strong>{site.venue}</strong><p>864 Exeter Road, London, Ontario</p></article>
      <article><Clock3 /><small>Service times</small><strong>To be confirmed</strong><p>We’ll share confirmed times as soon as they are available.</p></article>
    </div>
    <div className="section-actions"><ButtonLink href="/visit">Plan your visit</ButtonLink><ButtonLink href={site.joinUrl} tone="outline" external>Join our community</ButtonLink><ButtonLink href={site.directionsUrl} tone="outline" external>Get directions</ButtonLink></div>
  </div></section>

  <section className="section schedule-section"><div className="container schedule-grid"><div><p className="event-label">Sunday · November 15</p><h2>In-person gathering</h2><p>Come for Christ-centred worship, prayer, biblical teaching and genuine community. <strong>Service time will be announced shortly.</strong></p></div><div><p className="event-label">Sunday · November 29</p><h2>In-person gathering</h2><p>Join us again as we continue growing together and preparing for weekly Sunday services in December. <strong>Service time will be announced shortly.</strong></p></div></div></section>

  <section className="section gathering-recap"><div className="container recap-grid"><div className="recap-photo"><Image src="/pastor-speaking.jpg" alt="A pastor speaking at the first City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div><p className="event-label">Where it began</p><h2>Our first gathering marked <em>a new chapter.</em></h2><p>City of Refuge officially began with worship, the Word and community in London. We are grateful for that beginning—and even more expectant about the people and stories still to come.</p><div className="button-row"><ButtonLink href="/about" tone="navy">Discover our story</ButtonLink><ButtonLink href="/gallery" tone="outline">See the gallery</ButtonLink></div></div></div></section>
</main></SiteFrame>; }
