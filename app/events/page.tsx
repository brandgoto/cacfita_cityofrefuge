import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, PageHero, SiteFrame } from "@/components/site-shell";
import { christmasCarol, nextGathering, site } from "@/lib/site-data";
import { findProgramme } from "@/lib/service-programmes";

export const metadata: Metadata = {
  title: "Events & Gatherings",
  description: "Join City of Refuge in London, Ontario, for the December 13 Special Sunday Service and December 20 Christmas Carol & Community Food Giveaway.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events & Gatherings | CAC FITA London City of Refuge",
    description: "Join City of Refuge for worship, prayer, biblical teaching and community in London, Ontario.",
    url: "/events",
    images: [{ url: "/gallery/fullsizerender-2.jpg", alt: "Gather with City of Refuge in London" }],
  },
};

export default function EventsPage() {
  const carolProgramme = findProgramme(christmasCarol.isoDate);
  return <SiteFrame><main>
  <PageHero eyebrow="Gather with us" title={<>Faith grows<br /><em>in community.</em></>} copy="Discover what’s happening at City of Refuge and make plans to worship with us in London." image="/gallery/fullsizerender-2.jpg"><ButtonLink href="#upcoming">Upcoming gatherings</ButtonLink><ButtonLink href="/visit" tone="white">Plan your visit</ButtonLink></PageHero>

  <section className="section" id="upcoming">
    <div className="container">
      <div className="event-feature-head">
        <div><p className="event-label">December 2026</p><h2>Upcoming <em>gatherings.</em></h2></div>
        <p>Both events take place at {site.venue}, {site.addressLines.join(", ")}.</p>
      </div>
      <div className="visit-question-grid">
        <article id={nextGathering.id}>
          <p className="event-label"><time dateTime={nextGathering.isoDate}>{nextGathering.day}, {nextGathering.date}</time> · {nextGathering.time}</p>
          <h3>{nextGathering.title}</h3>
          <p>Worship with Pastor Dr. Oluwagbemiga Famojuro, DCC Superintendent, and Pastor Damilare Oyewusi, Associate Pastor.</p>
        </article>
        <article id={christmasCarol.id}>
          <p className="event-label"><time dateTime={christmasCarol.isoDate}>{christmasCarol.day}, {christmasCarol.date}</time> · {christmasCarol.time}</p>
          <h3>{christmasCarol.title}</h3>
          {carolProgramme?.theme && <p><strong>{carolProgramme.theme}</strong>{carolProgramme.themeScripture && <><br />{carolProgramme.themeScripture}</>}</p>}
          {carolProgramme?.ministers?.map(({ name, title }) => <p key={name}>Ministering: <strong>{name}</strong><br />{title}</p>)}
          <p>Celebrate Christmas at City of Refuge with carols and a community food giveaway.</p>
        </article>
      </div>
      <div className="section-actions">
        <ButtonLink href="/visit#coming">Let us know you’re coming</ButtonLink>
        <ButtonLink href={site.directionsUrl} tone="outline" external>Get directions</ButtonLink>
      </div>
    </div>
  </section>

  <section className="section gathering-recap"><div className="container recap-grid"><div className="recap-photo"><Image src="/pastor-speaking.jpg" alt="A pastor speaking at the first City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div><p className="event-label">Where it began</p><h2>Our first gathering marked <em>a new chapter.</em></h2><p>City of Refuge officially began with worship, the Word and community in London. We are grateful for that beginning—and even more expectant about the people and stories still to come.</p><div className="button-row"><ButtonLink href="/about" tone="navy">Discover our story</ButtonLink><ButtonLink href="/gallery" tone="outline">See the gallery</ButtonLink></div></div></div></section>
</main></SiteFrame>; }
