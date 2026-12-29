import type { Metadata } from "next";
import { BookOpen, Heart, Shirt, Users } from "lucide-react";
import { VisitInvitation } from "@/components/visit-invitation";
import { ButtonLink, SiteFrame } from "@/components/site-shell";
import { site, upcomingGatherings, weeklyServiceLabel } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description: `Visit CAC FITA London City of Refuge in ${site.city}. ${weeklyServiceLabel} at ${site.venue}. Plan your visit and get directions.`,
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Plan Your Visit | CAC FITA London City of Refuge",
    description: `${weeklyServiceLabel} in ${site.city}. Come worship, connect and grow with City of Refuge.`,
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
  <VisitInvitation mode="visit" gatherings={upcomingGatherings()} />

  <section className="section first-visit"><div className="container"><div className="event-feature-head"><div><p className="event-label">What to expect</p><h2>Come with confidence.<br /><em>There is room for you.</em></h2></div><p>No pressure and no need to have everything figured out. We want your first visit to feel easy.</p></div><div className="visit-question-grid">{expectations.map(({ icon: Icon, title, copy }) => <article key={title}><Icon /><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

  <section className="section visit-details"><div className="container">
    <div className="event-feature-head"><div><p className="event-label">Frequently asked questions</p><h2>Before your <em>first visit.</em></h2></div><p>We look forward to welcoming you to City of Refuge.</p></div>
    <div className="visit-question-grid">
      <article><h3>When do you meet?</h3><p>{weeklyServiceLabel} Eastern Time. See the upcoming service information above for any special arrangements.</p></article>
      <article><h3>Where do you meet?</h3><p>{site.venue}<br />{site.addressLines.join(", ")}.</p><a href={site.directionsUrl} className="underline" target="_blank" rel="noopener noreferrer">Get directions</a></article>
      <article><h3>Do I need to register?</h3><p>Everyone is welcome. Use the visit form if you’d like the team to help you plan your first Sunday.</p></article>
    </div>
  </div></section>

  <section className="visit-cta"><div className="container"><span>Ready to become part of the community?</span><h2>Join City of Refuge.</h2><p>Planning a visit is for your first Sunday. Joining through Pewly is for sharing your church information and becoming part of the community.</p><div className="button-row"><ButtonLink href={site.joinUrl} external>Join City of Refuge</ButtonLink><ButtonLink href="/connect" tone="white">Ask a question</ButtonLink></div></div></section>
</main></SiteFrame>; }
