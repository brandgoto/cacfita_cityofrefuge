export type ServiceLocation = {
  venue: string;
  room: string;
  street: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
};

type ServiceOverride = {
  recurringDate: string;
  date?: string;
  title: string;
  promotionTitle?: string;
  time?: string;
  endTime?: string;
  location?: Partial<ServiceLocation>;
  theme?: string;
  description?: string;
  artwork?: { src: string; alt: string; width: number; height: number };
  id: string;
};

export const serviceSchedule = {
  dayOfWeek: 0,
  time: "11:00",
  timezone: "America/Toronto",
  startDate: "2027-01-03",
  title: "Sunday Worship Service",
  location: {
    venue: "Courtyard by Marriott London",
    room: "Exeter Room",
    street: "864 Exeter Road",
    city: "London",
    province: "Ontario",
    country: "Canada",
    postalCode: "N6E 1L5",
  },
  // Each override replaces its recurring date, including when it is moved to another date.
  // Optional endTime uses local 24-hour time. Without a confirmed end time, the gathering
  // remains scheduled through its Toronto calendar day.
  overrides: [
    { recurringDate: "2026-12-13", id: "special-sunday", title: "Special Sunday Service" },
    { recurringDate: "2026-12-20", id: "christmas-carol", title: "Christmas Carol & Community Food Giveaway", time: "10:00", theme: "When Heaven Came Down to Earth" },
    { recurringDate: "2026-12-27", id: "year-end-service", title: "Sunday Worship Service", time: "10:00" },
    {
      recurringDate: "2027-01-03",
      id: "thanksgiving-service",
      title: "Thanksgiving Service",
      promotionTitle: "2027 Thanksgiving Service",
      theme: "A new year. A grateful heart. A faithful God.",
      description: "Join us for our first Sunday service of 2027 as we celebrate God’s faithfulness and begin the year in His presence.",
      artwork: {
        src: "/events/2027-thanksgiving-service.webp",
        alt: "2027 Thanksgiving Service flyer — Sunday, January 3 at 11:00 AM, Courtyard by Marriott London, Exeter Room",
        width: 1080,
        height: 1350,
      },
    },
  ] as ServiceOverride[],
};

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/cacfitacityofrefuge/" },
  { label: "TikTok", href: "https://www.tiktok.com/@cacfitacityofrefuge" },
  { label: "WhatsApp", href: "https://chat.whatsapp.com/LBfCDh5L0mr4UTf0PEsUAq" },
] as const;

export function venueName(location: ServiceLocation) {
  return location.room ? `${location.venue} — ${location.room}` : location.venue;
}

export function addressLines(location: ServiceLocation) {
  return [location.street, `${location.city}, ${location.province}, ${location.country} ${location.postalCode}`];
}

