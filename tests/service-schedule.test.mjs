import test from "node:test";
import assert from "node:assert/strict";
import { archivedGatherings, gatheringOn, serviceSchedule, upcomingGatherings, weeklyServiceLabel, serviceDateTime } from "../lib/site-data.ts";

const now = (value) => new Date(value);

test("January services share the default weekly start time and venue", () => {
  const services = upcomingGatherings(now("2026-12-29T18:00:00Z"));
  assert.deepEqual(services.map(({ isoDate }) => isoDate), [
    "2027-01-03", "2027-01-10", "2027-01-17", "2027-01-24", "2027-01-31",
  ]);
  assert.equal(services[0].title, "Thanksgiving Service");
  assert.ok(services[0].artwork);
  assert.ok(services.slice(1).every(({ title, artwork }) => title === "Sunday Worship Service" && !artwork));
  assert.ok(services.every(({ time, venue }) => time === "11:00 AM" && venue.endsWith("Exeter Room")));
  assert.equal(weeklyServiceLabel, "Every Sunday at 11:00 AM");
});

test("Thanksgiving remains available on its Toronto calendar day and then archives", () => {
  const beforeMidnight = now("2027-01-04T04:59:00Z");
  const afterMidnight = now("2027-01-04T05:00:00Z");
  assert.equal(upcomingGatherings(beforeMidnight, 1)[0].id, "thanksgiving-service");
  assert.equal(upcomingGatherings(afterMidnight, 1)[0].isoDate, "2027-01-10");
  assert.equal(upcomingGatherings(afterMidnight, 1)[0].artwork, undefined);
  assert.equal(archivedGatherings(afterMidnight)[0].id, "thanksgiving-service");
});

test("Toronto's local day rolls over at the correct time during daylight saving", () => {
  assert.equal(upcomingGatherings(now("2027-07-05T03:59:00Z"), 1)[0].isoDate, "2027-07-04");
  assert.equal(upcomingGatherings(now("2027-07-05T04:00:00Z"), 1)[0].isoDate, "2027-07-11");
  assert.equal(upcomingGatherings(now("2027-03-15T04:00:00Z"), 1)[0].time, "11:00 AM");
});

test("an override moves a recurring service and changes its time, venue, theme and artwork", () => {
  const override = {
    recurringDate: "2027-01-10", date: "2027-01-09", id: "special", title: "Special gathering",
    time: "15:30", endTime: "17:00", location: { venue: "Test Venue", room: "Test Room" },
    theme: "Special theme", artwork: { src: "/special.webp", alt: "Special event", width: 1, height: 1 },
  };
  const overrides = [...serviceSchedule.overrides, override];
  const services = upcomingGatherings(now("2027-01-08T22:00:00Z"), 2, overrides);
  assert.equal(services[0].isoDate, "2027-01-09");
  assert.equal(services[0].time, "3:30 PM");
  assert.equal(services[0].venue, "Test Venue — Test Room");
  assert.equal(services[0].theme, "Special theme");
  assert.equal(services[0].artwork.src, "/special.webp");
  assert.equal(services[1].isoDate, "2027-01-17");
  assert.equal(gatheringOn("2027-01-10", overrides), undefined);
  assert.equal(upcomingGatherings(now("2027-01-09T22:00:00Z"), 1, overrides)[0].isoDate, "2027-01-17");
});

test("archived services preserve their actual historic times and dates", () => {
  assert.deepEqual(archivedGatherings(now("2026-12-29T18:00:00Z")).map(({ isoDate, time }) => [isoDate, time]), [
    ["2026-12-27", "10:00 AM"], ["2026-12-20", "10:00 AM"], ["2026-12-13", "11:00 AM"],
  ]);
  assert.equal(gatheringOn("2027-02-30"), undefined);
  assert.equal(gatheringOn("not a date"), undefined);
});

test("completed recurring Sundays enter the recent event archive", () => {
  const archive = archivedGatherings(now("2027-01-11T06:00:00Z"));
  assert.equal(archive[0].isoDate, "2027-01-10");
  assert.equal(archive[1].id, "thanksgiving-service");
  assert.equal(archive.filter(({ id }) => id === "thanksgiving-service").length, 1);
});

test("structured data uses Toronto winter and summer offsets", () => {
  assert.equal(serviceDateTime("2027-01-03", "11:00"), "2027-01-03T11:00:00-05:00");
  assert.equal(serviceDateTime("2027-07-04", "11:00"), "2027-07-04T11:00:00-04:00");
});
