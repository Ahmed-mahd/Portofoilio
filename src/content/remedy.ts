import type { Entry } from "./types";

export const researchText = {
  title: { ar: "الأبحاث", en: "Research" },
  intro: {
    ar: "الأبحاث المنشورة، والمشاركات في المؤتمرات، والإشراف على الرسائل العلمية.",
    en: "Journal publications, conference presentations and thesis supervision.",
  },
  publications: { ar: "الأبحاث المنشورة والمساهمات البحثية", en: "Journal publications and collaborative contributions" },
  conferences: { ar: "المشاركات في المؤتمرات", en: "Conference presentations and abstracts" },
  theses: { ar: "الرسائل العلمية تحت إشرافها", en: "Supervised postgraduate theses" },
  ownTheses: { ar: "رسائلها العلمية", en: "Her own postgraduate research" },
  remedy: { ar: "دراسة REMEDY", en: "The REMEDY study" },
  supervisedStudent: { ar: "الباحث", en: "Researcher" },
  remedyPublications: { ar: "منشورات دراسة REMEDY", en: "REMEDY publications" },
  scholar: { ar: "البحث في Google Scholar", en: "Search Google Scholar" },
  universityProfile: { ar: "صفحتها العلمية بجامعة القاهرة", en: "Her Cairo University scholar page" },
  viewRecord: { ar: "عرض السجل", en: "View record" },
};

export const scholarUrl = "https://scholar.google.com/scholar?q=%22Sahar+Shaker+Sheta%22";
export const universityProfileUrl = "https://scholar.cu.edu.eg/?q=sahar_sheta/";

export const remedy: { period: string; role: Entry["title"]; description: Entry["title"]; meetings: Entry } = {
  period: "2010–2022",
  role: { ar: "الممثل الوطني لمصر", en: "National Representative of Egypt" },
  description: {
    ar: "السجل العالمي لأمراض القلب الروماتيزمية (REMEDY) دراسة دولية متعددة المراكز تتابع المصابين بأمراض القلب الروماتيزمية في البلدان منخفضة ومتوسطة الدخل.",
    en: "The Global Rheumatic Heart Disease Registry (REMEDY) is an international multi-center study following people with rheumatic heart disease in low- and middle-income countries.",
  },
  meetings: {
    period: "2010–2014",
    title: { ar: "المشاركة في الاجتماعات القارية لمبادرة Stop ASAP RHD", en: "Continental Stop ASAP RHD meetings" },
    place: {
      ar: "جوهانسبرغ وكيب تاون (جنوب أفريقيا)، والسنغال، وزامبيا",
      en: "Johannesburg and Cape Town (South Africa), Senegal and Zambia",
    },
  },
};
