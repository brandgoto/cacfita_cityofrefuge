import records from "@/content/service-programmes.json";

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
export const publishedProgrammes = programmes.filter(({ status }) => status === "published");

const torontoCalendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit",
});

export function programmeSunday(now = new Date()) {
  const parts = torontoCalendar.formatToParts(now);
  const part = (key: string) => Number(parts.find(({ type }) => type === key)?.value);
  const date = new Date(Date.UTC(part("year"), part("month") - 1, part("day")));
  date.setUTCDate(date.getUTCDate() + (7 - date.getUTCDay()) % 7);
  return date.toISOString().slice(0, 10);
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
  const sunday = programmeSunday(now);
  const latestPast = publishedProgrammes.filter(({ date }) => date < sunday)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  return { current: findProgramme(sunday), latestPast };
}
