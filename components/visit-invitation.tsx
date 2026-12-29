import Image from "next/image";
import { Suspense } from "react";
import { LeadForm } from "@/components/lead-form";
import { ButtonLink, Eyebrow } from "@/components/site-shell";
import { SocialBrandIcon } from "@/components/social-icons";
import { type Gathering, gatheringDateLabel, site, socialLinks, weeklyDay, weeklyTime } from "@/lib/site-data";
import { visitOptions } from "@/lib/enquiry";

export function VisitInvitation({ mode, gatherings }: { mode: "ads" | "visit"; gatherings: Gathering[] }) {
  const next = gatherings[0];
  const formId = mode === "ads" ? "interest" : "coming";

  return <section className={`outreach-hero ${mode === "ads" ? "outreach-hero-ads" : ""}`} id="details">
    <Image className="outreach-background" src={mode === "ads" ? "/ads-hero.png" : "/gallery/img-1770.jpg"} alt="" fill priority sizes="100vw" />
    <div className="outreach-shade" />
    <div className="container outreach-grid">
      <div className="outreach-copy">
        <Eyebrow light>{site.city}</Eyebrow>
        <h1>There’s a place for you <em>at City of Refuge.</em></h1>
        <p className="outreach-description">Looking for a church family in London, Ontario? Join us every Sunday for uplifting worship, biblical teaching, prayer and meaningful fellowship.</p>
        <p className="outreach-weekly">Every {weeklyDay} · {weeklyTime}</p>
        <address><strong>{site.venue}</strong><br />{site.addressLines.join(", ")}</address>
        <div className="button-row">
          <ButtonLink href={`#${formId}`}>Plan Your Visit</ButtonLink>
          <ButtonLink href={site.directionsUrl} tone="white" external>Get Directions</ButtonLink>
        </div>
        <p className="outreach-next"><strong>Next gathering</strong> · {next.title}<br /><time dateTime={next.isoDate}>{gatheringDateLabel(next)}</time> · {next.time}{next.directionsUrl !== site.directionsUrl && <><br />{next.venue} · {next.addressLines.join(", ")} · <a href={next.directionsUrl} className="underline" target="_blank" rel="noopener noreferrer">Directions to this service</a></>}</p>
        <nav className="footer-social outreach-social" aria-label="Official social media">
          {socialLinks.map(({ label, href }) => <a key={label} href={href} className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><SocialBrandIcon label={label} /></a>)}
        </nav>
      </div>
      <div className="form-panel outreach-form" id={formId}>
        <h2>Plan your visit</h2>
        <p>Share your details and we’ll help make your first Sunday easy.</p>
        <Suspense fallback={<p>Loading form…</p>}><LeadForm mode={mode} dayOptions={visitOptions(gatherings)} /></Suspense>
      </div>
    </div>
  </section>;
}
