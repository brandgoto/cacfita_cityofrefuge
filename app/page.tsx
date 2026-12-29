import type { Metadata } from "next";
import Image from "next/image";
import { GatheringJsonLd } from "@/components/json-ld";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";
import { ButtonLink, EventSummary, ExpectationGrid, Eyebrow, SectionHeading, SiteFrame, SocialLinks } from "@/components/site-shell";
import { gatheringDateLabel, site, upcomingGatherings, weeklyServiceLabel } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const [next] = upcomingGatherings();
  if (!next.theme && !next.description && !next.artwork) return {};
  const title = next.promotionTitle ?? next.title;
  const description = `${next.theme ?? ""} ${gatheringDateLabel(next)} · ${next.time}. ${next.venue}, ${next.addressLines.join(", ")}.`.trim();
  const images = next.artwork ? [{ url: next.artwork.src, alt: next.artwork.alt, width: next.artwork.width, height: next.artwork.height }] : undefined;
  return { title, description, openGraph: { title, description, url: "/", images }, twitter: { card: "summary_large_image", title, description, images } };
}

export default function HomePage() {
  const [nextGathering] = upcomingGatherings();
  const promoted = nextGathering.artwork || nextGathering.theme || nextGathering.description;
  return <SiteFrame><main>
    {promoted && <GatheringJsonLd gathering={nextGathering} />}
    {promoted ? (
      <section className="featured-gathering">
        <div className={nextGathering.artwork ? "container featured-gathering-grid" : "container featured-gathering-copy-only"}>
          <div className="featured-gathering-copy">
            <Eyebrow light>{site.movement}</Eyebrow>
            <h1>{nextGathering.promotionTitle ?? nextGathering.title}</h1>
            {nextGathering.theme && <p className="featured-gathering-theme">{nextGathering.theme}</p>}
            {nextGathering.description && <p className="hero-copy">{nextGathering.description}</p>}
            <p className="featured-gathering-date"><time dateTime={nextGathering.isoDate}>{gatheringDateLabel(nextGathering)}</time> · {nextGathering.time}</p>
            <p className="featured-gathering-address"><strong>{nextGathering.venue}</strong><br />{nextGathering.addressLines.join(", ")}</p>
            <div className="button-row"><ButtonLink href="/visit#coming">Plan Your Visit</ButtonLink><ButtonLink href={nextGathering.directionsUrl} tone="white" external>Get Directions</ButtonLink></div>
          </div>
          {nextGathering.artwork && <Image className="featured-flyer" src={nextGathering.artwork.src} alt={nextGathering.artwork.alt} width={nextGathering.artwork.width} height={nextGathering.artwork.height} sizes="(max-width: 680px) 100vw, 45vw" priority />}
        </div>
      </section>
    ) : <section className="home-hero">
      <Image className="home-hero-image" src="/gallery/dec13-prayer-and-keys.webp" alt="A minister leads prayer beside a keyboard player at City of Refuge" fill priority sizes="100vw" />
      <div className="home-hero-shade" />
      <div className="container home-hero-content">
        <Eyebrow light>Rooted in Faith Together</Eyebrow>
        <h1 className="home-hero-statement">A place to worship.<br /><span>A place to grow.</span><br />A place to belong.</h1>
        <p className="hero-copy">Welcome to CAC FITA London City of Refuge — a Christ-centred church community in London, Ontario, Canada, growing together in faith, fellowship and purpose.</p>
        <p className="hero-weekly">{weeklyServiceLabel}<br /><span>{site.venue} · {site.city}</span></p>
        <div className="button-row"><ButtonLink href="/visit">Plan your visit</ButtonLink><ButtonLink href={site.directionsUrl} tone="white" external>Get Directions</ButtonLink></div>
      </div>
      <a className="hero-scroll" href="#welcome"><ArrowDown />Discover City of Refuge</a>
    </section>}

    <section className="event-ribbon" aria-label="Next in-person gathering"><div className="container event-ribbon-grid">
      <div><CalendarDays /><span><small>{weeklyServiceLabel}</small><strong>Next gathering · {gatheringDateLabel(nextGathering)} · {nextGathering.time}</strong></span></div>
      <div><MapPin /><span><small>{site.city}</small><strong>{nextGathering.venue}</strong></span></div>
      <ButtonLink href="/visit" tone="outline">Plan your visit</ButtonLink>
    </div></section>

    <section className="worship-cta" aria-labelledby="worship-cta-title">
      <div className="container">
        <div><h2 id="worship-cta-title">Worship With Us</h2><p>Follow this Sunday’s programme, hymns and scripture.</p></div>
        <ButtonLink href="/order-of-service" tone="navy">View Order of Service</ButtonLink>
      </div>
    </section>

    <section className="section welcome-section" id="welcome"><div className="container split-layout">
      <div className="portrait-media real-photo"><Image src="/gallery/dec13-sunday-2357.webp" alt="People seated together during the December 13 Sunday service" fill sizes="(max-width: 980px) 100vw, 45vw" /><span>Faith · People · Families · Community</span></div>
      <div className="prose-block"><Eyebrow>Welcome home</Eyebrow><h2>A church family for <em>London.</em></h2><p className="large-copy">CAC FITA London City of Refuge is a place to meet Jesus, build genuine relationships and grow in faith—whatever your story or stage of life.</p><p>Our church community is active and growing. The Word of God is lived, prayer is central, worship is wholehearted and every generation is invited to belong.</p><div className="button-row"><ButtonLink href="/about" tone="navy">Our story</ButtonLink><ButtonLink href={site.joinUrl} tone="outline" external>Join City of Refuge</ButtonLink></div></div>
    </div></section>

    <section className="section launch-section"><div className="container">
      <SectionHeading eyebrow="Gather with us" title={<>Worship with us <em>every Sunday.</em></>} copy="Come for worship, biblical teaching, prayer and meaningful fellowship in London, Ontario, Canada." />
      <EventSummary gathering={nextGathering} />
      <div className="section-actions"><ButtonLink href="/visit">Plan your visit</ButtonLink><ButtonLink href="/events#upcoming" tone="outline">Upcoming services</ButtonLink></div>
    </div></section>

    <section className="community-proof"><div className="container community-proof-grid">
      <div className="community-proof-copy"><Eyebrow light>Our church family</Eyebrow><h2>A real community,<br /><em>growing together.</em></h2><p>We are building a Christ-centred church community in London, Ontario, Canada, where genuine relationships, spiritual growth and purpose thrive.</p><div className="button-row"><ButtonLink href="/visit">Come worship with us</ButtonLink><ButtonLink href="/gallery" tone="white">View gallery</ButtonLink></div></div>
      <div className="community-proof-image"><Image src="/gallery/dec13-sunday-2356.webp" alt="People seated together during worship, including an adult holding a child" fill sizes="(max-width: 980px) 100vw, 55vw" /></div>
    </div></section>

    <section className="movement-section"><div className="container movement-grid">
      <div className="movement-copy"><Eyebrow light>Our movement</Eyebrow><p className="movement-script">Rooted in Faith</p><h2>Together.</h2><p>Grounded in Christ, strengthened through prayer and growing side by side as one church family.</p><ButtonLink href="/about" tone="white">What we believe</ButtonLink></div>
      <div className="movement-media"><Image src="/musicians.jpg" alt="Worship musicians rehearsing for a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
    </div></section>

    <section className="section expectations-section"><div className="container"><SectionHeading eyebrow="What you’ll find here" title={<>Come as you are.<br /><em>There is room for you.</em></>} copy="A thoughtful, joyful church experience centred on Jesus and shaped around real life." /><ExpectationGrid /><div className="center-action"><ButtonLink href="/visit" tone="navy">Your first Sunday</ButtonLink></div></div></section>

    <section className="section connect-strip"><div className="container connect-grid"><div><Eyebrow light>Stay connected</Eyebrow><h2>Life together starts with <em>hello.</em></h2><p>Plan a visit, become part of the community, or follow the journey as City of Refuge grows.</p><div className="button-row"><ButtonLink href="/connect">Connect with us</ButtonLink><ButtonLink href={site.joinUrl} tone="white" external>Join our community</ButtonLink></div></div><SocialLinks dark /></div></section>

    <section className="parent-band"><div className="container parent-band-inner"><Image src="/cac-logo.png" alt="Christ Apostolic Church logo" width={357} height={298} /><div><Eyebrow>Our family</Eyebrow><h2>Christ Apostolic Church<br /><em>First in the Americas.</em></h2><p>CAC FITA London City of Refuge is part of a wider Christ-centred church family serving communities across the Americas.</p></div><ButtonLink href={site.parentUrl} tone="outline" external>Visit parent church</ButtonLink></div></section>
  </main></SiteFrame>;
}
