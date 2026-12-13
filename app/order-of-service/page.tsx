import type { Metadata } from "next";
import { ProgrammeScreen } from "@/components/service-programme";
import { weeklyProgramme } from "@/lib/service-programmes";

export const dynamic = "force-dynamic";

const title = "Sunday Service — Order of Service";
const description = "Follow the Sunday order of service, hymns and weekly watchword at CAC FITA London City of Refuge in London, Ontario.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/order-of-service" },
  openGraph: { type: "website", title, description, url: "/order-of-service", images: [{ url: "/cac-logo.png", alt: "CAC church crest" }] },
  twitter: { card: "summary", title, description, images: ["/cac-logo.png"] },
};

export default function OrderOfServicePage() {
  const { current, latestPast } = weeklyProgramme();
  return <ProgrammeScreen programme={current} latestPast={latestPast} />;
}
