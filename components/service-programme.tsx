import Image from "next/image";
import Link from "next/link";
import { SiteFrame, Eyebrow } from "@/components/site-shell";
import { ServiceReader, ShareProgramme } from "@/components/service-reader";
import { type Gathering } from "@/lib/site-data";
import { formatServiceDate, type ServiceProgramme } from "@/lib/service-programmes";

export function ProgrammeScreen({ programme, latestPast, gathering, archive = false }: {
  programme?: ServiceProgramme;
  latestPast?: ServiceProgramme;
  archive?: boolean;
  gathering?: Gathering;
}) {
  const serviceDate = programme?.date ?? gathering?.isoDate;
  return (
    <SiteFrame>
      <main className="programme">
        <header className="programme-masthead">
          <div className="container programme-width">
            <Image src="/cac-logo.png" alt="Christ Apostolic Church crest" width={357} height={298} priority />
            <p className="programme-church">Christ Apostolic Church (First in the Americas)<br />City of Refuge, London, Ontario, Canada</p>
            <Eyebrow light>{archive ? "Programme archive" : "Worship with us"}</Eyebrow>
            <h1>Sunday Service <span>Order of Service</span></h1>
            {serviceDate && <p className="programme-date">
              <time dateTime={serviceDate}>{formatServiceDate(serviceDate)}</time> · {programme?.time ?? gathering?.time}
            </p>}
            <p className="programme-signature">Rooted in Faith Together.</p>
          </div>
        </header>
        <div className="container programme-width programme-body">
          {archive && <Link className="programme-back" href="/order-of-service">View the weekly programme</Link>}
          {programme ? (
            <>
              <section className="programme-intro" aria-label="Service details">
                {programme.title && <h2>{programme.title}</h2>}
                {programme.theme && <p className="programme-theme"><strong>Theme</strong> · {programme.theme}</p>}
                {programme.themeScripture && <p>{programme.themeScripture}</p>}
                {programme.ministers && programme.ministers.length > 0 && (
                  <div className="programme-ministers">
                    <h3>Worshipping with us</h3>
                    <ul>{programme.ministers.map(({ name, title }) => <li key={name}><strong>{name}</strong><span>{title}</span></li>)}</ul>
                  </div>
                )}
                <address><strong>{programme.venue[0]}</strong>{programme.venue.slice(1).map((line) => <span key={line}>{line}</span>)}</address>
                {programme.scriptureReading && <p><strong>Scripture reading</strong> · {programme.scriptureReading}</p>}
              </section>
              <ServiceReader items={programme.items} />
              {programme.watchword && <section className="programme-announcements" aria-label="Watchword">
                <h2>Watchword</h2>
                <blockquote className="programme-watchword">
                  <p>“{programme.watchword.text}”</p>
                  <footer>{programme.watchword.reference}</footer>
                </blockquote>
              </section>}
              {programme.announcements && programme.announcements.length > 0 && <section className="programme-announcements">
                <h2>Announcements</h2>
                <ul>{programme.announcements.map((text) => <li key={text}>{text}</li>)}</ul>
              </section>}
            </>
          ) : (
            <section className="programme-empty">
              <h2>The next order of service will be available soon.</h2>
              {gathering && <p>{gathering.title} · {gathering.venue}<br />{gathering.addressLines.join(", ")}</p>}
              {latestPast && <p><Link href={`/order-of-service/${latestPast.date}`}>View the programme for {formatServiceDate(latestPast.date)}</Link></p>}
              <ShareProgramme />
            </section>
          )}
        </div>
      </main>
    </SiteFrame>
  );
}
