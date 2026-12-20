"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Save,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Layers,
  LayoutTemplate,
  Globe,
  RotateCcw,
  CheckCircle2,
  Loader2,
  ChevronDown,
  Link2,
  ArrowUpRight,
  Eye,
  EyeOff,
  Upload,
  Play,
  Sparkles,
} from "lucide-react";
import type { ProgramItem, SiteContent } from "@/types/content";

type MainTab = "homepage" | "programs" | "social_global";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminDashboardClient({
  initialContent,
  adminEmail,
}: {
  initialContent: SiteContent;
  adminEmail: string;
}) {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [activeTab, setActiveTab] = useState<MainTab>("homepage");
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    initialContent.programs[0]?.id ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [waBuilderPhone, setWaBuilderPhone] = useState("62881011617077");
  const [waBuilderText, setWaBuilderText] = useState(
    "Halo English Map, saya mau daftar Presale Masterclass."
  );
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.status === 401) {
        showToast("error", "Sesi habis. Silakan login kembali.");
        router.refresh();
        return;
      }
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        showToast("error", err.error || "Gagal menyimpan perubahan.");
        return;
      }
      setDirty(false);
      showToast("success", "Perubahan berhasil disimpan! Cek halaman depan untuk melihat hasilnya.");
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset semua konten ke template default?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/content", { method: "DELETE" });
      if (!res.ok) {
        showToast("error", "Gagal mereset konten.");
        return;
      }
      const data = (await res.json()) as { content: SiteContent };
      setContent(data.content);
      setSelectedProgramId(data.content.programs[0]?.id ?? "");
      setDirty(false);
      showToast("success", "Konten dikembalikan ke default.");
    } catch {
      showToast("error", "Terjadi kesalahan saat mereset.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const addNewProgram = () => {
    const id = `program-${Date.now()}`;
    const newProgram: ProgramItem = {
      id,
      slug: `program-baru-${Date.now().toString().slice(-4)}`,
      isActive: true,
      isFeatured: false,
      badge: "PROGRAM BARU",
      title: "Nama Program Baru",
      shortDescription: "Deskripsi singkat program untuk kartu di katalog homepage.",
      normalPrice: "Rp199.000",
      promoPrice: "Rp149.000",
      promoNote: "Promo early bird berlaku bulan ini",
      scheduleSummary: "Selasa & Kamis • 19.30 WIB",
      formatSummary: "8x Live Class Interaktif + Modul + E-Certificate",
      cardHighlights: [
        "8x Sesi Live Class Interaktif",
        "Akses Modul & Rekaman di LMS",
        "E-Certificate Resmi English Map",
      ],
      detailButtonText: "Lihat Detail Program",
      registerButtonText: "Daftar Sekarang",
      registerButtonLink: content.global.whatsappLink,
      detail: {
        hero: {
          eyebrow: "PROGRAM BARU ENGLISH MAP",
          headline: "Headline Utama Program Baru Anda",
          subheadline: "Penjelasan singkat manfaat utama mengikuti program ini.",
          primaryCtaText: "Daftar Sekarang (Rp149.000)",
          primaryCtaLink: content.global.whatsappLink,
          microCopy: "Jadwal fleksibel • Kuota terbatas",
        },
        problem: {
          headline: "Kenapa Banyak Orang Masih Kesulitan?",
          intro: "Penjelasan singkat masalah utama calon peserta:",
          points: [
            { title: "Masalah 1", description: "Deskripsi singkat masalah pertama." },
            { title: "Masalah 2", description: "Deskripsi singkat masalah kedua." },
          ],
        },
        solution: {
          headline: "Kenalkan: Program Baru English Map",
          intro: "Bagaimana program ini membantu menyelesaikan masalah di atas.",
          subheading: "Kenapa Sistem Ini Bekerja?",
          pillars: [
            { title: "Live Class Interaktif", description: "Belajar langsung bersama tutor." },
            { title: "Akses LMS Penuh", description: "Rekaman & materi tersedia kapan saja." },
            { title: "Kurikulum Terstruktur", description: "Langkah jelas dari awal sampai akhir." },
          ],
        },
        curriculum: {
          headline: "Peta Perjalanan Belajarmu",
          subtitle: "Disusun bertahap agar mudah diikuti.",
          phases: [
            {
              phase: "Fase 1",
              sessions: "Pertemuan 1–4",
              title: "Pondasi Dasar",
              description: "Materi inti di paruh pertama program.",
            },
            {
              phase: "Fase 2",
              sessions: "Pertemuan 5–8",
              title: "Praktik & Evaluasi",
              description: "Simulasi langsung dan feedback personal.",
            },
          ],
        },
        scheduleAudience: {
          scheduleTitle: "Jadwal Belajar",
          scheduleSubtitle: "Ramah untuk Mahasiswa & Pekerja",
          startDate: "Segera Dimulai",
          days: "Selasa & Kamis",
          time: "19.30 WIB",
          audienceTitle: "Program Ini Cocok Untukmu Jika:",
          audienceItems: [
            "Ingin meningkatkan skill bahasa Inggris secara terarah.",
            "Butuh jadwal konsisten dan tutor yang suportif.",
          ],
        },
        offer: {
          headline: "Investasi Program",
          subheading: "Yang Kamu Dapatkan:",
          benefits: [
            "8x Live Class Interaktif",
            "Akses LMS & Rekaman Kelas",
            "E-Certificate Resmi",
          ],
          priceLabel: "Harga Spesial",
          normalPrice: "Rp199.000",
          promoPrice: "Rp149.000",
          promoNote: "Promo terbatas untuk pendaftar awal.",
          ctaText: "Daftar Sekarang",
          ctaLink: content.global.whatsappLink,
        },
        faq: {
          headline: "FAQ Program",
          items: [
            {
              question: "Apakah cocok untuk pemula?",
              answer: "Ya, materi disusun agar mudah diikuti dari dasar.",
            },
          ],
        },
        finalCta: {
          headline: "Siap Mulai Belajar Bersama English Map?",
          description: "Amankan slotmu sekarang sebelum kuota penuh.",
          ctaText: "Amankan Slot Sekarang",
          ctaLink: content.global.whatsappLink,
          badgeText: "Kuota terbatas",
        },
      },
    };

    updateContent((prev) => ({
      ...prev,
      programs: [newProgram, ...prev.programs],
    }));
    setSelectedProgramId(id);
    showToast("success", "Program baru ditambahkan! Edit detailnya lalu klik Simpan.");
  };

  const selectedProgram =
    content.programs.find((p) => p.id === selectedProgramId) ?? content.programs[0] ?? null;

  const updateSelectedProgram = (updater: (prog: ProgramItem) => ProgramItem) => {
    if (!selectedProgram) return;
    updateContent((prev) => ({
      ...prev,
      programs: prev.programs.map((p) => (p.id === selectedProgram.id ? updater(p) : p)),
    }));
  };

  const syncRegistrationLinkToAllButtons = (newLink: string) => {
    if (!selectedProgram || !newLink.trim()) return;
    const link = newLink.trim();
    updateSelectedProgram((p) => ({
      ...p,
      registerButtonLink: link,
      detail: {
        ...p.detail,
        hero: { ...p.detail.hero, primaryCtaLink: link },
        offer: { ...p.detail.offer, ctaLink: link },
        finalCta: { ...p.detail.finalCta, ctaLink: link },
      },
    }));
    showToast(
      "success",
      "Link pendaftaran diterapkan ke semua tombol Daftar (Kartu, Hero, Offer & Final CTA)! Klik Simpan."
    );
  };

  const handleUploadInstagramThumb = async (idx: number, file: File) => {
    setUploadingIdx(idx);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        showToast("error", data.error || "Gagal upload gambar.");
        return;
      }
      const uploadedUrl = data.url;
      updateContent((prev) => ({
        ...prev,
        instagramSection: {
          ...prev.instagramSection,
          posts: prev.instagramSection.posts.map((post, i) =>
            i === idx ? { ...post, thumbnailUrl: uploadedUrl } : post
          ),
        },
      }));
      showToast("success", "Cover Instagram berhasil diupload! Klik Simpan untuk publish.");
    } catch {
      showToast("error", "Gagal mengunggah gambar.");
    } finally {
      setUploadingIdx(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Sticky Admin Header */}
      <header className="sticky top-0 z-40 bg-[#002233] text-white border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shrink-0">
              <Image src="/logo.png" alt="Logo" width={36} height={36} />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-sm sm:text-base tracking-tight truncate">
                English Map Admin
              </p>
              <p className="text-[11px] text-slate-400 truncate hidden sm:block">{adminEmail}</p>
            </div>
            {dirty && (
              <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold">
                Ada perubahan belum disimpan
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Preview Depan</span>
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-orange text-[#002233] hover:brightness-110 text-xs sm:text-sm font-extrabold transition-all disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? "Menyimpan..." : "Simpan"}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/15 text-red-200 hover:bg-red-500/25 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-sm font-bold border ${
              toast.type === "success"
                ? "bg-emerald-950 text-emerald-100 border-emerald-500/40"
                : "bg-red-950 text-red-100 border-red-500/40"
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 space-y-6 pb-20">
        {/* Top 3-Tab Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            <TabButton
              active={activeTab === "homepage"}
              onClick={() => setActiveTab("homepage")}
              icon={LayoutTemplate}
              label="1. Homepage Sections"
            />
            <TabButton
              active={activeTab === "programs"}
              onClick={() => setActiveTab("programs")}
              icon={Layers}
              label={`2. Katalog Program & Detail (${content.programs.length})`}
            />
            <TabButton
              active={activeTab === "social_global"}
              onClick={() => setActiveTab("social_global")}
              icon={Globe}
              label="3. Testimoni, Instagram & Global"
            />
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
        </div>

        {/* ============================================================ */}
        {/* TAB 1: HOMEPAGE SECTIONS (1:1 urutan depan)                  */}
        {/* ============================================================ */}
        {activeTab === "homepage" && (
          <div className="space-y-4">
            <AccordionSection
              title="Promo Strip Atas (Optional Pop-up Bar)"
              subtitle="Bar kecil paling atas buat highlight program/promo yang lagi jalan."
              defaultOpen={true}
            >
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <p className="font-bold text-sm">Tampilkan Promo Strip</p>
                  <p className="text-xs text-slate-500">Matikan kalau sedang tidak ada promo aktif.</p>
                </div>
                <ToggleSwitch
                  checked={content.promoBar.enabled}
                  onChange={(v) =>
                    updateContent((prev) => ({ ...prev, promoBar: { ...prev.promoBar, enabled: v } }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FieldInput
                  label="Badge"
                  value={content.promoBar.badge}
                  onChange={(v) =>
                    updateContent((prev) => ({ ...prev, promoBar: { ...prev.promoBar, badge: v } }))
                  }
                />
                <div className="md:col-span-2">
                  <FieldInput
                    label="Teks Pengumuman"
                    value={content.promoBar.text}
                    onChange={(v) =>
                      updateContent((prev) => ({ ...prev, promoBar: { ...prev.promoBar, text: v } }))
                    }
                  />
                </div>
              </div>
              <ButtonLinkPair
                label="Tombol / Link di Promo Strip"
                textValue={content.promoBar.ctaText}
                linkValue={content.promoBar.ctaLink}
                onTextChange={(v) =>
                  updateContent((prev) => ({ ...prev, promoBar: { ...prev.promoBar, ctaText: v } }))
                }
                onLinkChange={(v) =>
                  updateContent((prev) => ({ ...prev, promoBar: { ...prev.promoBar, ctaLink: v } }))
                }
                linkPlaceholder="/program/masterclass-english-map atau https://..."
              />
            </AccordionSection>

            <AccordionSection
              title="Section 1 — Giant Brand Opening"
              subtitle="Layar penuh pertama saat halaman dibuka (ENGLISH MAP)."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Judul Besar"
                  value={content.opening.title}
                  onChange={(v) =>
                    updateContent((prev) => ({ ...prev, opening: { ...prev.opening, title: v } }))
                  }
                />
                <FieldInput
                  label="Subtitle"
                  value={content.opening.subtitle}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      opening: { ...prev.opening, subtitle: v },
                    }))
                  }
                />
              </div>
            </AccordionSection>

            <AccordionSection
              title="Section 2 — Grand Opening / Positioning"
              subtitle="Headline dua baris 'Navigate Your English'."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Baris 1"
                  value={content.intro.headlineLine1}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      intro: { ...prev.intro, headlineLine1: v },
                    }))
                  }
                />
                <FieldInput
                  label="Baris 2"
                  value={content.intro.headlineLine2}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      intro: { ...prev.intro, headlineLine2: v },
                    }))
                  }
                />
              </div>
              <FieldInput
                label="Subtitle"
                value={content.intro.subtitle}
                onChange={(v) =>
                  updateContent((prev) => ({ ...prev, intro: { ...prev.intro, subtitle: v } }))
                }
              />
            </AccordionSection>

            <AccordionSection
              title="Section 3 — Value Proposition & 2 Tombol CTA"
              subtitle="Bagian 'Bahasa Inggris yang Langsung Terpakai'."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Headline Baris 1"
                  value={content.valueProp.headlineLine1}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      valueProp: { ...prev.valueProp, headlineLine1: v },
                    }))
                  }
                />
                <FieldInput
                  label="Headline Highlight (Gradient Oranye)"
                  value={content.valueProp.headlineHighlight}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      valueProp: { ...prev.valueProp, headlineHighlight: v },
                    }))
                  }
                />
              </div>
              <FieldTextarea
                label="Deskripsi"
                rows={2}
                value={content.valueProp.description}
                onChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    valueProp: { ...prev.valueProp, description: v },
                  }))
                }
              />
              <ButtonLinkPair
                label="Tombol Utama (Oranye)"
                textValue={content.valueProp.primaryCtaText}
                linkValue={content.valueProp.primaryCtaLink}
                onTextChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    valueProp: { ...prev.valueProp, primaryCtaText: v },
                  }))
                }
                onLinkChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    valueProp: { ...prev.valueProp, primaryCtaLink: v },
                  }))
                }
                linkPlaceholder="#classes atau https://wa.me/..."
              />
              <ButtonLinkPair
                label="Tombol Sekunder (Outline)"
                textValue={content.valueProp.secondaryCtaText}
                linkValue={content.valueProp.secondaryCtaLink}
                onTextChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    valueProp: { ...prev.valueProp, secondaryCtaText: v },
                  }))
                }
                onLinkChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    valueProp: { ...prev.valueProp, secondaryCtaLink: v },
                  }))
                }
                linkPlaceholder="https://wa.me/..."
              />
            </AccordionSection>

            <AccordionSection
              title="Section 4 — Judul Katalog Kelas (#classes)"
              subtitle="Untuk mengedit isi kartu kelas & halaman detailnya, gunakan Tab 2 (Katalog Program & Detail)."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Headline Section"
                  value={content.classesSection.headline}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      classesSection: { ...prev.classesSection, headline: v },
                    }))
                  }
                />
                <FieldInput
                  label="Subtitle Section"
                  value={content.classesSection.subtitle}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      classesSection: { ...prev.classesSection, subtitle: v },
                    }))
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("programs")}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#003851] hover:underline cursor-pointer"
              >
                <Layers className="w-4 h-4 text-brand-orange" />
                <span>Buka Tab Katalog Program &amp; Halaman Detail →</span>
              </button>
            </AccordionSection>

            <AccordionSection
              title="Section 7 — FAQ Umum Homepage (#faq)"
              subtitle="Pertanyaan umum seputar English Map di halaman utama."
            >
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-sm">Tampilkan Section FAQ di Homepage</p>
                <ToggleSwitch
                  checked={content.faqSection.enabled}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      faqSection: { ...prev.faqSection, enabled: v },
                    }))
                  }
                />
              </div>
              <FieldInput
                label="Headline FAQ"
                value={content.faqSection.headline}
                onChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    faqSection: { ...prev.faqSection, headline: v },
                  }))
                }
              />
              <FaqListEditor
                items={content.faqSection.items}
                onChange={(items) =>
                  updateContent((prev) => ({
                    ...prev,
                    faqSection: { ...prev.faqSection, items },
                  }))
                }
              />
            </AccordionSection>

            <AccordionSection
              title="Section 8 — Final CTA (Penutup Homepage)"
              subtitle="Card 'Siap melangkah?' sebelum footer."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Headline"
                  value={content.finalCta.headline}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      finalCta: { ...prev.finalCta, headline: v },
                    }))
                  }
                />
                <FieldInput
                  label="Badge Bawah Tombol"
                  value={content.finalCta.badgeText}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      finalCta: { ...prev.finalCta, badgeText: v },
                    }))
                  }
                />
              </div>
              <FieldTextarea
                label="Deskripsi"
                rows={2}
                value={content.finalCta.description}
                onChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    finalCta: { ...prev.finalCta, description: v },
                  }))
                }
              />
              <ButtonLinkPair
                label="Tombol CTA Penutup"
                textValue={content.finalCta.ctaText}
                linkValue={content.finalCta.ctaLink}
                onTextChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    finalCta: { ...prev.finalCta, ctaText: v },
                  }))
                }
                onLinkChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    finalCta: { ...prev.finalCta, ctaLink: v },
                  }))
                }
              />
            </AccordionSection>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: KATALOG PROGRAM & HALAMAN DETAIL (/program/[slug])    */}
        {/* ============================================================ */}
        {activeTab === "programs" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left List of Programs */}
            <div className="lg:col-span-4 space-y-3">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-extrabold text-sm">Daftar Program</h2>
                  <button
                    type="button"
                    onClick={addNewProgram}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#002233] text-white text-xs font-bold hover:bg-[#003851] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-brand-orange" />
                    <span>Tambah</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {content.programs.map((prog) => {
                    const isSelected = selectedProgram?.id === prog.id;
                    return (
                      <div
                        key={prog.id}
                        onClick={() => setSelectedProgramId(prog.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#002233] text-white border-[#002233]"
                            : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-extrabold text-sm truncate">{prog.title}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                              prog.isActive
                                ? isSelected
                                  ? "bg-emerald-400/20 text-emerald-300"
                                  : "bg-emerald-100 text-emerald-800"
                                : isSelected
                                  ? "bg-white/15 text-slate-300"
                                  : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {prog.isActive ? "Aktif" : "Draft"}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] truncate ${
                            isSelected ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          /program/{prog.slug}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Program Editor */}
            <div className="lg:col-span-8 space-y-4">
              {selectedProgram ? (
                <>
                  {/* Program Header Controls */}
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-slate-900">
                        {selectedProgram.title}
                      </h2>
                      <Link
                        href={`/program/${selectedProgram.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline mt-0.5"
                      >
                        <span>Buka Halaman Detail: /program/{selectedProgram.slug}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateSelectedProgram((p) => ({ ...p, isActive: !p.isActive }))
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                          selectedProgram.isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {selectedProgram.isActive ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Tampil di Homepage</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Disembunyikan (Draft)</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Hapus program "${selectedProgram.title}"?`)) {
                            const remaining = content.programs.filter(
                              (p) => p.id !== selectedProgram.id
                            );
                            updateContent((prev) => ({ ...prev, programs: remaining }));
                            setSelectedProgramId(remaining[0]?.id ?? "");
                          }
                        }}
                        className="p-2 rounded-xl text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Hapus Program"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Sync Link Pendaftaran (WhatsApp / Form / Checkout) */}
                  <div className="bg-gradient-to-br from-[#002233] to-[#003851] text-white rounded-2xl p-5 border border-brand-orange/40 shadow-sm space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-orange">
                          <Link2 className="w-4 h-4" />
                          <span>Atur Link Tombol Daftar / Presale</span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          Ubah link tujuan tombol <strong>Daftar Presale Sekarang</strong> ke
                          WhatsApp, Google Form, Lynk.id, atau link checkout lainnya.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={selectedProgram.detail.offer.ctaLink}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: {
                              ...p.detail,
                              offer: { ...p.detail.offer, ctaLink: val },
                            },
                          }));
                        }}
                        placeholder="https://wa.me/628... atau https://forms.gle/..."
                        className="flex-1 rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-orange"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          syncRegistrationLinkToAllButtons(selectedProgram.detail.offer.ctaLink)
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-orange text-[#002233] font-extrabold text-xs sm:text-sm hover:brightness-110 cursor-pointer shrink-0"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Terapkan ke Semua Tombol Daftar</span>
                      </button>
                    </div>

                    {/* WhatsApp Link Generator Helper */}
                    <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">
                          Generator WhatsApp (No. WA, awali 62)
                        </label>
                        <input
                          type="text"
                          value={waBuilderPhone}
                          onChange={(e) => setWaBuilderPhone(e.target.value)}
                          placeholder="62881011617077"
                          className="w-full rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-brand-orange"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">
                          Pesan Otomatis WA
                        </label>
                        <input
                          type="text"
                          value={waBuilderText}
                          onChange={(e) => setWaBuilderText(e.target.value)}
                          placeholder="Halo, saya mau daftar..."
                          className="w-full rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-brand-orange"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <button
                          type="button"
                          onClick={() => {
                            const cleanPhone = waBuilderPhone.replace(/[^0-9]/g, "");
                            const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                              waBuilderText
                            )}`;
                            syncRegistrationLinkToAllButtons(waUrl);
                          }}
                          className="w-full py-1.5 px-3 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
                        >
                          Pakai Link WA Ini
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* A. Ringkasan Kartu di Homepage */}
                  <AccordionSection
                    title="A. Ringkasan Kartu (Tampil di Katalog Homepage)"
                    subtitle="Ini yang dilihat pengunjung di section 'Kelas Tersedia' pada halaman depan."
                    defaultOpen={true}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FieldInput
                        label="Nama Program"
                        value={selectedProgram.title}
                        onChange={(v) => updateSelectedProgram((p) => ({ ...p, title: v }))}
                      />
                      <FieldInput
                        label="URL Slug (contoh: masterclass-english-map)"
                        value={selectedProgram.slug}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({ ...p, slug: slugify(v) }))
                        }
                      />
                    </div>
                    <FieldInput
                      label="Badge Kartu"
                      value={selectedProgram.badge}
                      onChange={(v) => updateSelectedProgram((p) => ({ ...p, badge: v }))}
                    />
                    <FieldTextarea
                      label="Deskripsi Singkat Kartu"
                      rows={2}
                      value={selectedProgram.shortDescription}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({ ...p, shortDescription: v }))
                      }
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <FieldInput
                        label="Harga Utama / Promo"
                        value={selectedProgram.promoPrice}
                        onChange={(v) => updateSelectedProgram((p) => ({ ...p, promoPrice: v }))}
                      />
                      <FieldInput
                        label="Harga Normal (Coret)"
                        value={selectedProgram.normalPrice}
                        onChange={(v) => updateSelectedProgram((p) => ({ ...p, normalPrice: v }))}
                      />
                      <FieldInput
                        label="Catatan Promo"
                        value={selectedProgram.promoNote}
                        onChange={(v) => updateSelectedProgram((p) => ({ ...p, promoNote: v }))}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FieldInput
                        label="Ringkasan Jadwal"
                        value={selectedProgram.scheduleSummary}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({ ...p, scheduleSummary: v }))
                        }
                      />
                      <FieldInput
                        label="Ringkasan Format"
                        value={selectedProgram.formatSummary}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({ ...p, formatSummary: v }))
                        }
                      />
                    </div>
                    <StringListEditor
                      label="Highlight Benefit di Kartu"
                      items={selectedProgram.cardHighlights}
                      onChange={(items) =>
                        updateSelectedProgram((p) => ({ ...p, cardHighlights: items }))
                      }
                    />
                    <FieldInput
                      label="Teks Tombol Detail (otomatis ke /program/[slug])"
                      value={selectedProgram.detailButtonText}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({ ...p, detailButtonText: v }))
                      }
                    />
                    <ButtonLinkPair
                      label="Tombol Daftar Langsung di Kartu"
                      textValue={selectedProgram.registerButtonText}
                      linkValue={selectedProgram.registerButtonLink}
                      onTextChange={(v) =>
                        updateSelectedProgram((p) => ({ ...p, registerButtonText: v }))
                      }
                      onLinkChange={(v) =>
                        updateSelectedProgram((p) => ({ ...p, registerButtonLink: v }))
                      }
                    />
                  </AccordionSection>

                  {/* B. Detail Page Sections (1–8) */}
                  <AccordionSection
                    title="B1. Detail Page — Hero Section"
                    subtitle="Bagian paling atas saat user membuka halaman detail program."
                  >
                    <FieldInput
                      label="Eyebrow Text"
                      value={selectedProgram.detail.hero.eyebrow}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, eyebrow: v } },
                        }))
                      }
                    />
                    <FieldTextarea
                      label="Headline"
                      rows={2}
                      value={selectedProgram.detail.hero.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, headline: v } },
                        }))
                      }
                    />
                    <FieldTextarea
                      label="Sub-headline"
                      rows={3}
                      value={selectedProgram.detail.hero.subheadline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, subheadline: v } },
                        }))
                      }
                    />
                    <ButtonLinkPair
                      label="Primary CTA Button"
                      textValue={selectedProgram.detail.hero.primaryCtaText}
                      linkValue={selectedProgram.detail.hero.primaryCtaLink}
                      onTextChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, primaryCtaText: v } },
                        }))
                      }
                      onLinkChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, primaryCtaLink: v } },
                        }))
                      }
                    />
                    <FieldInput
                      label="Micro-copy (di bawah tombol)"
                      value={selectedProgram.detail.hero.microCopy}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, hero: { ...p.detail.hero, microCopy: v } },
                        }))
                      }
                    />
                  </AccordionSection>

                  <AccordionSection
                    title="B2. Detail Page — Problem & Solution Section"
                    subtitle="Masalah peserta & pilar solusi program."
                  >
                    <FieldTextarea
                      label="Headline Problem"
                      rows={2}
                      value={selectedProgram.detail.problem.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, problem: { ...p.detail.problem, headline: v } },
                        }))
                      }
                    />
                    <FieldTextarea
                      label="Pengantar Problem"
                      rows={2}
                      value={selectedProgram.detail.problem.intro}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, problem: { ...p.detail.problem, intro: v } },
                        }))
                      }
                    />
                    <TitleDescListEditor
                      label="Poin Masalah"
                      items={selectedProgram.detail.problem.points}
                      onChange={(points) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, problem: { ...p.detail.problem, points } },
                        }))
                      }
                    />

                    <hr className="border-slate-200 my-4" />

                    <FieldInput
                      label="Headline Solution"
                      value={selectedProgram.detail.solution.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, solution: { ...p.detail.solution, headline: v } },
                        }))
                      }
                    />
                    <FieldTextarea
                      label="Pengantar Solution"
                      rows={2}
                      value={selectedProgram.detail.solution.intro}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, solution: { ...p.detail.solution, intro: v } },
                        }))
                      }
                    />
                    <FieldInput
                      label="Sub-heading Pilar"
                      value={selectedProgram.detail.solution.subheading}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: {
                            ...p.detail,
                            solution: { ...p.detail.solution, subheading: v },
                          },
                        }))
                      }
                    />
                    <TitleDescListEditor
                      label="Pilar Keunggulan"
                      items={selectedProgram.detail.solution.pillars}
                      onChange={(pillars) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, solution: { ...p.detail.solution, pillars } },
                        }))
                      }
                    />
                  </AccordionSection>

                  <AccordionSection
                    title="B3. Detail Page — Kurikulum (Fase)"
                    subtitle="Edit atau sesuaikan fase materi sesuai kurikulum asli."
                  >
                    <FieldInput
                      label="Headline Kurikulum"
                      value={selectedProgram.detail.curriculum.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: {
                            ...p.detail,
                            curriculum: { ...p.detail.curriculum, headline: v },
                          },
                        }))
                      }
                    />
                    <FieldInput
                      label="Subtitle Kurikulum"
                      value={selectedProgram.detail.curriculum.subtitle}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: {
                            ...p.detail,
                            curriculum: { ...p.detail.curriculum, subtitle: v },
                          },
                        }))
                      }
                    />
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                          Daftar Fase ({selectedProgram.detail.curriculum.phases.length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedProgram((p) => ({
                              ...p,
                              detail: {
                                ...p.detail,
                                curriculum: {
                                  ...p.detail.curriculum,
                                  phases: [
                                    ...p.detail.curriculum.phases,
                                    {
                                      phase: `Fase ${p.detail.curriculum.phases.length + 1}`,
                                      sessions: "Pertemuan baru",
                                      title: "Judul Materi",
                                      description: "Deskripsi materi.",
                                    },
                                  ],
                                },
                              },
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Tambah Fase
                        </button>
                      </div>

                      {selectedProgram.detail.curriculum.phases.map((phase, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-slate-500">
                              {phase.phase}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateSelectedProgram((p) => ({
                                  ...p,
                                  detail: {
                                    ...p.detail,
                                    curriculum: {
                                      ...p.detail.curriculum,
                                      phases: p.detail.curriculum.phases.filter((_, i) => i !== idx),
                                    },
                                  },
                                }))
                              }
                              className="text-red-500 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <FieldInput
                              label="Label Fase"
                              value={phase.phase}
                              onChange={(v) =>
                                updateSelectedProgram((p) => ({
                                  ...p,
                                  detail: {
                                    ...p.detail,
                                    curriculum: {
                                      ...p.detail.curriculum,
                                      phases: p.detail.curriculum.phases.map((ph, i) =>
                                        i === idx ? { ...ph, phase: v } : ph
                                      ),
                                    },
                                  },
                                }))
                              }
                            />
                            <FieldInput
                              label="Rentang Pertemuan"
                              value={phase.sessions}
                              onChange={(v) =>
                                updateSelectedProgram((p) => ({
                                  ...p,
                                  detail: {
                                    ...p.detail,
                                    curriculum: {
                                      ...p.detail.curriculum,
                                      phases: p.detail.curriculum.phases.map((ph, i) =>
                                        i === idx ? { ...ph, sessions: v } : ph
                                      ),
                                    },
                                  },
                                }))
                              }
                            />
                          </div>
                          <FieldInput
                            label="Judul Fase"
                            value={phase.title}
                            onChange={(v) =>
                              updateSelectedProgram((p) => ({
                                ...p,
                                detail: {
                                  ...p.detail,
                                  curriculum: {
                                    ...p.detail.curriculum,
                                    phases: p.detail.curriculum.phases.map((ph, i) =>
                                      i === idx ? { ...ph, title: v } : ph
                                    ),
                                  },
                                },
                              }))
                            }
                          />
                          <FieldTextarea
                            label="Deskripsi Fase"
                            rows={2}
                            value={phase.description}
                            onChange={(v) =>
                              updateSelectedProgram((p) => ({
                                ...p,
                                detail: {
                                  ...p.detail,
                                  curriculum: {
                                    ...p.detail.curriculum,
                                    phases: p.detail.curriculum.phases.map((ph, i) =>
                                      i === idx ? { ...ph, description: v } : ph
                                    ),
                                  },
                                },
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AccordionSection>

                  <AccordionSection
                    title="B4. Detail Page — Jadwal, Target Audiens & Offer Harga"
                    subtitle="Tanggal mulai, jam kelas, target peserta, benefit, dan harga presale."
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <FieldInput
                        label="Mulai Kelas"
                        value={selectedProgram.detail.scheduleAudience.startDate}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: {
                              ...p.detail,
                              scheduleAudience: { ...p.detail.scheduleAudience, startDate: v },
                            },
                          }))
                        }
                      />
                      <FieldInput
                        label="Hari"
                        value={selectedProgram.detail.scheduleAudience.days}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: {
                              ...p.detail,
                              scheduleAudience: { ...p.detail.scheduleAudience, days: v },
                            },
                          }))
                        }
                      />
                      <FieldInput
                        label="Waktu"
                        value={selectedProgram.detail.scheduleAudience.time}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: {
                              ...p.detail,
                              scheduleAudience: { ...p.detail.scheduleAudience, time: v },
                            },
                          }))
                        }
                      />
                    </div>
                    <StringListEditor
                      label="Target Peserta (Untukmu Jika...)"
                      items={selectedProgram.detail.scheduleAudience.audienceItems}
                      onChange={(audienceItems) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: {
                            ...p.detail,
                            scheduleAudience: { ...p.detail.scheduleAudience, audienceItems },
                          },
                        }))
                      }
                    />

                    <hr className="border-slate-200 my-4" />

                    <FieldInput
                      label="Headline Offer"
                      value={selectedProgram.detail.offer.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, offer: { ...p.detail.offer, headline: v } },
                        }))
                      }
                    />
                    <StringListEditor
                      label="Yang Kamu Dapatkan (Benefit)"
                      items={selectedProgram.detail.offer.benefits}
                      onChange={(benefits) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, offer: { ...p.detail.offer, benefits } },
                        }))
                      }
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <FieldInput
                        label="Label Harga"
                        value={selectedProgram.detail.offer.priceLabel}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: { ...p.detail, offer: { ...p.detail.offer, priceLabel: v } },
                          }))
                        }
                      />
                      <FieldInput
                        label="Harga Normal (Coret)"
                        value={selectedProgram.detail.offer.normalPrice}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: { ...p.detail, offer: { ...p.detail.offer, normalPrice: v } },
                          }))
                        }
                      />
                      <FieldInput
                        label="Harga Promo"
                        value={selectedProgram.detail.offer.promoPrice}
                        onChange={(v) =>
                          updateSelectedProgram((p) => ({
                            ...p,
                            detail: { ...p.detail, offer: { ...p.detail.offer, promoPrice: v } },
                          }))
                        }
                      />
                    </div>
                    <FieldTextarea
                      label="Catatan Promo / Batas Waktu"
                      rows={2}
                      value={selectedProgram.detail.offer.promoNote}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, offer: { ...p.detail.offer, promoNote: v } },
                        }))
                      }
                    />
                    <ButtonLinkPair
                      label="Tombol CTA Offer"
                      textValue={selectedProgram.detail.offer.ctaText}
                      linkValue={selectedProgram.detail.offer.ctaLink}
                      onTextChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, offer: { ...p.detail.offer, ctaText: v } },
                        }))
                      }
                      onLinkChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, offer: { ...p.detail.offer, ctaLink: v } },
                        }))
                      }
                    />
                  </AccordionSection>

                  <AccordionSection
                    title="B5. Detail Page — FAQ & Final CTA Penutup"
                    subtitle="FAQ khusus program ini dan ajakan terakhir."
                  >
                    <FaqListEditor
                      items={selectedProgram.detail.faq.items}
                      onChange={(items) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, faq: { ...p.detail.faq, items } },
                        }))
                      }
                    />
                    <hr className="border-slate-200 my-4" />
                    <FieldTextarea
                      label="Headline Final CTA"
                      rows={2}
                      value={selectedProgram.detail.finalCta.headline}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, finalCta: { ...p.detail.finalCta, headline: v } },
                        }))
                      }
                    />
                    <FieldTextarea
                      label="Deskripsi Final CTA"
                      rows={2}
                      value={selectedProgram.detail.finalCta.description}
                      onChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: {
                            ...p.detail,
                            finalCta: { ...p.detail.finalCta, description: v },
                          },
                        }))
                      }
                    />
                    <ButtonLinkPair
                      label="Tombol Final CTA"
                      textValue={selectedProgram.detail.finalCta.ctaText}
                      linkValue={selectedProgram.detail.finalCta.ctaLink}
                      onTextChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, finalCta: { ...p.detail.finalCta, ctaText: v } },
                        }))
                      }
                      onLinkChange={(v) =>
                        updateSelectedProgram((p) => ({
                          ...p,
                          detail: { ...p.detail, finalCta: { ...p.detail.finalCta, ctaLink: v } },
                        }))
                      }
                    />
                  </AccordionSection>
                </>
              ) : (
                <div className="bg-white rounded-2xl p-10 text-center text-slate-500 border border-slate-200">
                  Belum ada program. Klik <strong>+ Tambah</strong> untuk membuat program pertama.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: TESTIMONI, INSTAGRAM & GLOBAL                         */}
        {/* ============================================================ */}
        {activeTab === "social_global" && (
          <div className="space-y-4">
            <AccordionSection
              title="Pengaturan Global, Navbar & Footer Links"
              subtitle="Nama brand, tagline, tombol navbar, dan hyperlink WhatsApp & Instagram."
              defaultOpen={true}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Nama Brand"
                  value={content.global.brandName}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      global: { ...prev.global, brandName: v },
                    }))
                  }
                />
                <FieldInput
                  label="Tagline Brand"
                  value={content.global.tagline}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      global: { ...prev.global, tagline: v },
                    }))
                  }
                />
              </div>
              <ButtonLinkPair
                label="Tombol CTA di Navbar"
                textValue={content.global.navCtaText}
                linkValue={content.global.navCtaLink}
                onTextChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    global: { ...prev.global, navCtaText: v },
                  }))
                }
                onLinkChange={(v) =>
                  updateContent((prev) => ({
                    ...prev,
                    global: { ...prev.global, navCtaLink: v },
                  }))
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Hyperlink WhatsApp (Footer)"
                  value={content.global.whatsappLink}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      global: { ...prev.global, whatsappLink: v },
                    }))
                  }
                />
                <FieldInput
                  label="Hyperlink Instagram (Footer)"
                  value={content.global.instagramUrl}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      global: { ...prev.global, instagramUrl: v },
                    }))
                  }
                />
              </div>
            </AccordionSection>

            <AccordionSection
              title={`Section 5 — Testimoni Alumni (${content.testimonialsSection.items.length})`}
              subtitle="Tambah, edit, atau hapus testimoni di homepage."
            >
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-sm">Tampilkan Section Testimoni</p>
                <ToggleSwitch
                  checked={content.testimonialsSection.enabled}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      testimonialsSection: { ...prev.testimonialsSection, enabled: v },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                  label="Headline"
                  value={content.testimonialsSection.headline}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      testimonialsSection: { ...prev.testimonialsSection, headline: v },
                    }))
                  }
                />
                <FieldInput
                  label="Subtitle"
                  value={content.testimonialsSection.subtitle}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      testimonialsSection: { ...prev.testimonialsSection, subtitle: v },
                    }))
                  }
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      testimonialsSection: {
                        ...prev.testimonialsSection,
                        items: [
                          ...prev.testimonialsSection.items,
                          { text: "Testimoni peserta...", author: "Nama Peserta", role: "Student" },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Testimoni
                </button>
              </div>
              <div className="space-y-3">
                {content.testimonialsSection.items.map((t, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Testimoni #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonialsSection: {
                              ...prev.testimonialsSection,
                              items: prev.testimonialsSection.items.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FieldInput
                        label="Nama"
                        value={t.author}
                        onChange={(v) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonialsSection: {
                              ...prev.testimonialsSection,
                              items: prev.testimonialsSection.items.map((item, i) =>
                                i === idx ? { ...item, author: v } : item
                              ),
                            },
                          }))
                        }
                      />
                      <FieldInput
                        label="Role / Profesi"
                        value={t.role}
                        onChange={(v) =>
                          updateContent((prev) => ({
                            ...prev,
                            testimonialsSection: {
                              ...prev.testimonialsSection,
                              items: prev.testimonialsSection.items.map((item, i) =>
                                i === idx ? { ...item, role: v } : item
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <FieldTextarea
                      label="Isi Testimoni"
                      rows={2}
                      value={t.text}
                      onChange={(v) =>
                        updateContent((prev) => ({
                          ...prev,
                          testimonialsSection: {
                            ...prev.testimonialsSection,
                            items: prev.testimonialsSection.items.map((item, i) =>
                              i === idx ? { ...item, text: v } : item
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </AccordionSection>

            <AccordionSection
              title={`Section 6 — Terhubung di Instagram (${content.instagramSection.posts.length} Kartu Preview)`}
              subtitle="Anti-error! Upload cover gambar atau paste URL, edit judul, caption & link Reels/Post Instagram."
              defaultOpen={true}
            >
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-sm">Tampilkan Section Instagram</p>
                <ToggleSwitch
                  checked={content.instagramSection.enabled}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      instagramSection: { ...prev.instagramSection, enabled: v },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FieldInput
                  label="Headline"
                  value={content.instagramSection.headline}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      instagramSection: { ...prev.instagramSection, headline: v },
                    }))
                  }
                />
                <FieldInput
                  label="Subtitle"
                  value={content.instagramSection.subtitle}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      instagramSection: { ...prev.instagramSection, subtitle: v },
                    }))
                  }
                />
                <FieldInput
                  label="Username / Handle IG"
                  value={content.instagramSection.handle}
                  onChange={(v) =>
                    updateContent((prev) => ({
                      ...prev,
                      instagramSection: { ...prev.instagramSection, handle: v },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  Daftar Kartu Preview Instagram
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      instagramSection: {
                        ...prev.instagramSection,
                        posts: [
                          ...prev.instagramSection.posts,
                          {
                            url: content.global.instagramUrl,
                            title: "Judul Reel / Post Baru",
                            caption: "Ringkasan singkat isi konten Instagram.",
                            tag: "REELS",
                            thumbnailUrl: "",
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Kartu IG
                </button>
              </div>

              <div className="space-y-4">
                {content.instagramSection.posts.map((post, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                  >
                    {/* Live Mini Preview */}
                    <div className="md:col-span-4">
                      <p className="text-[11px] font-bold text-slate-500 mb-1.5">Live Preview</p>
                      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
                        <div className="relative aspect-[4/5] bg-gradient-to-br from-[#002233] via-[#003851] to-[#005073] p-3 flex flex-col justify-between text-white">
                          {post.thumbnailUrl && (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={post.thumbnailUrl}
                                alt={post.title}
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />
                            </>
                          )}
                          <span className="relative z-10 self-start px-2 py-0.5 rounded-full bg-brand-orange text-[#002233] text-[9px] font-extrabold uppercase">
                            {post.tag || "REELS"}
                          </span>
                          <div className="relative z-10 self-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </div>
                          <p className="relative z-10 text-xs font-extrabold line-clamp-2">
                            {post.title}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Editable Fields */}
                    <div className="md:col-span-8 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-700">
                          Post Instagram #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              instagramSection: {
                                ...prev.instagramSection,
                                posts: prev.instagramSection.posts.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <FieldInput
                          label="Judul / Hook di Kartu"
                          value={post.title}
                          onChange={(v) =>
                            updateContent((prev) => ({
                              ...prev,
                              instagramSection: {
                                ...prev.instagramSection,
                                posts: prev.instagramSection.posts.map((item, i) =>
                                  i === idx ? { ...item, title: v } : item
                                ),
                              },
                            }))
                          }
                        />
                        <FieldInput
                          label="Tag / Badge (misal: REELS • TIPS)"
                          value={post.tag}
                          onChange={(v) =>
                            updateContent((prev) => ({
                              ...prev,
                              instagramSection: {
                                ...prev.instagramSection,
                                posts: prev.instagramSection.posts.map((item, i) =>
                                  i === idx ? { ...item, tag: v } : item
                                ),
                              },
                            }))
                          }
                        />
                      </div>

                      <FieldInput
                        label="Link Post / Reel Instagram"
                        value={post.url}
                        placeholder="https://www.instagram.com/reel/..."
                        onChange={(v) =>
                          updateContent((prev) => ({
                            ...prev,
                            instagramSection: {
                              ...prev.instagramSection,
                              posts: prev.instagramSection.posts.map((item, i) =>
                                i === idx ? { ...item, url: v } : item
                              ),
                            },
                          }))
                        }
                      />

                      <FieldTextarea
                        label="Caption Singkat"
                        rows={2}
                        value={post.caption}
                        onChange={(v) =>
                          updateContent((prev) => ({
                            ...prev,
                            instagramSection: {
                              ...prev.instagramSection,
                              posts: prev.instagramSection.posts.map((item, i) =>
                                i === idx ? { ...item, caption: v } : item
                              ),
                            },
                          }))
                        }
                      />

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">
                          Gambar Cover / Thumbnail (Opsional — Upload atau Paste URL)
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={post.thumbnailUrl}
                            placeholder="/uploads/... atau https://..."
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                instagramSection: {
                                  ...prev.instagramSection,
                                  posts: prev.instagramSection.posts.map((item, i) =>
                                    i === idx ? { ...item, thumbnailUrl: e.target.value } : item
                                  ),
                                },
                              }))
                            }
                            className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#003851]"
                          />
                          <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#002233] text-white text-xs font-bold hover:bg-[#003851] cursor-pointer shrink-0">
                            {uploadingIdx === idx ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Upload className="w-3.5 h-3.5 text-brand-orange" />
                            )}
                            <span>{uploadingIdx === idx ? "Uploading..." : "Upload Cover"}</span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/gif"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleUploadInstagramThumb(idx, file);
                                e.target.value = "";
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionSection>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== Reusable UI Helpers ==================== */

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
        active ? "bg-[#002233] text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? "text-brand-orange" : ""}`} />
      <span>{label}</span>
    </button>
  );
}