export function directionsUrl(location: ServiceLocation) {
  const destination = [location.venue, location.street, location.city, location.province, location.postalCode, location.country].join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export const site = {
  name: "CAC FITA London City of Refuge",
  shortName: "City of Refuge",
  city: [serviceSchedule.location.city, serviceSchedule.location.province, serviceSchedule.location.country].join(", "),
  domain: "https://cacfitacityofrefuge.ca",
  parent: "Christ Apostolic Church — First in the Americas",
  parentUrl: "https://cacfirstintheamericas.org/",
  movement: "Rooted in Faith Together.",
  joinUrl: "https://cityofrefuge.pewly.app/join",
  service: serviceSchedule,
  socials: socialLinks,
  venue: venueName(serviceSchedule.location),
  addressLines: addressLines(serviceSchedule.location),
  directionsUrl: directionsUrl(serviceSchedule.location),
} as const;

const dateFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
const shortDateFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", month: "long", day: "numeric" });
const weekdayFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", weekday: "long" });
const timezoneOffset = new Intl.DateTimeFormat("en-CA", { timeZone: serviceSchedule.timezone, timeZoneName: "longOffset" });
const localFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: serviceSchedule.timezone, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function dateOnly(iso: string) {
  return new Date(`${iso}T00:00:00Z`);
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

export const weeklyDay = weekdayFormatter.format(new Date(Date.UTC(2027, 0, 3 + serviceSchedule.dayOfWeek)));
export const weeklyTime = formatTime(serviceSchedule.time);
export const weeklyServiceLabel = `Every ${weeklyDay} at ${weeklyTime}`;

function localCalendar(now: Date) {
  const parts = Object.fromEntries(localFormatter.formatToParts(now).map(({ type, value }) => [type, value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

export function gatheringOn(isoDate: string, overrides: ServiceOverride[] = serviceSchedule.overrides) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return undefined;
  const date = dateOnly(isoDate);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) return undefined;
  const override = overrides.find((item) => (item.date ?? item.recurringDate) === isoDate);
  const isRecurring = isoDate >= serviceSchedule.startDate && date.getUTCDay() === serviceSchedule.dayOfWeek;
  if (!override && (!isRecurring || overrides.some((item) => item.recurringDate === isoDate))) return undefined;

  const location = { ...serviceSchedule.location, ...override?.location };
  const localTime = override?.time ?? serviceSchedule.time;
  return {
    id: override?.id ?? `sunday-${isoDate}`,
    isoDate,
    title: override?.title ?? serviceSchedule.title,
    promotionTitle: override?.promotionTitle,
    day: weekdayFormatter.format(date),
    date: dateFormatter.format(date),
    shortDate: shortDateFormatter.format(date),
    time: formatTime(localTime),
    localTime,
    endTime: override?.endTime,
    location,
    venue: venueName(location),
    addressLines: addressLines(location),
    directionsUrl: directionsUrl(location),
    theme: override?.theme,
    description: override?.description,
    artwork: override?.artwork,
  };
}

export type Gathering = NonNullable<ReturnType<typeof gatheringOn>>;

function isUpcoming(gathering: Gathering, local: ReturnType<typeof localCalendar>) {
  return gathering.isoDate > local.date ||
    (gathering.isoDate === local.date && (!gathering.endTime || local.time < gathering.endTime));
}

export function upcomingGatherings(now = new Date(), count = 5, overrides: ServiceOverride[] = serviceSchedule.overrides): Gathering[] {
  const local = localCalendar(now);
  const date = dateOnly(local.date);
  const gatherings: Gathering[] = [];
  while (gatherings.length < count) {
    const gathering = gatheringOn(date.toISOString().slice(0, 10), overrides);
    if (gathering && isUpcoming(gathering, local)) gatherings.push(gathering);
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return gatherings;
}

export function archivedGatherings(now = new Date()) {
  const local = localCalendar(now);
  const historic = serviceSchedule.overrides
    .map((override) => gatheringOn(override.date ?? override.recurringDate))
    .filter((gathering): gathering is Gathering => Boolean(gathering && !isUpcoming(gathering, local)));

  // Keep the latest five completed weekly services alongside every past special event.
  const recent: Gathering[] = [];
  const date = dateOnly(local.date);
  while (date.toISOString().slice(0, 10) >= serviceSchedule.startDate && recent.length < 5) {
    const gathering = gatheringOn(date.toISOString().slice(0, 10));
    if (gathering && !isUpcoming(gathering, local)) recent.push(gathering);
    date.setUTCDate(date.getUTCDate() - 1);
  }
  return [...new Map([...historic, ...recent].map((gathering) => [gathering.id, gathering])).values()]
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export function serviceDateTime(isoDate: string, time: string) {
  const local = `${isoDate}T${time}:00`;
  const offsetAt = (date: Date) => timezoneOffset.formatToParts(date).find(({ type }) => type === "timeZoneName")!.value.replace("GMT", "") || "+00:00";
  const approximateOffset = offsetAt(new Date(`${local}Z`));
  const offset = offsetAt(new Date(`${local}${approximateOffset}`));
  return `${local}${offset}`;
}

export function gatheringDateLabel(gathering: Gathering) {
  return `${gathering.day}, ${gathering.date}`;
}

export const expectations = [
  { title: "Worship", copy: "Christ-centred worship with room to respond authentically." },
  { title: "Prayer", copy: "A community that prays together and grows together." },
  { title: "The Word", copy: "Practical biblical teaching for everyday life." },
  { title: "Community", copy: "Real relationships that continue beyond a gathering." },
  { title: "Families", copy: "A welcoming place for every generation." },
  { title: "Purpose", copy: "Space to discover, serve and live your faith." },
] as const;
