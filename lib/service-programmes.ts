import records from "@/content/service-programmes.json";
import { gatheringOn, upcomingGatherings, site } from "@/lib/site-data";

export type ProgrammeItem = {
  id: string;
  title: string;
  note?: string;
  hymn?: {
    number?: number;
    book?: string;
    title: string;
    meter?: string;
    reference?: string;
    scripture?: string;
    sections: { label: string; lines: string[] }[];
    amen?: string;
  };
  watchword?: { reference: string; text: string };
};

export type ServiceProgramme = {
  date: string;
  time: string;
  status?: "draft" | "published";
  title?: string;
  theme?: string;
  themeScripture?: string;
  scriptureReading?: string;
  venue: string[];
  ministers?: { name: string; title: string }[];
  items: ProgrammeItem[];
  watchword?: ProgrammeItem["watchword"];
  announcements?: string[];
};

const programmes = records as ServiceProgramme[];
export const publishedProgrammes = programmes.filter(({ status }) => status === "published").map((programme) => {
  const gathering = programme.date >= site.service.startDate ? gatheringOn(programme.date) : undefined;
  return gathering ? { ...programme, time: gathering.time, venue: [gathering.venue, ...gathering.addressLines] } : programme;
});

export function programmeSunday(now = new Date()) {
  return upcomingGatherings(now, 1)[0].isoDate;
}

export function formatServiceDate(date: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function findProgramme(date: string) {
  return publishedProgrammes.find((programme) => programme.date === date);
}

export function weeklyProgramme(now = new Date()) {
  const gathering = upcomingGatherings(now, 1)[0];
  const sunday = gathering.isoDate;
  const latestPast = publishedProgrammes.filter(({ date }) => date < sunday)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  return { current: findProgramme(sunday), latestPast, gathering };
}
