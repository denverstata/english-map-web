export interface PainPoint {
  title: string;
  description: string;
}

export interface SolutionPillar {
  title: string;
  description: string;
}

export interface CurriculumPhase {
  phase: string;
  sessions: string;
  title: string;
  description: string;
}

export interface FaqItemData {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  text: string;
  author: string;
  role: string;
}

export interface InstagramPostItem {
  url: string;
  title: string;
  caption: string;
  tag: string;
  thumbnailUrl: string;
}

export interface ProgramDetailContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    microCopy: string;
  };
  problem: {
    headline: string;
    intro: string;
    points: PainPoint[];
  };
  solution: {
    headline: string;
    intro: string;
    subheading: string;
    pillars: SolutionPillar[];
  };
  curriculum: {
    headline: string;
    subtitle: string;
    phases: CurriculumPhase[];
  };
  scheduleAudience: {
    scheduleTitle: string;
    scheduleSubtitle: string;
    startDate: string;
    days: string;
    time: string;
    audienceTitle: string;
    audienceItems: string[];
  };
  offer: {
    headline: string;
    subheading: string;
    benefits: string[];
    priceLabel: string;
    normalPrice: string;
    promoPrice: string;
    promoNote: string;
    ctaText: string;
    ctaLink: string;
  };
  faq: {
    headline: string;
    items: FaqItemData[];
  };
  finalCta: {
    headline: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    badgeText: string;
  };
}

export interface ProgramItem {
  id: string;
  slug: string;
  isActive: boolean;
  isFeatured: boolean;
  // Homepage Catalog Card Summary
  badge: string;
  title: string;
  shortDescription: string;
  normalPrice: string;
  promoPrice: string;
  promoNote: string;
  scheduleSummary: string;
  formatSummary: string;
  cardHighlights: string[];
  detailButtonText: string;
  registerButtonText: string;
  registerButtonLink: string;
  // Full Program Detail Page (/program/[slug])
  detail: ProgramDetailContent;
}

export interface SiteContent {
  global: {
    brandName: string;
    tagline: string;
    navCtaText: string;
    navCtaLink: string;
    whatsappLink: string;
    instagramUrl: string;
  };
  promoBar: {
    enabled: boolean;
    badge: string;
    text: string;
    ctaText: string;
    ctaLink: string;
  };
  opening: {
    title: string;
    subtitle: string;
  };
  intro: {
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
  };
  valueProp: {
    headlineLine1: string;
    headlineHighlight: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
  };
  classesSection: {
    headline: string;
    subtitle: string;
  };
  programs: ProgramItem[];
  testimonialsSection: {
    enabled: boolean;
    headline: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  instagramSection: {
    enabled: boolean;
    headline: string;
    subtitle: string;
    handle: string;
    posts: InstagramPostItem[];
  };
  faqSection: {
    enabled: boolean;
    headline: string;
    items: FaqItemData[];
  };
  finalCta: {
    headline: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    badgeText: string;
  };
}
