import type { Metadata } from "next";
import Image from "next/image";
import { GatheringJsonLd } from "@/components/json-ld";
import Link from "next/link";
import { ButtonLink, PageHero, SiteFrame } from "@/components/site-shell";
import { archivedGatherings, gatheringDateLabel, site, upcomingGatherings, weeklyServiceLabel } from "@/lib/site-data";
import { findProgramme } from "@/lib/service-programmes";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events & Gatherings",
  description: `Join City of Refuge in ${site.city}. Worship with us ${weeklyServiceLabel.toLowerCase()} and explore upcoming services.`,
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events & Gatherings | CAC FITA London City of Refuge",
    description: `${weeklyServiceLabel} in ${site.city}. Discover our upcoming worship services.`,
    url: "/events",
    images: [{ url: "/gallery/fullsizerender-2.jpg", alt: "Gather with City of Refuge in London" }],
  },
};

export default function EventsPage() {
  const now = new Date();
  const upcoming = upcomingGatherings(now);
  const archived = archivedGatherings(now);
  return <SiteFrame><main>
    {upcoming.map((gathering) => <GatheringJsonLd key={gathering.id} gathering={gathering} />)}
    <PageHero eyebrow={weeklyServiceLabel} title={<>Faith grows<br /><em>in community.</em></>} copy={`Discover what’s happening at City of Refuge and make plans to worship with us in ${site.city}.`} image="/gallery/fullsizerender-2.jpg"><ButtonLink href="#upcoming">Upcoming gatherings</ButtonLink><ButtonLink href="/visit#coming" tone="white">Plan Your Visit</ButtonLink></PageHero>

    <section className="section" id="upcoming">
      <div className="container">
        <div className="event-feature-head">
          <div><p className="event-label">{weeklyServiceLabel}</p><h2>Upcoming <em>services.</em></h2></div>
          <p>Our regular meeting location is {site.venue}, {site.addressLines.join(", ")}.</p>
        </div>
        <div className="service-schedule-list">
          {upcoming.map((gathering) => (
            <article key={gathering.id} id={gathering.id} className={gathering.artwork ? "schedule-event schedule-event-featured" : "schedule-event"}>
              <div>
                <p className="event-label"><time dateTime={gathering.isoDate}>{gatheringDateLabel(gathering)}</time> · {gathering.time}</p>
                <h3>{gathering.title}</h3>
                {gathering.theme && <p><strong>{gathering.theme}</strong></p>}
                {gathering.description && <p>{gathering.description}</p>}
                <p>{gathering.venue}<br />{gathering.addressLines.join(", ")}</p>
                <div className="button-row"><ButtonLink href="/visit#coming" tone="navy">Plan Your Visit</ButtonLink><ButtonLink href={gathering.directionsUrl} tone="outline" external>Directions</ButtonLink></div>
                {findProgramme(gathering.isoDate) && <Link className="underline" href={`/order-of-service/${gathering.isoDate}`}>Order of service</Link>}
              </div>
              {gathering.artwork && <Image src={gathering.artwork.src} alt={gathering.artwork.alt} width={gathering.artwork.width} height={gathering.artwork.height} sizes="(max-width: 680px) 100vw, 300px" />}
            </article>
          ))}
        </div>
      </div>
    </section>

    {archived.length > 0 && <section className="section gathering-recap" id="past-events">
      <div className="container">
        <div className="event-feature-head"><div><p className="event-label">Archive</p><h2>Previous <em>gatherings.</em></h2></div><p>Look back on recent services and past special events at City of Refuge.</p></div>
        <div className="visit-question-grid">
          {archived.map((event) => <article id={event.id} key={event.id}><p className="event-label"><time dateTime={event.isoDate}>{gatheringDateLabel(event)}</time></p><h3>{event.title}</h3>{event.theme && <p>{event.theme}</p>}{findProgramme(event.isoDate) && <Link className="underline" href={`/order-of-service/${event.isoDate}`}>View programme</Link>}</article>)}
        </div>
        <div className="section-actions"><ButtonLink href="/gallery" tone="navy">View Gallery</ButtonLink></div>
      </div>
    </section>}
  </main></SiteFrame>;
}
