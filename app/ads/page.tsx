import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, Music, Sprout } from "lucide-react";
import { VisitInvitation } from "@/components/visit-invitation";
import { ButtonLink, SocialLinks } from "@/components/site-shell";
import { site, upcomingGatherings, weeklyServiceLabel } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "There’s a Place for You at City of Refuge",
  description: `Looking for a church in ${site.city}? ${weeklyServiceLabel} at ${site.venue}. Plan your visit with City of Refuge.`,
  alternates: { canonical: "/ads" },
  openGraph: {
    title: "There’s a Place for You | City of Refuge",
    description: `${weeklyServiceLabel} in ${site.city}. Plan your visit with City of Refuge.`,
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
  <header className="ads-header"><Link href="/" aria-label="City of Refuge home"><Image src="/cac-logo.png" alt="Christ Apostolic Church" width={357} height={298} /><span><strong>CACFITA · London, Canada</strong><small>City of Refuge</small></span></Link><a href="#interest">Plan your visit <ArrowRight /></a></header>

  <VisitInvitation mode="ads" gatherings={upcomingGatherings()} />

  <section className="section ads-proof"><div className="ads-container ads-proof-grid"><div className="ads-proof-copy"><p className="event-label">An active church community</p><h2>A church family.<br /><em>And there’s room for you.</em></h2><p>We are a Christ-centred community in London, Ontario, Canada, growing in genuine relationships, faith and purpose.</p><ButtonLink href="#interest" tone="navy">I’d like to visit</ButtonLink></div><div className="ads-proof-photos"><div><Image src="/musicians.jpg" alt="Worship musicians at a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 25vw" /></div><div><Image src="/gallery/fullsizerender.jpg" alt="Prayer during a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 25vw" /></div></div></div></section>

  <section className="section ads-pillars"><div className="ads-container"><div className="event-feature-head"><div><p className="event-label">What you’ll find here</p><h2>Faith that grows<br /><em>in community.</em></h2></div><p>A welcoming environment for people exploring faith, returning to church, new to London or looking for a church home.</p></div><div className="ads-pillar-grid">{pillars.map(({ icon: Icon, title, copy }) => <article key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

  <section className="section social-section"><div className="ads-container"><div className="event-feature-head"><div><p className="event-label">Stay connected</p><h2>Find us <em>online.</em></h2></div><p>Follow City of Refuge or join our church community.</p></div><SocialLinks /><div className="section-actions"><ButtonLink href={site.joinUrl} tone="navy" external>Join our community</ButtonLink><ButtonLink href="#interest" tone="outline">Plan Your Visit</ButtonLink></div></div></section>

  <footer className="ads-footer"><Image src="/cac-logo.png" alt="" width={357} height={298} /><p>CAC FITA London City of Refuge</p><span>{site.movement}</span><p>{weeklyServiceLabel} · {site.venue}</p><p>{site.addressLines.join(", ")}</p></footer>
</main>; }
