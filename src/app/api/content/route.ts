import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readSiteContent, writeSiteContent } from "@/lib/content";
import { defaultSiteContent } from "@/lib/default-content";
import type { SiteContent } from "@/types/content";

export async function GET() {
  const content = await readSiteContent();
  return NextResponse.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as SiteContent;
    if (!payload || typeof payload !== "object" || !payload.opening || !payload.valueProp) {
      return NextResponse.json({ error: "Format konten tidak valid." }, { status: 400 });
    }
    await writeSiteContent(payload);
    return NextResponse.json({ ok: true, content: payload });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyimpan konten.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await writeSiteContent(defaultSiteContent);
  return NextResponse.json({ ok: true, content: defaultSiteContent });
}
