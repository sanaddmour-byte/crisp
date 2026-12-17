import type { Localized } from "./i18n";

// Values in [square brackets] are placeholders to replace before launch.
export const site = {
  email: "[contact@crispyieldpartners.com]",
  phone: "[+962 7X XXX XXXX]",
  linkedin: "", // e.g. https://www.linkedin.com/in/... (left empty until confirmed)
  legalName: "[Crisp Yield Partners LLC]",
  registration: "[Companies Control Department reg. no.]",
  address: "[Office address, Amman, Jordan]",
};

export const brand: Localized<{ name: string; tagline: string }> = {
  en: { name: "Crisp Yield Partners", tagline: "Construction capital advisory" },
  ar: { name: "كرسب ييلد بارتنرز", tagline: "استشارات رأس المال في قطاع الإنشاءات" },
};

export const founder: Localized<{ name: string; role: string }> = {
  en: { name: "Sanad Dmour", role: "Founder" },
  // Arabic spelling of the name to be confirmed by Sanad.
  ar: { name: "[سند ضمور]", role: "المؤسس" },
};

export type NavItem = { label: string; path: string; description?: string };

export const nav: Localized<{
  expertise: { label: string; items: NavItem[]; all: string };
  links: NavItem[];
  cta: string;
  language: string;
  skip: string;
  menu: string;
  close: string;
}> = {
  en: {
    expertise: {
      label: "Expertise",
      all: "All expertise",
      items: [
        { label: "Technical Due Diligence", path: "/expertise/technical-due-diligence", description: "Independent review of specs, contractors and progress." },
        { label: "Capital & Feasibility", path: "/expertise/capital-feasibility", description: "Models and market reads before capital is committed." },
        { label: "Operations & Turnarounds", path: "/expertise/operations", description: "Ready-mix, precast and contractor performance." },
        { label: "Red Flag Audit", path: "/red-flag-audit", description: "A fixed-fee diagnostic in [5] working days." },
      ],
    },
    links: [
      { label: "Track record", path: "/track-record" },
      { label: "Insights", path: "/insights" },
      { label: "About", path: "/about" },
      { label: "Contact", path: "/contact" },
    ],
    cta: "Book a Red Flag Audit",
    language: "العربية",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
  },
  ar: {
    expertise: {
      label: "الخبرات",
      all: "جميع الخبرات",
      items: [
        { label: "العناية الفنية الواجبة", path: "/expertise/technical-due-diligence", description: "مراجعة مستقلة للمواصفات والمقاولين وسير العمل." },
        { label: "رأس المال ودراسات الجدوى", path: "/expertise/capital-feasibility", description: "نماذج مالية وقراءة للسوق قبل الالتزام برأس المال." },
        { label: "العمليات وإعادة الهيكلة", path: "/expertise/operations", description: "أداء مصانع الخرسانة الجاهزة والمسبقة الصب والمقاولين." },
        { label: "تدقيق الإشارات الحمراء", path: "/red-flag-audit", description: "تشخيص بأتعاب ثابتة خلال [5] أيام عمل." },
      ],
    },
    links: [
      { label: "سجل الأعمال", path: "/track-record" },
      { label: "رؤى", path: "/insights" },
      { label: "من نحن", path: "/about" },
      { label: "تواصل معنا", path: "/contact" },
    ],
    cta: "احجز تدقيق الإشارات الحمراء",
    language: "English",
    skip: "انتقل إلى المحتوى",
    menu: "القائمة",
    close: "إغلاق",
  },
};

export const footer: Localized<{
  blurb: string;
  independence: string;
  privacy: string;
  terms: string;
  rights: string;
}> = {
  en: {
    blurb: "Independent construction capital advisory for owners, investors and operators in Jordan and the GCC.",
    independence:
      "Independence: Crisp Yield Partners is not paid by any contractor or materials supplier for the advice it gives. Any engagement that touches a product the founder has worked on is declared to the client in writing.",
    privacy: "Privacy",
    terms: "Terms",
    rights: "All rights reserved.",
  },
  ar: {
    blurb: "استشارات مستقلة لرأس المال في قطاع الإنشاءات لملاك المشاريع والمستثمرين والمشغلين في الأردن ودول الخليج.",
    independence:
      "الاستقلالية: لا تتقاضى كرسب ييلد بارتنرز أي مقابل من مقاول أو مورد مواد عن المشورة التي تقدمها، ويُفصَح للعميل كتابيًا عن أي تكليف يتعلق بمنتج عمل عليه المؤسس.",
    privacy: "الخصوصية",
    terms: "الشروط",
    rights: "جميع الحقوق محفوظة.",
  },
};
