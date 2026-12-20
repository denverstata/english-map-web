"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { ProgramItem, SiteContent } from "@/types/content";

export default function ProgramDetailClient({
  program,
  global,
}: {
  program: ProgramItem;
  global: SiteContent["global"];
}) {
  const d = program.detail;

  return (
    <div className="min-h-screen flex flex-col bg-[#002233] text-slate-50 font-sans selection:bg-brand-orange/30 selection:text-white overflow-x-hidden">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#002233]/90 border-b border-white/10">
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/#classes"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-bold text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-brand-orange" />
              <span>Kembali</span>
            </Link>
            <Link href="/" className="hidden sm:flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shrink-0">
                <Image src="/logo.png" alt={global.brandName} width={36} height={36} />
              </div>
              <span className="font-extrabold tracking-tight uppercase text-white truncate">
                {global.brandName}
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-200">
            <a href="#problem" className="hover:text-brand-orange transition-colors">
              Tantangan
            </a>
            <a href="#solution" className="hover:text-brand-orange transition-colors">
              Solusi
            </a>
            <a href="#curriculum" className="hover:text-brand-orange transition-colors">
              Kurikulum
            </a>
            <a href="#schedule" className="hover:text-brand-orange transition-colors">
              Jadwal
            </a>
            <a href="#offer" className="hover:text-brand-orange transition-colors">
              Harga
            </a>
            <a href="#faq" className="hover:text-brand-orange transition-colors">
              FAQ
            </a>
          </div>

          <a
            href={d.hero.primaryCtaLink || program.registerButtonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-orange text-[#002233] py-2.5 px-5 rounded-full text-xs sm:text-sm font-extrabold hover:brightness-110 transition-all shadow-lg shadow-brand-orange/25 shrink-0"
          >
            {d.offer.promoPrice ? `Daftar (${d.offer.promoPrice})` : "Daftar Sekarang"}
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="pt-16 pb-24 sm:pt-24 sm:pb-32 px-5 sm:px-8">
          <div className="max-w-5xl mx-auto text-center">
            {d.hero.eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/15 border border-brand-orange/35 text-brand-orange text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-8"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{d.hero.eyebrow}</span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-white mb-7"
            >
              {d.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10 font-medium whitespace-pre-line"
            >
              {d.hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href={d.hero.primaryCtaLink || program.registerButtonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-brand-orange text-[#002233] font-extrabold text-base sm:text-lg hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-xl shadow-brand-orange/25"
              >
                <span>{d.hero.primaryCtaText}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#curriculum"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-bold text-base sm:text-lg hover:bg-white/10 transition-all"
              >
                Lihat Kurikulum
              </a>
            </motion.div>

            {d.hero.microCopy && (
              <p className="mt-6 text-xs sm:text-sm font-semibold text-slate-300/90">
                {d.hero.microCopy}
              </p>
            )}
          </div>
        </section>

        {/* 2. PROBLEM SECTION */}
        <section id="problem" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#F8FAFC] text-brand-astronaut">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-astronaut/10 text-brand-astronaut text-xs font-extrabold tracking-widest uppercase mb-4">
                Tantangan Pemula
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
                {d.problem.headline}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                {d.problem.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {d.problem.points.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-sm flex gap-4 items-start"
                >
                  <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-brand-astronaut mb-2">
                      {point.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SOLUTION SECTION */}
        <section id="solution" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#002b3d] text-white">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-extrabold tracking-widest uppercase mb-4">
                Solusi Terstruktur
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
                {d.solution.headline}
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium whitespace-pre-line">
                {d.solution.intro}
              </p>
            </div>

            {d.solution.subheading && (
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-orange text-center mb-8">
                {d.solution.subheading}
              </h3>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {d.solution.pillars.map((pillar, idx) => {
                const Icon = idx === 0 ? Users : idx === 1 ? BookOpen : Compass;
                return (
                  <div
                    key={idx}
                    className="rounded-3xl bg-white/5 border border-white/10 p-8 hover:border-brand-orange/40 transition-colors flex flex-col"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-extrabold text-white mb-3">{pillar.title}</h4>
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base flex-1 whitespace-pre-line">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CURRICULUM SECTION */}
        <section id="curriculum" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#F8FAFC] text-brand-astronaut">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/15 text-[#b86722] text-xs font-extrabold tracking-widest uppercase mb-4">
                Kurikulum Program
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                {d.curriculum.headline}
              </h2>
              {d.curriculum.subtitle && (
                <p className="text-sm sm:text-base text-slate-600 font-medium whitespace-pre-line">
                  {d.curriculum.subtitle}
                </p>
              )}
            </div>

            <div className="space-y-5">
              {d.curriculum.phases.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row gap-5 sm:items-start"
                >
                  <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:w-40 shrink-0">
                    <span className="px-3.5 py-1 rounded-full bg-brand-astronaut text-white text-xs font-extrabold uppercase tracking-wider">
                      {item.phase}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#c97328]">
                      {item.sessions}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold text-brand-astronaut mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SCHEDULE & TARGET AUDIENCE */}
        <section id="schedule" className="py-20 sm:py-28 px-5 sm:px-8 bg-white text-brand-astronaut">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-brand-astronaut text-white rounded-[32px] p-8 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-extrabold uppercase tracking-widest mb-4">
                  {d.scheduleAudience.scheduleSubtitle}
                </span>
                <h2 className="text-3xl font-extrabold mb-8">{d.scheduleAudience.scheduleTitle}</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-brand-orange shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-bold">
                        Mulai Kelas
                      </p>
                      <p className="text-xl font-extrabold mt-0.5">{d.scheduleAudience.startDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-brand-orange shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-bold">
                        Hari Belajar
                      </p>
                      <p className="text-xl font-extrabold mt-0.5">{d.scheduleAudience.days}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-brand-orange shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300 font-bold">
                        Waktu
                      </p>
                      <p className="text-xl font-extrabold mt-0.5">{d.scheduleAudience.time}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F8FAFC] rounded-[32px] p-8 sm:p-10 border border-slate-200 flex flex-col justify-center">
              <span className="inline-block self-start px-3.5 py-1 rounded-full bg-brand-astronaut/10 text-brand-astronaut text-xs font-extrabold uppercase tracking-widest mb-4">
                Target Peserta
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-7 leading-snug">
                {d.scheduleAudience.audienceTitle}
              </h2>
              <ul className="space-y-5">
                {d.scheduleAudience.audienceItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#d9843b] shrink-0 mt-0.5" />
                    <span className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. OFFER & PRICING */}
        <section id="offer" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#002233] text-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-extrabold tracking-widest uppercase mb-4">
                Penawaran Program
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {d.offer.headline}
              </h2>
            </div>

            <div className="rounded-[36px] bg-gradient-to-br from-[#003851] to-[#002436] border border-brand-orange/35 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
                <h3 className="text-xl font-extrabold text-brand-orange mb-6">
                  {d.offer.subheading}
                </h3>
                <ul className="space-y-4">
                  {d.offer.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                      <span className="text-slate-100 font-medium text-sm sm:text-base leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 bg-black/20 flex flex-col justify-center text-center">
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand-orange mb-2">
                  {d.offer.priceLabel}
                </p>
                {d.offer.normalPrice && (
                  <p className="text-xl text-slate-400 line-through font-bold">
                    {d.offer.normalPrice}
                  </p>
                )}
                <p className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight my-2">
                  {d.offer.promoPrice}
                </p>
                {d.offer.promoNote && (
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-3 mb-8 whitespace-pre-line">
                    {d.offer.promoNote}
                  </p>
                )}

                <a
                  href={d.offer.ctaLink || program.registerButtonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-orange text-[#002233] py-4 px-6 rounded-full font-extrabold text-base sm:text-lg hover:brightness-110 transition-all shadow-xl shadow-brand-orange/25"
                >
                  <span>{d.offer.ctaText}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <div className="mt-5 inline-flex items-center justify-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-brand-orange" />
                  <span>Konfirmasi pendaftaran langsung &amp; cepat</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ PROGRAM */}
        {d.faq.items.length > 0 && (
          <section id="faq" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#F8FAFC] text-brand-astronaut">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-astronaut/10 text-brand-astronaut text-xs font-extrabold tracking-widest uppercase mb-4">
                  FAQ Program
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                  {d.faq.headline}
                </h2>
              </div>
              <div className="space-y-4">
                {d.faq.items.map((item, idx) => (
                  <DetailFaqItem key={idx} question={item.question} answer={item.answer} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 8. FINAL CTA */}
        <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#002233] text-white">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-[40px] bg-white text-brand-astronaut p-9 sm:p-14 md:p-16 text-center shadow-2xl border border-slate-200">
              {d.finalCta.badgeText && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-orange/15 text-[#b86722] text-xs font-extrabold uppercase tracking-widest mb-6">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange" />
                  </span>
                  {d.finalCta.badgeText}
                </div>
              )}

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
                {d.finalCta.headline}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium mb-10 whitespace-pre-line">
                {d.finalCta.description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={d.finalCta.ctaLink || program.registerButtonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-brand-astronaut text-white px-9 py-4 sm:py-5 rounded-full text-base sm:text-lg font-extrabold hover:bg-[#004a6b] transition-all shadow-xl"
                >
                  <span>{d.finalCta.ctaText}</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Link
                  href="/#classes"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-brand-astronaut/20 text-brand-astronaut font-bold text-base hover:bg-slate-50 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Lihat Program Lainnya</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function DetailFaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none gap-4 cursor-pointer"
      >
        <h3 className="text-base sm:text-lg font-extrabold text-brand-astronaut">{question}</h3>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-brand-orange" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed font-medium whitespace-pre-line">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
