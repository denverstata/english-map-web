import React from "react";
import { readSiteContent } from "@/lib/content";
import LandingPageClient from "@/components/LandingPageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await readSiteContent();
  return <LandingPageClient content={content} />;
}
