import type { Metadata } from "next";
import { ProgrammeScreen } from "@/components/service-programme";
import { site, weeklyServiceLabel } from "@/lib/site-data";
import { weeklyProgramme } from "@/lib/service-programmes";

export const dynamic = "force-dynamic";

const title = "Sunday Service — Order of Service";
const description = `Follow the order of service, hymns and watchword at CAC FITA London City of Refuge in ${site.city}. ${weeklyServiceLabel}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/order-of-service" },
  openGraph: { type: "website", title, description, url: "/order-of-service", images: [{ url: "/cac-logo.png", alt: "CAC church crest" }] },
  twitter: { card: "summary", title, description, images: ["/cac-logo.png"] },
};

export default function OrderOfServicePage() {
  const { current, latestPast, gathering } = weeklyProgramme();
  return <ProgrammeScreen programme={current} latestPast={latestPast} gathering={gathering} />;
}