function AccordionSection({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
      >
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
            open ? "rotate-180 text-[#003851]" : ""
          }`}
        />
      </button>
      {open && <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">{children}</div>}
    </div>
  );
}

function ButtonLinkPair({
  label,
  textValue,
  linkValue,
  onTextChange,
  onLinkChange,
  linkPlaceholder = "https://wa.me/... atau #section",
}: {
  label: string;
  textValue: string;
  linkValue: string;
  onTextChange: (v: string) => void;
  onLinkChange: (v: string) => void;
  linkPlaceholder?: string;
}) {
  return (
    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
      <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
        <Link2 className="w-3.5 h-3.5 text-brand-orange" />
        <span>{label}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FieldInput label="Teks Tombol" value={textValue} onChange={onTextChange} />
        <FieldInput
          label="Hyperlink / URL Tujuan"
          value={linkValue}
          onChange={onLinkChange}
          placeholder={linkPlaceholder}
        />
      </div>
    </div>
  );
}

function FieldInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-600 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#003851] focus:ring-2 focus:ring-[#003851]/15"
      />
    </div>
  );
}

function FieldTextarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-600 mb-1.5">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#003851] focus:ring-2 focus:ring-[#003851]/15"
      />
    </div>
  );
}

function StringListEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-600">{label}</label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Tambah
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => onChange(items.map((v, i) => (i === idx ? e.target.value : v)))}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#003851]"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
              title="Hapus"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TitleDescListEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: { title: string; description: string }[];
  onChange: (items: { title: string; description: string }[]) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {label} ({items.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, { title: "Judul Baru", description: "Deskripsi..." }])}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Tambah
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">#{idx + 1}</span>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="text-red-500 hover:text-red-700 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <FieldInput
            label="Judul"
            value={item.title}
            onChange={(v) =>
              onChange(items.map((it, i) => (i === idx ? { ...it, title: v } : it)))
            }
          />
          <FieldTextarea
            label="Deskripsi"
            rows={2}
            value={item.description}
            onChange={(v) =>
              onChange(items.map((it, i) => (i === idx ? { ...it, description: v } : it)))
            }
          />
        </div>
      ))}
    </div>
  );
}

function FaqListEditor({
  items,
  onChange,
}: {
  items: { question: string; answer: string }[];
  onChange: (items: { question: string; answer: string }[]) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          Daftar FAQ ({items.length})
        </span>
        <button
          type="button"
          onClick={() =>
            onChange([...items, { question: "Pertanyaan baru?", answer: "Jawaban singkat." }])
          }
          className="inline-flex items-center gap-1 text-xs font-bold text-[#003851] hover:underline cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Tambah FAQ
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">FAQ #{idx + 1}</span>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="text-red-500 hover:text-red-700 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <FieldInput
            label="Pertanyaan"
            value={item.question}
            onChange={(v) =>
              onChange(items.map((it, i) => (i === idx ? { ...it, question: v } : it)))
            }
          />
          <FieldTextarea
            label="Jawaban"
            rows={2}
            value={item.answer}
            onChange={(v) =>
              onChange(items.map((it, i) => (i === idx ? { ...it, answer: v } : it)))
            }
          />
        </div>
      ))}
    </div>
  );
}

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
        checked ? "bg-emerald-500" : "bg-slate-300"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition mt-0.5 ${
          checked ? "translate-x-5.5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}
