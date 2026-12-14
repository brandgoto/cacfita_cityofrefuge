import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";
import { ButtonLink, EventSummary, ExpectationGrid, Eyebrow, SectionHeading, SiteFrame, SocialLinks } from "@/components/site-shell";
import { galleryHighlights } from "@/lib/gallery-data";
import { nextGathering, site } from "@/lib/site-data";

export default function HomePage() {
  return <SiteFrame><main>
    <section className="home-hero">
      <Image className="home-hero-image" src="/gallery/dec13-prayer-and-keys.webp" alt="A minister leads prayer beside a keyboard player at City of Refuge" fill priority sizes="100vw" />
      <div className="home-hero-shade" />
      <div className="container home-hero-content">
        <Eyebrow light>Rooted in Faith Together</Eyebrow>
        <h1 className="home-hero-statement">A place to worship.<br /><span>A place to grow.</span><br />A place to belong.</h1>
        <p className="hero-copy">Welcome to CAC FITA London City of Refuge — a Christ-centred church community in London, Ontario, growing together in faith, fellowship and purpose.</p>
        <div className="button-row"><ButtonLink href="/visit">Plan your visit</ButtonLink><ButtonLink href={site.joinUrl} tone="white" external>Join our community</ButtonLink></div>
      </div>
      <a className="hero-scroll" href="#welcome"><ArrowDown />Discover City of Refuge</a>
    </section>

    <section className="event-ribbon" aria-label="Next in-person gathering"><div className="container event-ribbon-grid">
      <div><CalendarDays /><span><small>Our next in-person gathering</small><strong>{nextGathering.day}, {nextGathering.date} · {nextGathering.time}</strong></span></div>
      <div><MapPin /><span><small>London, Ontario</small><strong>{site.venue}</strong></span></div>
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
      <SectionHeading eyebrow="Gather with us" title={<>December at <em>City of Refuge.</em></>} copy="Join us for a Special Sunday Service and come celebrate Christmas with carols and a community food giveaway." />
      <EventSummary />
      <div className="section-actions"><ButtonLink href="/visit">Plan your visit</ButtonLink><ButtonLink href="/events#christmas-carol" tone="outline">Christmas Carol details</ButtonLink></div>
    </div></section>

    <section className="community-proof"><div className="container community-proof-grid">
      <div className="community-proof-copy"><Eyebrow light>We’ve begun</Eyebrow><h2>A real community,<br /><em>growing together.</em></h2><p>Our first gathering marked the beginning of a new church community here in London. Now we are continuing to build a place centred on Christ, genuine relationships, spiritual growth and purpose.</p><ButtonLink href="/visit">Come worship with us</ButtonLink></div>
      <div className="community-proof-image"><Image src="/community-gathering.jpg" alt="People attending a City of Refuge gathering in London" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
    </div></section>

    <section className="movement-section"><div className="container movement-grid">
      <div className="movement-copy"><Eyebrow light>Our movement</Eyebrow><p className="movement-script">Rooted in Faith</p><h2>Together.</h2><p>Grounded in Christ, strengthened through prayer and growing side by side as one church family.</p><ButtonLink href="/about" tone="white">What we believe</ButtonLink></div>
      <div className="movement-media"><Image src="/musicians.jpg" alt="Worship musicians rehearsing for a City of Refuge gathering" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
    </div></section>

    <section className="section home-gallery-tease"><div className="container">
      <SectionHeading eyebrow="December 13 · Special Sunday" title={<>A Sunday <em>together.</em></>} copy="Prayer, music and moments of fellowship from A Special Sunday in His Presence." />
      <div className="home-gallery-strip">
        {galleryHighlights.map((photo) => (
          <Link key={photo.src} href="/gallery#special-sunday" aria-label={`View gallery: ${photo.caption}`}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 680px) 50vw, (max-width: 980px) 33vw, 17vw" />
          </Link>
        ))}
      </div>
      <div className="center-action"><ButtonLink href="/gallery#special-sunday" tone="navy">See the Special Sunday gallery</ButtonLink></div>
    </div></section>

    <section className="section expectations-section"><div className="container"><SectionHeading eyebrow="What you’ll find here" title={<>Come as you are.<br /><em>There is room for you.</em></>} copy="A thoughtful, joyful church experience centred on Jesus and shaped around real life." /><ExpectationGrid /><div className="center-action"><ButtonLink href="/visit" tone="navy">Your first Sunday</ButtonLink></div></div></section>

    <section className="section connect-strip"><div className="container connect-grid"><div><Eyebrow light>Stay connected</Eyebrow><h2>Life together starts with <em>hello.</em></h2><p>Plan a visit, become part of the community, or follow the journey as City of Refuge grows.</p><div className="button-row"><ButtonLink href="/connect">Connect with us</ButtonLink><ButtonLink href={site.joinUrl} tone="white" external>Join our community</ButtonLink></div></div><SocialLinks dark /></div></section>

    <section className="parent-band"><div className="container parent-band-inner"><Image src="/cac-logo.png" alt="Christ Apostolic Church logo" width={357} height={298} /><div><Eyebrow>Our family</Eyebrow><h2>Christ Apostolic Church<br /><em>First in the Americas.</em></h2><p>CAC FITA London City of Refuge is part of a wider Christ-centred church family serving communities across the Americas.</p></div><ButtonLink href={site.parentUrl} tone="outline" external>Visit parent church</ButtonLink></div></section>
  </main></SiteFrame>;
}
