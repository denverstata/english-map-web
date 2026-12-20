"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronDown,
  ArrowDown,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  X,
  Play,
  ExternalLink,
} from "lucide-react";
import FluencyCoreCanvas from "@/components/FluencyCoreCanvas";
import type { SiteContent } from "@/types/content";

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) {
    return <span className={className}>{children}</span>;
  }
  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function LandingPageClient({ content }: { content: SiteContent }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const secretTapRef = useRef<{ count: number; lastTap: number }>({ count: 0, lastTap: 0 });

  const { scrollY, scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  // Hidden keyboard shortcut (Cmd+Shift+A / Ctrl+Shift+A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        router.push("/admin");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  // Hidden 5x tap on copyright text
  const handleSecretTap = () => {
    const now = Date.now();
    if (now - secretTapRef.current.lastTap > 1200) {
      secretTapRef.current.count = 1;
    } else {
      secretTapRef.current.count += 1;
    }
    secretTapRef.current.lastTap = now;
    if (secretTapRef.current.count >= 5) {
      secretTapRef.current.count = 0;
      router.push("/admin");
    }
  };

  // Original signature background shifts
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.45, 0.55, 1],
    ["#002b3d", "#002b3d", "#F8FAFC", "#F8FAFC", "#002b3d", "#002b3d"]
  );

  const textColor = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.45, 0.55, 1],
    ["#F8FAFC", "#F8FAFC", "#003851", "#003851", "#F8FAFC", "#F8FAFC"]
  );

  const navBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(248, 250, 252, 0)", "rgba(248, 250, 252, 0.95)"]
  );

  const headerTextColor = useTransform(scrollY, [0, 100], ["#F8FAFC", "#003851"]);

  const logoScale = useSpring(useTransform(scrollY, [0, 300], [1, 0.85]), {
    stiffness: 100,
    damping: 20,
  });
  const pathHeight = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 50,
    damping: 20,
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });

  const activePrograms = content.programs.filter((p) => p.isActive);
  const showPromoBar = content.promoBar.enabled && !bannerDismissed;

  return (
    <motion.div
      ref={containerRef}
      style={{ backgroundColor, color: textColor }}
      className="flex flex-col min-h-screen font-sans selection:bg-brand-orange/30 selection:text-brand-astronaut overflow-x-hidden transition-colors duration-[1.5s] ease-in-out relative"
    >
      {/* Fixed Fluency Core Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-30">
        <FluencyCoreCanvas progress={smoothProgress} />
      </div>

      {/* Dynamic Roadmap Line - Scroll Progress Indicator */}
      <div className="fixed left-6 md:left-12 top-0 bottom-0 w-[2px] bg-current/10 z-0 pointer-events-none hidden md:block">
        <motion.div style={{ height: pathHeight }} className="w-full bg-brand-orange relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-brand-orange shadow-[0_0_15px_rgba(255,107,107,0.8)]" />
        </motion.div>
      </div>

      {/* Fixed Header + Optional Promo Strip */}
      <div className="fixed top-0 w-full z-50">
        <AnimatePresence>
          {showPromoBar && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-gradient-to-r from-[#d9843b] via-brand-orange to-[#e59852] text-[#002233]"
            >
              <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold relative pr-10">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#002233] text-brand-orange text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase shrink-0">
                  <Sparkles className="w-3 h-3" />
                  {content.promoBar.badge}
                </span>
                <span className="truncate sm:whitespace-normal text-center">
                  {content.promoBar.text}
                </span>
                {content.promoBar.ctaText && (
                  <SmartLink
                    href={content.promoBar.ctaLink}
                    className="hidden sm:inline-flex items-center gap-1 underline underline-offset-4 font-extrabold hover:opacity-80 shrink-0"
                  >
                    {content.promoBar.ctaText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </SmartLink>
                )}
                <button
                  type="button"
                  onClick={() => setBannerDismissed(true)}
                  aria-label="Tutup pengumuman"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.header
          style={{ backgroundColor: navBg, color: headerTextColor }}
          className="w-full backdrop-blur-2xl border-b border-black/5 transition-all duration-300"
        >
          <nav className="max-w-7xl mx-auto px-6 md:pl-24 h-20 sm:h-24 flex items-center justify-between">
            <motion.div style={{ scale: logoScale }} className="flex flex-col origin-left">
              <a href="#top" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-sm border border-brand-astronaut/10">
                  <Image
                    src="/logo.png"
                    alt={`${content.global.brandName} Logo`}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-extrabold text-xl sm:text-2xl tracking-tighter uppercase text-current">
                  {content.global.brandName}
                </span>
              </a>
              <motion.span
                initial={false}
                animate={{ opacity: scrolled ? 1 : 0, height: scrolled ? "auto" : 0 }}
                className="text-[10px] font-bold text-brand-orange uppercase tracking-[0.2em] mt-1 ml-[52px] hidden md:block overflow-hidden"
              >
                {content.global.tagline}
              </motion.span>
            </motion.div>

            <div className="hidden md:flex items-center gap-10">
              <a
                href="#classes"
                className="text-sm font-bold opacity-75 hover:opacity-100 hover:text-brand-orange transition-colors"
              >
                Classes
              </a>
              {content.faqSection.enabled && (
                <a
                  href="#faq"
                  className="text-sm font-bold opacity-75 hover:opacity-100 hover:text-brand-orange transition-colors"
                >
                  FAQ
                </a>
              )}
              <SmartLink
                href={content.global.navCtaLink}
                className="bg-brand-orange text-white py-2.5 px-6 rounded-full text-sm font-bold hover:bg-[#e09150] transition-colors shadow-lg shadow-brand-orange/20"
              >
                {content.global.navCtaText}
              </SmartLink>
            </div>
          </nav>
        </motion.header>
      </div>

      <main id="top" className="relative z-10 w-full">
        {/* Section 1: Giant Logo Opening */}
        <section className="w-full h-screen flex flex-col items-center justify-center px-6 relative snap-start text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-extrabold tracking-tighter leading-none text-brand-orange uppercase">
              {content.opening.title}
            </h1>
            <p className="text-2xl md:text-4xl font-bold opacity-70 tracking-widest uppercase mt-4">
              {content.opening.subtitle}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-20 flex flex-col items-center gap-3 text-brand-orange font-bold animate-bounce"
          >
            <ArrowDown className="w-8 h-8" />
          </motion.div>
        </section>

        {/* Section 2: Intro / Grand Opening */}
        <section className="w-full h-screen flex flex-col items-center justify-center px-6 relative snap-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center flex flex-col items-center"
          >
            <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-extrabold tracking-tighter leading-[1.1] mb-6">
              {content.intro.headlineLine1}
              <br />
              {content.intro.headlineLine2}
            </h2>
            <p className="text-xl md:text-2xl font-medium opacity-60 mt-6 max-w-2xl mx-auto">
              {content.intro.subtitle}
            </p>
          </motion.div>
        </section>

        {/* Section 3: Value Proposition Hero */}
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center py-20 px-6 gap-12 max-w-5xl mx-auto">
          <div className="relative z-10 space-y-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.05]"
            >
              {content.valueProp.headlineLine1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-[#ff6b6b]">
                {content.valueProp.headlineHighlight}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="text-xl md:text-2xl opacity-70 leading-relaxed font-medium max-w-2xl mx-auto whitespace-pre-line"
            >
              {content.valueProp.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <SmartLink
                href={content.valueProp.primaryCtaLink}
                className="w-full sm:w-auto text-center px-10 py-4 bg-brand-orange text-white rounded-full font-bold text-lg hover:bg-[#e09150] transition-colors shadow-xl shadow-brand-orange/20"
              >
                {content.valueProp.primaryCtaText}
              </SmartLink>
              <SmartLink
                href={content.valueProp.secondaryCtaLink}
                className="w-full sm:w-auto text-center px-10 py-4 bg-transparent text-current rounded-full font-bold text-lg border-2 border-current/20 hover:bg-current/5 transition-colors flex items-center justify-center gap-2"
              >
                {content.valueProp.secondaryCtaText}
              </SmartLink>
            </motion.div>
          </div>
        </section>

        {/* Section 4: Katalog Kelas & Program Tersedia */}
        <section id="classes" className="py-32 px-6 md:pl-24">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
              >
                {content.classesSection.headline}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1 }}
                className="text-2xl opacity-60 font-medium max-w-2xl mx-auto"
              >
                {content.classesSection.subtitle}
              </motion.p>
            </div>

            {activePrograms.length === 0 ? (
              <div className="text-center opacity-70 text-lg font-medium py-12">
                Program kelas terbaru akan segera dibuka. Hubungi kami via WhatsApp untuk info batch
                terdekat.
              </div>
            ) : (
              <div
                className={
                  activePrograms.length === 1
                    ? "flex justify-center"
                    : "grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
                }
              >
                {activePrograms.map((program) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                    className={`bg-brand-astronaut text-white rounded-[40px] p-8 sm:p-10 relative overflow-hidden shadow-2xl flex flex-col group ${
                      activePrograms.length === 1 ? "w-full max-w-2xl" : "w-full"
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-orange/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative z-10 flex-1 flex flex-col">
                      <div className="inline-block px-5 py-2 bg-brand-orange text-white rounded-full text-xs font-bold tracking-widest uppercase mb-7 self-start">
                        {program.badge}
                      </div>

                      <h3 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
                        {program.title}
                      </h3>
                      <p className="text-base sm:text-lg opacity-85 mb-6 font-medium leading-relaxed whitespace-pre-line">
                        {program.shortDescription}
                      </p>

                      <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/10 flex-1 space-y-5 text-sm sm:text-base font-medium">
                        <div>
                          <strong className="text-brand-orange block mb-1.5 text-base sm:text-lg">
                            Investasi Program:
                          </strong>
                          <div className="flex items-baseline gap-3 flex-wrap">
                            <span className="text-3xl font-extrabold text-white">
                              {program.promoPrice}
                            </span>
                            {program.normalPrice && (
                              <span className="text-base line-through opacity-55">
                                {program.normalPrice}
                              </span>
                            )}
                          </div>
                          {program.promoNote && (
                            <p className="text-xs sm:text-sm text-brand-orange/90 mt-1.5 font-semibold">
                              {program.promoNote}
                            </p>
                          )}
                        </div>

                        <div>
                          <strong className="text-brand-orange block mb-1 text-base sm:text-lg">
                            Jadwal &amp; Format:
                          </strong>
                          <p className="opacity-90">{program.scheduleSummary}</p>
                          <p className="opacity-75 text-sm mt-0.5">{program.formatSummary}</p>
                        </div>

                        {program.cardHighlights.length > 0 && (
                          <div>
                            <strong className="text-brand-orange block mb-2.5 text-base sm:text-lg">
                              Yang Kamu Dapatkan:
                            </strong>
                            <ul className="space-y-2 opacity-90 text-sm sm:text-base leading-relaxed">
                              {program.cardHighlights.map((item, i) => (
                                <li key={i} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-1" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          href={`/program/${program.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-orange text-white py-4 px-6 rounded-full font-bold text-base sm:text-lg hover:bg-[#e09150] transition-colors shadow-lg"
                        >
                          <span>{program.detailButtonText || "Lihat Detail Program"}</span>
                          <ArrowRight className="w-5 h-5" />
                        </Link>
                        <SmartLink
                          href={program.registerButtonLink}
                          className="sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full font-bold text-base border-2 border-white/25 text-white hover:bg-white/10 transition-colors"
                        >
                          {program.registerButtonText || "Daftar Sekarang"}
                        </SmartLink>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 5: Testimonials */}
        {content.testimonialsSection.enabled && content.testimonialsSection.items.length > 0 && (
          <section className="py-32 px-6 md:pl-24 border-t border-current/5 text-current relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-20">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
                >
                  {content.testimonialsSection.headline}
                </motion.h2>
                <p className="text-2xl opacity-70 font-medium">
                  {content.testimonialsSection.subtitle}
                </p>
              </div>

              <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {content.testimonialsSection.items.map((item, idx) => (
                  <TestimonialCard
                    key={idx}
                    text={item.text}
                    author={item.author}
                    role={item.role}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 6: Instagram Feed (Anti-Error Preview Cards) */}
        {content.instagramSection.enabled && content.instagramSection.posts.length > 0 && (
          <section className="py-32 px-6 md:pl-24 overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
                >
                  {content.instagramSection.headline}
                </motion.h2>
                <p className="text-xl opacity-70 font-medium">
                  {content.instagramSection.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {content.instagramSection.posts.map((post, idx) => (
                  <motion.a
                    key={idx}
                    href={post.url || content.global.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="group rounded-[30px] bg-white text-brand-astronaut border border-brand-astronaut/10 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
                  >
                    {/* Card Header */}
                    <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-brand-orange/40 bg-white shrink-0">
                          <Image src="/logo.png" alt="English Map" width={32} height={32} />
                        </div>
                        <span className="font-extrabold text-sm truncate">
                          {content.instagramSection.handle || "@englishmap.id"}
                        </span>
                      </div>
                      <InstagramIcon className="w-4 h-4 text-slate-400 group-hover:text-brand-orange transition-colors shrink-0" />
                    </div>

                    {/* Visual Preview Cover */}
                    <div className="relative aspect-[4/5] w-full bg-gradient-to-br from-[#002233] via-[#003851] to-[#005073] overflow-hidden flex flex-col justify-between p-6 text-white">
                      {post.thumbnailUrl ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.thumbnailUrl}
                            alt={post.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,164,96,0.28),transparent_55%)]" />
                      )}

                      <div className="relative z-10 flex items-center justify-between">
                        {post.tag && (
                          <span className="px-3 py-1 rounded-full bg-brand-orange text-[#002233] text-[11px] font-extrabold tracking-widest uppercase">
                            {post.tag}
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 flex items-center justify-center my-auto">
                        <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-[#002233] transition-all shadow-xl">
                          <Play className="w-7 h-7 fill-current ml-1" />
                        </div>
                      </div>

                      <div className="relative z-10">
                        <h3 className="text-xl font-extrabold leading-snug line-clamp-2 drop-shadow-sm">
                          {post.title}
                        </h3>
                      </div>
                    </div>

                    {/* Caption & Link Footer */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 font-medium whitespace-pre-line">
                        {post.caption}
                      </p>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-astronaut group-hover:text-brand-orange transition-colors">
                        <span>Buka di Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 7: FAQ Umum */}
        {content.faqSection.enabled && content.faqSection.items.length > 0 && (
          <section id="faq" className="py-32 px-6 md:pl-24">
            <div className="max-w-3xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-4xl md:text-6xl font-extrabold text-center tracking-tight mb-16"
              >
                {content.faqSection.headline}
              </motion.h2>

              <div className="space-y-4">
                {content.faqSection.items.map((faq, idx) => (
                  <FaqItem key={idx} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 8: Final CTA */}
        <section className="py-20 px-6 md:pl-24 pb-40">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-white text-brand-astronaut rounded-[48px] p-12 md:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-brand-astronaut/10 relative overflow-hidden"
            >
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-8">
                  <WhatsAppIcon className="w-10 h-10 fill-[#25D366]" />
                </div>

                <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight">
                  {content.finalCta.headline}
                </h2>
                <p className="text-2xl opacity-70 mb-10 max-w-xl mx-auto font-medium leading-relaxed text-brand-astronaut whitespace-pre-line">
                  {content.finalCta.description}
                </p>

                <div className="flex flex-col items-center justify-center gap-6">
                  <SmartLink
                    href={content.finalCta.ctaLink}
                    className="group inline-flex items-center justify-center gap-3 bg-brand-astronaut text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-[#002230] hover:-translate-y-1 transition-all duration-300 shadow-xl"
                  >
                    {content.finalCta.ctaText}{" "}
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </SmartLink>

                  {content.finalCta.badgeText && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/10 text-brand-orange rounded-full text-sm font-bold tracking-widest uppercase mt-4">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange" />
                      </span>
                      {content.finalCta.badgeText}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer (NO visible admin button) */}
      <footer className="py-12 border-t border-current/10 relative z-10 bg-inherit">
        <div className="max-w-7xl mx-auto px-6 md:pl-24 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg overflow-hidden bg-white border border-current/10">
              <Image src="/logo.png" alt="Logo" width={32} height={32} />
            </div>
            <span className="font-extrabold tracking-tighter uppercase opacity-80">
              {content.global.brandName}
            </span>
          </div>
          <div className="flex items-center gap-8 font-bold opacity-70">
            <a
              href={content.global.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-orange transition-colors flex items-center gap-2"
            >
              <InstagramIcon className="w-5 h-5" /> Instagram
            </a>
            <SmartLink
              href={content.global.whatsappLink}
              className="hover:text-brand-orange transition-colors"
            >
              WhatsApp
            </SmartLink>
          </div>
          <div
            onClick={handleSecretTap}
            className="text-sm opacity-50 font-medium select-none cursor-default"
          >
            © {new Date().getFullYear()} English Map Indonesia.
          </div>
        </div>
      </footer>
    </motion.div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-current/10 rounded-3xl bg-white overflow-hidden text-brand-astronaut"
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none cursor-pointer"
      >
        <h3 className="text-xl md:text-2xl font-bold tracking-tight pr-8">{question}</h3>
        <ChevronDown
          className={`w-6 h-6 shrink-0 transition-transform duration-300 opacity-50 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 md:px-8 pb-8 pt-2 text-lg md:text-xl opacity-70 font-medium leading-relaxed whitespace-pre-line">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TestimonialCard({ text, author, role }: { text: string; author: string; role: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 md:p-10 rounded-[32px] bg-white border border-brand-astronaut/10 shadow-sm hover:shadow-xl transition-shadow break-inside-avoid text-brand-astronaut"
    >
      <div className="flex gap-1 mb-6 text-brand-orange">
        <Star className="w-5 h-5 fill-current" />
        <Star className="w-5 h-5 fill-current" />
        <Star className="w-5 h-5 fill-current" />
        <Star className="w-5 h-5 fill-current" />
        <Star className="w-5 h-5 fill-current" />
      </div>
      <p className="text-xl font-medium leading-relaxed opacity-80 mb-8 whitespace-pre-line">&quot;{text}&quot;</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold text-xl">
          {author.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-lg">{author}</p>
          <p className="opacity-50 font-medium text-sm uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
