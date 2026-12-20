import React from "react";
import { getAdminSession } from "@/lib/auth";
import { readSiteContent } from "@/lib/content";
import AdminLoginForm from "@/components/AdminLoginForm";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session.authenticated || !session.email) {
    return <AdminLoginForm />;
  }

  const content = await readSiteContent();
  return <AdminDashboardClient initialContent={content} adminEmail={session.email} />;
}
