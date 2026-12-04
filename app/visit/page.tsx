import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookOpen, Clock3, Heart, MapPin, Shirt, Users } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ButtonLink, PageHero, SiteFrame } from "@/components/site-shell";
import { nextGathering, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description: "Plan your first Sunday at CAC FITA London City of Refuge. Find our next gathering, venue directions and what to expect.",
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Plan Your Visit | CAC FITA London City of Refuge",
    description: "Your first Sunday starts here. Come worship, connect and grow with City of Refuge in London, Ontario.",
    url: "/visit",
    images: [{ url: "/gallery/img-1770.jpg", alt: "A guest at a City of Refuge gathering in London" }],
  },
};

const expectations = [
  { icon: Shirt, title: "Come as you are", copy: "You don’t need to have everything figured out before walking through the doors." },
  { icon: BookOpen, title: "Worship & the Word", copy: "Expect Christ-centred worship, prayer and biblical teaching." },
  { icon: Users, title: "Real community", copy: "City of Refuge is being built as a place where people can genuinely know, support and grow with one another." },
  { icon: Heart, title: "You’re welcome here", copy: "Whether this is your first church experience or you’ve been following Christ for years, there is a place for you." },
];

export default function VisitPage() { return <SiteFrame><main>
  <PageHero eyebrow="Plan your visit" title={<>Your first Sunday<br /><em>starts here.</em></>} copy="Whether you’re looking for a church home, exploring faith, or simply looking for a community to worship with, you’re welcome at City of Refuge." image="/gallery/img-1770.jpg"><ButtonLink href="#coming">Let us know you’re coming</ButtonLink><ButtonLink href={site.directionsUrl} tone="white" external>Get directions</ButtonLink></PageHero>

  <section className="section visit-details" id="details"><div className="container visit-layout"><div><p className="event-label">Our next in-person gathering</p><h2>{nextGathering.day},<br /><em>{nextGathering.shortDate}</em></h2><p className="large-copy">We’d love to welcome you at Courtyard by Marriott London.</p><p>Join us for the {nextGathering.title} at {nextGathering.time}.</p><ButtonLink href="#coming" tone="navy">Let us know you’re coming</ButtonLink><p><Link href="/events#christmas-carol" className="underline">Christmas Carol &amp; Community Food Giveaway details</Link></p></div><div className="visit-card"><div><Clock3 /><span><small>Next gathering</small><strong>{nextGathering.day}, {nextGathering.date}</strong><em>{nextGathering.time}</em></span></div><div><MapPin /><span><small>{site.venue}</small><strong>864 Exeter Road, London, Ontario</strong></span></div><ButtonLink href={site.directionsUrl} external>Open in Google Maps</ButtonLink></div></div></section>

  <section className="section first-visit"><div className="container"><div className="event-feature-head"><div><p className="event-label">What to expect</p><h2>Come with confidence.<br /><em>There is room for you.</em></h2></div><p>No pressure and no need to have everything figured out. We want your first visit to feel easy.</p></div><div className="visit-question-grid">{expectations.map(({ icon: Icon, title, copy }) => <article key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

  <section className="section connect-page" id="coming"><div className="container form-layout"><div className="form-intro"><p className="event-label">Planning a visit</p><h2>Tell us you’re <em>coming.</em></h2><p>Share a few details so we can keep you updated and look forward to welcoming you in person.</p></div><div className="form-panel"><h2>Plan your visit</h2><p>Required fields are marked with an asterisk.</p><Suspense fallback={<p>Loading form…</p>}><LeadForm mode="visit" /></Suspense></div></div></section>

  <section className="visit-cta"><div className="container"><span>Ready to become part of the community?</span><h2>Join City of Refuge.</h2><p>Planning a visit is for your first Sunday. Joining through Pewly is for sharing your church information and becoming part of the community.</p><div className="button-row"><ButtonLink href={site.joinUrl} external>Join City of Refuge</ButtonLink><ButtonLink href="/connect" tone="white">Ask a question</ButtonLink></div></div></section>
</main></SiteFrame>; }
