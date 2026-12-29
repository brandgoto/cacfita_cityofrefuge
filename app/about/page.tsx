import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, Church, HeartHandshake, Sparkles } from "lucide-react";
import { ButtonLink, Eyebrow, PageHero, SiteFrame } from "@/components/site-shell";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Our Church",
  description: "Learn the story, beliefs and vision of CAC FITA London City of Refuge — a Christ-centred church family in London, Ontario, Canada, rooted in faith, prayer and community.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About CAC FITA London City of Refuge",
    description: "Discover the heart and vision of City of Refuge, a Christ-centred church community in London, Ontario, Canada.",
    url: "/about",
    images: [{ url: "/gallery/img-1769.jpg", alt: "Faith for every generation at City of Refuge" }],
  },
};

export default function AboutPage() { return <SiteFrame><main>
  <PageHero eyebrow="Our story" title={<>A city needs<br /><em>a refuge.</em></>} copy="We are a growing Christ-centred church community in London, Ontario, Canada, creating space for people to meet Jesus and become family." image="/gallery/img-1769.jpg"><ButtonLink href="/visit">Come and see</ButtonLink><ButtonLink href="/gallery" tone="white">View gallery</ButtonLink></PageHero>
  <section className="section about-story"><div className="container split-layout"><div className="prose-block"><Eyebrow>Why City of Refuge</Eyebrow><h2>Faith for real life.<br /><em>Family for the journey.</em></h2><p className="large-copy">City of Refuge exists to be a spiritual home where people can encounter Christ, grow in the Word and build meaningful community.</p><p>We believe church is more than a weekly gathering. It is a people rooted in Jesus, formed through prayer, equipped for purpose and committed to loving one another and the city around us.</p></div><div className="values-stack"><article><BookOpen /><div><h3>Rooted in Scripture</h3><p>The Bible shapes our faith, our choices and the way we serve.</p></div></article><article><Sparkles /><div><h3>Alive in Worship</h3><p>We make room to honour God wholeheartedly and respond authentically.</p></div></article><article><HeartHandshake /><div><h3>Known in Community</h3><p>We grow best when we are connected, cared for and walking together.</p></div></article><article><Church /><div><h3>Sent with Purpose</h3><p>Our faith moves outward in service, generosity and hope for London.</p></div></article></div></div></section>
  <section className="belief-gallery"><div className="gallery-card"><Image src="/gallery/dec13-keyboard-in-worship.webp" alt="A keyboard player accompanying worship at City of Refuge" fill sizes="(max-width: 680px) 100vw, 50vw" /><span>Worship</span></div><div className="gallery-card"><Image src="/gallery/dec13-quiet-embrace.webp" alt="An adult holds a sleeping child during the gathering" fill sizes="(max-width: 680px) 100vw, 50vw" /><span>Community</span></div></section>
  <section className="section movement-about"><div className="container"><Eyebrow light>Our movement</Eyebrow><div className="movement-about-grid"><h2>Rooted in Faith<br /><em>Together.</em></h2><div><p className="large-copy">This is our enduring posture, not the theme of a single event.</p><p>Rooted in Christ means staying grounded when life shifts. Together means no one has to grow alone. As we build City of Refuge, this movement will shape our worship, discipleship, relationships and service.</p><ButtonLink href="/connect">Grow with us</ButtonLink></div></div></div></section>
  <section className="section parent-story"><div className="container parent-story-grid"><Image src="/cac-logo.png" alt="Christ Apostolic Church logo" width={357} height={298} /><div><Eyebrow>Our wider family</Eyebrow><h2>{site.parent}</h2><p>CAC FITA London City of Refuge is part of Christ Apostolic Church First in the Americas—a church family committed to the gospel, prayer, holiness and the transforming work of the Holy Spirit.</p><ButtonLink href={site.parentUrl} tone="navy" external>Visit parent church</ButtonLink></div></div></section>
</main></SiteFrame>; }
