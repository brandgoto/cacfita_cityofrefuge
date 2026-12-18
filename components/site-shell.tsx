"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Menu, X } from "lucide-react";
import { useState } from "react";
import { SocialBrandIcon } from "@/components/social-icons";
import { expectations, gatheringTimePending, site, socialLinks } from "@/lib/site-data";

const nav = [["Home", "/"], ["About", "/about"], ["Events", "/events"], ["Order of Service", "/order-of-service"], ["Gallery", "/gallery"], ["Visit", "/visit"], ["Connect", "/connect"]] as const;

export function ButtonLink({ href, children, tone = "gold", external = false }: { href: string; children: React.ReactNode; tone?: "gold" | "navy" | "outline" | "white"; external?: boolean }) {
  return <Link className={`button button-${tone}`} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}<ArrowRight aria-hidden="true" /></Link>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href === "/order-of-service" && pathname.startsWith(href + "/"));
  function handleMenuNavigate(href: string) {
    setOpen(false);
    if (pathname === href) window.scrollTo({ top: 0, behavior: "instant" });
  }
  return <header className="site-nav"><div className="nav-inner">
    <Link className="brand-lockup" href="/" aria-label="City of Refuge home" onNavigate={() => handleMenuNavigate("/")}><Image src="/cac-logo.png" alt="" width={357} height={298} priority /><span><small>CAC FITA London</small><strong>City of Refuge</strong></span></Link>
    <nav className="desktop-links" aria-label="Main navigation">{nav.map(([label, href]) => <Link className={isActive(href) ? "active" : ""} aria-current={isActive(href) ? "page" : undefined} key={href} href={href} onNavigate={() => handleMenuNavigate(href)}>{label}</Link>)}</nav>
    <ButtonLink href="/visit">Plan your visit</ButtonLink>
    <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
  </div>{open && <nav id="mobile-menu" className="mobile-links" aria-label="Mobile navigation">{nav.map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} onNavigate={() => handleMenuNavigate(href)}>{label}<ArrowRight /></Link>)}<ButtonLink href="/visit">Plan your visit</ButtonLink></nav>}</header>;
}

export function Footer() {
  const liveSocial = socialLinks.filter((item) => item.href !== "#");
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/cac-logo.png" alt="" width={357} height={298} />
          <div>
            <small>CAC FITA London</small>
            <strong>City of Refuge</strong>
            <p>London, Ontario, Canada</p>
          </div>
        </div>
        <div>
          <p className="footer-kicker">A place to grow</p>
          <p>A Christ-centred community for faith, prayer, worship, biblical teaching and life together.</p>
          {liveSocial.length > 0 && (
            <nav className="footer-social" aria-label="Social links">
              {liveSocial.map((item) => (
                <a
                  key={item.label}
                  className="footer-social-link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} (opens in a new tab)`}
                  title={item.label}
                >
                  <SocialBrandIcon label={item.label} />
                </a>
              ))}
            </nav>
          )}
        </div>
        <nav aria-label="Footer navigation">
          {nav.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href={site.parentUrl} target="_blank">Parent church</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 CAC FITA London City of Refuge</span>
        <span>{site.movement}</span>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const onVisit = pathname === "/visit";

  function handleStickyClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!onVisit) return;
    const target = document.getElementById("coming");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <Link
        className="mobile-sticky"
        href={onVisit ? "/visit#coming" : "/visit"}
        onClick={handleStickyClick}
        aria-label={onVisit ? "Tell us you’re coming" : "Plan your visit"}
      >
        <CalendarDays aria-hidden="true" />
        <span>{onVisit ? "Tell us you’re coming" : "Plan your visit"}</span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) { return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span />{children}</p>; }

export function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: React.ReactNode; copy?: string; light?: boolean }) {
  return <div className="section-heading"><div><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2></div>{copy && <p>{copy}</p>}</div>;
}

export function PageHero({ eyebrow, title, copy, image, children }: { eyebrow: string; title: React.ReactNode; copy: string; image: string; children?: React.ReactNode }) {
  return <section className="page-hero"><Image className="page-hero-image" src={image} alt="" fill priority sizes="100vw" /><div className="page-hero-overlay" /><div className="container page-hero-content"><Eyebrow light>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p>{children && <div className="button-row">{children}</div>}</div></section>;
}

export function ExpectationGrid() { return <div className="feature-grid">{expectations.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>; }

export function SocialLinks({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`social-links ${dark ? "social-links-dark" : ""}`}>
      {socialLinks.filter((item) => item.href !== "#").map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} (opens in a new tab)`}>
          <span>{item.label}</span>
          <small>{item.label === "WhatsApp" ? "Join the conversation" : "Follow us"}</small>
          <SocialBrandIcon label={item.label} />
        </a>
      ))}
    </div>
  );
}

export function EventSummary() {
  return (
    <div className="event-summary">
      <div className="event-theme">
        <small>December 2026</small>
        <h2>Gather with us</h2>
        <p>Everyone is welcome.</p>
      </div>
      <div className="event-times">
        {site.gatherings.map((gathering) => (
          <div key={gathering.id}>
            <span>{gathering.title}</span>
            <strong><time dateTime={gathering.isoDate}>{gathering.day}, {gathering.shortDate}</time></strong>
            <em>{gathering.time ?? gatheringTimePending}</em>
          </div>
        ))}
      </div>
      <div className="event-location">
        <small>Both events take place at</small>
        <strong>{site.venue}</strong>
        <span>{site.addressLines.join(" · ")}</span>
      </div>
    </div>
  );
}
