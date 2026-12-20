import React from "react";
import { notFound } from "next/navigation";
import { findProgramBySlug, readSiteContent } from "@/lib/content";
import ProgramDetailClient from "@/components/ProgramDetailClient";

export const dynamic = "force-dynamic";

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [program, siteContent] = await Promise.all([
    findProgramBySlug(slug),
    readSiteContent(),
  ]);

  if (!program) {
    notFound();
  }

  return <ProgramDetailClient program={program} global={siteContent.global} />;
}
