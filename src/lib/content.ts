import fs from "fs/promises";
import path from "path";
import type { ProgramItem, SiteContent } from "@/types/content";
import { defaultSiteContent } from "./default-content";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");
const GITHUB_CONTENT_PATH = "data/site-content.json";

const GITHUB_HEADERS_BASE = {
  Accept: "application/vnd.github+json",
  "User-Agent": "english-map-cms",
  "X-GitHub-Api-Version": "2022-11-28",
};

function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repo = process.env.GITHUB_REPO?.trim();
  const branch = (process.env.GITHUB_BRANCH || "main").trim();
  if (!token || !repo) return null;
  return { token, repo, branch };
}

function mergeWithDefaults(parsed: Partial<SiteContent>): SiteContent {
  if (!parsed.opening || !parsed.valueProp || !parsed.classesSection) {
    return defaultSiteContent;
  }
  return {
    ...defaultSiteContent,
    ...parsed,
    global: { ...defaultSiteContent.global, ...(parsed.global ?? {}) },
    promoBar: { ...defaultSiteContent.promoBar, ...(parsed.promoBar ?? {}) },
    opening: { ...defaultSiteContent.opening, ...(parsed.opening ?? {}) },
    intro: { ...defaultSiteContent.intro, ...(parsed.intro ?? {}) },
    valueProp: { ...defaultSiteContent.valueProp, ...(parsed.valueProp ?? {}) },
    classesSection: { ...defaultSiteContent.classesSection, ...(parsed.classesSection ?? {}) },
    testimonialsSection: {
      ...defaultSiteContent.testimonialsSection,
      ...(parsed.testimonialsSection ?? {}),
    },
    instagramSection: {
      ...defaultSiteContent.instagramSection,
      ...(parsed.instagramSection ?? {}),
      posts: Array.isArray(parsed.instagramSection?.posts)
        ? parsed.instagramSection.posts
        : defaultSiteContent.instagramSection.posts,
    },
    faqSection: {
      ...defaultSiteContent.faqSection,
      ...(parsed.faqSection ?? {}),
    },
    finalCta: { ...defaultSiteContent.finalCta, ...(parsed.finalCta ?? {}) },
    programs: Array.isArray(parsed.programs) ? parsed.programs : defaultSiteContent.programs,
  };
}

export async function readSiteContent(): Promise<SiteContent> {
  const gh = getGitHubConfig();
  if (gh) {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${gh.repo}/contents/${GITHUB_CONTENT_PATH}?ref=${encodeURIComponent(
          gh.branch
        )}`,
        {
          headers: {
            ...GITHUB_HEADERS_BASE,
            Authorization: `Bearer ${gh.token}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { content?: string };
        if (data.content) {
          const decoded = Buffer.from(data.content, "base64").toString("utf8");
          return mergeWithDefaults(JSON.parse(decoded) as Partial<SiteContent>);
        }
      }
    } catch {
      // Fall through to local file / defaults
    }
  }

  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    return mergeWithDefaults(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return defaultSiteContent;
  }
}

export async function writeSiteContent(content: SiteContent): Promise<void> {
  const serialized = JSON.stringify(content, null, 2);
  const gh = getGitHubConfig();

  if (gh) {
    const apiUrl = `https://api.github.com/repos/${gh.repo}/contents/${GITHUB_CONTENT_PATH}`;
    let existingSha: string | undefined;

    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(gh.branch)}`, {
      headers: {
        ...GITHUB_HEADERS_BASE,
        Authorization: `Bearer ${gh.token}`,
      },
      cache: "no-store",
    });

    if (getRes.ok) {
      const existing = (await getRes.json()) as { sha?: string };
      existingSha = existing.sha;
    }

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        ...GITHUB_HEADERS_BASE,
        Authorization: `Bearer ${gh.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "chore(cms): update site content via admin panel",
        content: Buffer.from(serialized, "utf8").toString("base64"),
        branch: gh.branch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text().catch(() => "");
      throw new Error(`GitHub API ${putRes.status}: ${errText.slice(0, 140)}`);
    }
    return;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "GITHUB_TOKEN dan GITHUB_REPO belum diisi di Vercel Environment Variables (lalu Redeploy)."
    );
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONTENT_FILE, serialized, "utf8");
}

export async function findProgramBySlug(slug: string): Promise<ProgramItem | null> {
  const content = await readSiteContent();
  return content.programs.find((p) => p.slug === slug) ?? null;
}
