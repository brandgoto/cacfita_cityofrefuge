import { site, socialLinks, weeklyDay, weeklyServiceLabel, serviceDateTime, type Gathering } from "@/lib/site-data";

function postalAddress(location: typeof site.service.location) {
  return {
    "@type": "PostalAddress",
    streetAddress: location.street,
    addressLocality: location.city,
    addressRegion: location.province,
    postalCode: location.postalCode,
    addressCountry: "CA",
  };
}

export function GatheringJsonLd({ gathering }: { gathering: Gathering }) {
  if (!gathering.theme && !gathering.artwork) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: gathering.promotionTitle ?? gathering.title,
    description: gathering.description ?? gathering.theme ?? gathering.title,
    startDate: serviceDateTime(gathering.isoDate, gathering.localTime),
    ...(gathering.endTime ? { endDate: serviceDateTime(gathering.isoDate, gathering.endTime) } : {}),
    ...(gathering.artwork ? { image: `${site.domain}${gathering.artwork.src}` } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: gathering.venue, address: postalAddress(gathering.location) },
    organizer: { "@id": `${site.domain}/#organization` },
    url: `${site.domain}/events#${gathering.id}`,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }} />;
}

export function SiteJsonLd() {
  const sameAs = socialLinks.map((item) => item.href).filter((href) => href.startsWith("http"));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.domain}/#organization`,
        name: site.name,
        alternateName: [site.shortName, "CAC FITA London"],
        url: site.domain,
        logo: {
          "@type": "ImageObject",
          url: `${site.domain}/cac-logo.png`,
          width: 357,
          height: 298,
        },
        image: `${site.domain}/homepage-hero.png`,
        parentOrganization: {
          "@type": "Organization",
          name: site.parent,
          url: site.parentUrl,
        },
        sameAs,
      },
      {
        "@type": "Church",
        "@id": `${site.domain}/#church`,
        name: site.name,
        alternateName: site.shortName,
        url: site.domain,
        description:
          `A Christ-centred church community in ${site.city}. ${weeklyServiceLabel} at ${site.venue}.`,
        image: `${site.domain}/homepage-hero.png`,
        logo: `${site.domain}/cac-logo.png`,
        address: postalAddress(site.service.location),
        containedInPlace: { "@type": "Place", name: site.venue, address: postalAddress(site.service.location) },
        event: { "@id": `${site.domain}/#sunday-service` },
        sameAs,
        areaServed: {
          "@type": "City",
          name: "London",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Ontario",
          },
        },
      },
      {
        "@type": "Event",
        "@id": `${site.domain}/#sunday-service`,
        name: site.service.title,
        description: `${weeklyServiceLabel} in ${site.city}.`,
        eventSchedule: {
          "@type": "Schedule",
          startDate: site.service.startDate,
          startTime: `${site.service.time}:00`,
          repeatFrequency: "P1W",
          byDay: `https://schema.org/${weeklyDay}`,
          scheduleTimezone: site.service.timezone,
        },
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: site.venue, address: postalAddress(site.service.location) },
        organizer: { "@id": `${site.domain}/#organization` },
        url: `${site.domain}/events`,
      },
      {
        "@type": "WebSite",
        "@id": `${site.domain}/#website`,
        url: site.domain,
        name: site.name,
        description:
          `Official website for CAC FITA London City of Refuge in ${site.city}. ${weeklyServiceLabel}.`,
        publisher: { "@id": `${site.domain}/#organization` },
        inLanguage: "en-CA",
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
