import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammeScreen } from "@/components/service-programme";
import { findProgramme, formatServiceDate, publishedProgrammes } from "@/lib/service-programmes";

type Props = { params: Promise<{ date: string }> };

export function generateStaticParams() {
  return publishedProgrammes.map(({ date }) => ({ date }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { date } = await params;
  if (!findProgramme(date)) return { robots: { index: false, follow: false } };
  return {
    title: `Order of Service — ${formatServiceDate(date)}`,
    alternates: { canonical: "/order-of-service" },
    robots: { index: false, follow: true },
  };
}

export default async function ArchivedProgrammePage({ params }: Props) {
  const { date } = await params;
  const programme = findProgramme(date);
  if (!programme) notFound();
  return <ProgrammeScreen programme={programme} archive />;
}
