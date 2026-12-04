import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen, CalendarDays, HeartHandshake, MapPin, Music, Sprout } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ButtonLink, Eyebrow } from "@/components/site-shell";
import { nextGathering, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Looking for a Church in London?",
  description: "Looking for a church in London, Ontario? There’s a place for you at CAC FITA London City of Refuge. Plan your visit and discover worship, faith and genuine community.",
  alternates: { canonical: "/ads" },
  openGraph: {
    title: "Looking for a Church in London? | City of Refuge",
    description: "There’s a place for you at City of Refuge. Plan your visit to our next in-person gathering.",
    url: "/ads",
    images: [{ url: "/ads-hero.png", alt: "A welcoming church community in London, Ontario" }],
  },
};

const pillars = [
  { icon: Music, title: "Worship", copy: "Christ-centred worship and prayer." },
  { icon: BookOpen, title: "The Word", copy: "Biblical teaching that strengthens faith and everyday Christian living." },
  { icon: HeartHandshake, title: "Community", copy: "A place to build genuine relationships and walk with others." },
  { icon: Sprout, title: "Growth", copy: "Opportunities to grow spiritually, serve and become part of what God is building." },
];

export default function AdsPage() { return <main className="ads-page">
  <header className="ads-header"><Link href="/" aria-label="City of Refuge home"><Image src="/cac-logo.png" alt="Christ Apostolic Church" width={357} height={298} /><span><strong>CAC FITA London</strong><small>City of Refuge</small></span></Link><a href="#interest">Plan your visit <ArrowRight /></a></header>

  <section className="ads-hero"><Image src="/ads-hero.png" alt="A welcoming church community in London, Ontario" fill priority sizes="100vw" /><div className="ads-shade" /><div className="ads-hero-copy"><Eyebrow light>London, Ontario</Eyebrow><h1>Looking for a church<br /><em>in London?</em></h1><p className="ads-lead">There’s a place for you at City of Refuge.</p><p className="ads-pillars-line">Worship. Community. Faith. Growth.</p><a className="button button-gold" href="#interest">Plan your visit <ArrowRight /></a><small className="ads-next-micro">Our next in-person gathering is {nextGathering.day}, {nextGathering.shortDate} at {nextGathering.time}.</small></div></section>

  <section className="section ads-proof"><div className="ads-container ads-proof-grid"><div className="ads-proof-copy"><p className="event-label">An active church community</p><h2>We’ve begun.<br /><em>And there’s still room for you.</em></h2><p>Our first gathering marked the beginning of a new church community here in London. Now we’re continuing to build a place centred on Christ, genuine relationships, spiritual growth and purpose.</p><ButtonLink href="#interest" tone="navy">I’d like to visit</ButtonLink></div><div className="ads-proof-photos"><div><Image src="/musicians.jpg" alt="Worship musicians at a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 25vw" /></div><div><Image src="/gallery/fullsizerender.jpg" alt="Prayer during a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 25vw" /></div></div></div></section>

  <section className="section ads-pillars"><div className="ads-container"><div className="event-feature-head"><div><p className="event-label">What you’ll find here</p><h2>Faith that grows<br /><em>in community.</em></h2></div><p>A welcoming environment for people exploring faith, returning to church, new to London or looking for a church home.</p></div><div className="ads-pillar-grid">{pillars.map(({ icon: Icon, title, copy }) => <article key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

  <section className="ads-form-section" id="interest"><div className="ads-container ads-form-grid"><div><p className="event-label">Join us in person</p><h2>{nextGathering.day},<br /><em>{nextGathering.date}</em></h2><p>We’d love to welcome you at the {nextGathering.title}.</p><div className="ads-facts"><div><CalendarDays /><span><strong>Next gathering</strong><small>{nextGathering.day}, {nextGathering.date} · {nextGathering.time}</small></span></div><div><MapPin /><span><strong>{site.venue}</strong><small>864 Exeter Road, London, Ontario</small></span></div></div><div className="ads-join-link"><span>Ready to become part of the church?</span><ButtonLink href={site.joinUrl} tone="outline" external>Join our community</ButtonLink></div></div><div className="form-panel"><h2>Plan your visit</h2><p>Share your details and we’ll help make your first Sunday easy.</p><Suspense fallback={<p>Loading form…</p>}><LeadForm mode="ads" /></Suspense></div></div></section>

  <footer className="ads-footer"><Image src="/cac-logo.png" alt="" width={357} height={298} /><p>CAC FITA London City of Refuge</p><span>Rooted in Faith Together</span></footer>
</main>; }
