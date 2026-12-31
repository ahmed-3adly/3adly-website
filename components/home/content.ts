import experienceData from "@/data/experience.json";
import projectsData from "@/data/projects.json";
import type { Experience, Project } from "@/types";

export type Language = "en" | "ar";

const FEATURED_SLUG = "grosy-app";
/** Real client products first, because hiring managers look for them. */
const LIST_SLUGS = ["alkoupon", "fintech-platform", "campus-app", "music-rights-platform", "riseup-summit", "short-video"];

/** These covers are plain screens, so they get a quiet field: the colour comes from the product itself. */
export const SCREEN_FIELDS: Record<string, string | undefined> = {
  "fintech-platform": "var(--tint)",
  "music-rights-platform": "var(--tint)",
};

const projects = projectsData as Project[];
const experience = experienceData as Experience[];

const getProject = (slug: string) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`The home page needs the project "${slug}" in data/projects.json`);
  return project;
};

export const FEATURED_PROJECT = getProject(FEATURED_SLUG);
export const LISTED_PROJECTS = LIST_SLUGS.map(getProject);

export const getJobs = (language: Language) => experience.map(({ ar, ...en }) => ({ ...(language === "ar" ? ar : en), id: en.id }));

export const HOME_PATHS: Record<Language, string> = { en: "/", ar: "/ar" };
export const EMAIL = "info@3adly.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
export const BEHANCE_URL = "https://www.behance.net/3adly";

const EN = {
  title: "Ahmed Adly | Senior Product Designer, Arabic and English",
  description: "Senior product designer in Cairo. I design apps, websites and online stores that feel easy in Arabic and in English.",
  name: "Ahmed Adly",
  home: "Ahmed Adly, home",
  menu: "Main",
  links: { work: "Work", services: "Services", about: "About", contact: "Contact" },
  greeting: "Hi, I’m Ahmed.",
  headline: "I design apps in Arabic and English",
  lead: "I’m a senior product designer in Cairo. I make apps, websites and online stores that feel easy in both languages. I started out writing code, and I still use it to try my ideas.",
  portraitAlt: "Drawing of Ahmed Adly",
  phoneAlt: { en: "Grosy home screen in English", ar: "Grosy home screen in Arabic" },
  sliderLabel: "Drag to turn the screen from English to Arabic",
  featuredAction: "See the project",
  workTitle: "More work",
  workNote: "",
  servicesTitle: "How I can help",
  services: {
    languages: {
      name: "Apps and websites in two languages",
      summary: "Some things turn around in Arabic, and some must stay. I take care of both.",
      href: "/work/grosy-app",
      action: "See Grosy",
      proofAlt: "",
    },
    stores: {
      name: "Online stores",
      summary: "Easy to shop in, and easy to dress up for every season.",
      href: "/work/alkoupon",
      action: "See AlKoupon",
      proofAlt: "AlKoupon in Ramadan, on White Friday and at the end of the year",
    },
    systems: {
      name: "Design systems",
      summary: "Colours and parts that fit together, so every new page looks right.",
      href: "/work/alkoupon#design-system",
      action: "See the system",
      proofAlt: "The colours and corners of the AlKoupon design system",
    },
  },
  mirror: { turns: "Turns", stays: "Stays" },
  aboutTitle: "I started with code, then moved to design",
  about: "20\u00a0years on the web and more than 50\u00a0products. Here is the short version.",
  chapters: {
    comma: ", ",
    code: "2007, code",
    sites: "2015, design",
    company: "2018, products",
    sitesAlt: "Logos of the ten Dotmsr sites",
    screensAlt: "Screens from RiseUp Summit, Campus, Runout and Throughline",
  },
  contactTitle: "Have an\u00a0idea? Let’s\u00a0talk",
  contactText: "Send me a few words or a link, in Arabic or English. I’m open to freelance projects and to a full-time job.",
  copy: { idle: "Copy email", copied: "Copied", failed: "Could not copy" },
  credit: "Designed and built with AI.",
};

type HomeCopy = typeof EN;

const AR: HomeCopy = {
  title: "أحمد عدلي | مصمم منتجات أول، بالعربية والإنجليزية",
  description: "مصمم منتجات أول من القاهرة. أصمّم تطبيقات ومواقع ومتاجر سهلة بالعربي وبالإنجليزي.",
  name: "أحمد عدلي",
  home: "أحمد عدلي، الصفحة الرئيسية",
  menu: "القائمة الرئيسية",
  links: { work: "الأعمال", services: "الخدمات", about: "عني", contact: "تواصل" },
  greeting: "أهلا، أنا أحمد.",
  headline: "أصمّم تطبيقات بالعربي والإنجليزي",
  lead: "أنا مصمم منتجات أول من القاهرة. أصمّم تطبيقات ومواقع ومتاجر سهلة في اللغتين. بدأت بكتابة الكود، وما زلت أجرّب به أفكاري.",
  portraitAlt: "رسم لأحمد عدلي",
  phoneAlt: { en: "شاشة جروسي الرئيسية بالإنجليزية", ar: "شاشة جروسي الرئيسية بالعربية" },
  sliderLabel: "اسحب لتحويل الشاشة من الإنجليزية إلى العربية",
  featuredAction: "شاهد المشروع",
  workTitle: "أعمال أخرى",
  workNote: "صفحات المشاريع مكتوبة بالإنجليزية.",
  servicesTitle: "كيف أساعدك",
  services: {
    languages: {
      name: "تطبيقات ومواقع بلغتين",
      summary: "في العربي أشياء تنقلب وأشياء تبقى مكانها. أهتم بالاثنين.",
      href: "/work/grosy-app",
      action: "شاهد جروسي",
      proofAlt: "",
    },
    stores: {
      name: "متاجر إلكترونية",
      summary: "سهلة على المتسوق، وسهل تغيير شكلها كل موسم.",
      href: "/work/alkoupon",
      action: "شاهد الكوبون",
      proofAlt: "الكوبون في رمضان والجمعة البيضاء ونهاية العام",
    },
    systems: {
      name: "أنظمة التصميم",
      summary: "ألوان وأجزاء تناسب بعضها، فتبدو كل صفحة جديدة متناسقة.",
      href: "/work/alkoupon#design-system",
      action: "شاهد النظام",
      proofAlt: "ألوان وزوايا نظام تصميم الكوبون",
    },
  },
  mirror: { turns: "ينقلب", stays: "يبقى" },
  aboutTitle: "بدأت بالكود، ثم انتقلت إلى التصميم",
  about: "20\u00a0عاما على الويب وأكثر من 50\u00a0منتجا. وهذه القصة باختصار.",
  chapters: {
    comma: "، ",
    code: "2007، الكود",
    sites: "2015، التصميم",
    company: "2018، المنتجات",
    sitesAlt: "شعارات مواقع دوت مصر العشرة",
    screensAlt: "شاشات من قمة رايز أب وCampus وRunout وThroughline",
  },
  contactTitle: "عندك فكرة؟ لنتحدث\u00a0عنها",
  contactText: "أرسل لي كلمتين أو رابطا، بالعربي أو بالإنجليزي. متاح لمشاريع حرة ولوظيفة بدوام كامل.",
  copy: { idle: "انسخ البريد", copied: "تم النسخ", failed: "تعذر النسخ" },
  credit: "صُمّم وبُني بمساعدة الذكاء الاصطناعي.",
};

export const HOME_COPY: Record<Language, HomeCopy> = { en: EN, ar: AR };
