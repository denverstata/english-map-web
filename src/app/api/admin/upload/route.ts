import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File gambar tidak ditemukan." }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Format file harus JPG, PNG, WebP, atau GIF." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: "Ukuran gambar maksimal 5MB." }, { status: 400 });
    }

    const ext =
      file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
          ? "webp"
          : file.type === "image/gif"
            ? "gif"
            : "jpg";

    const fileName = `ig-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    const ghToken = process.env.GITHUB_TOKEN?.trim();
    const ghRepo = process.env.GITHUB_REPO?.trim();
    const ghBranch = (process.env.GITHUB_BRANCH || "main").trim();

    if (ghToken && ghRepo) {
      const ghPath = `public/uploads/${fileName}`;
      const putRes = await fetch(`https://api.github.com/repos/${ghRepo}/contents/${ghPath}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${ghToken}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "english-map-cms",
          "X-GitHub-Api-Version": "2022-11-28",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `chore(cms): upload ${fileName}`,
          content: bytes.toString("base64"),
          branch: ghBranch,
        }),
      });

      if (!putRes.ok) {
        const errText = await putRes.text().catch(() => "");
        return NextResponse.json(
          { error: `Gagal upload ke GitHub (${putRes.status}): ${errText.slice(0, 120)}` },
          { status: 500 }
        );
      }

      return NextResponse.json({
        url: `https://raw.githubusercontent.com/${ghRepo}/${ghBranch}/${ghPath}`,
      });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "GITHUB_TOKEN dan GITHUB_REPO belum diset di Vercel Environment Variables (lalu Redeploy).",
        },
        { status: 500 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), bytes);

    return NextResponse.json({ url: `/uploads/${fileName}` });
  } catch {
    return NextResponse.json({ error: "Gagal mengunggah gambar." }, { status: 500 });
  }
}
