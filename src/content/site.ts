import type { Lang, Text } from "./types";
import type { PageKey } from "./routes";

// ─── ONLINE CONSULTATION ───────────────────────────────────
// Paste the Calendly address here, for example "https://calendly.com/name/consultation".
// Set only one of the two to use it for both languages.
// While both are empty the site says booking will open soon.
export const bookingUrls: Record<Lang, string> = {
  ar: "",
  en: "",
};

export function bookingUrl(lang: Lang, urls: Record<Lang, string> = bookingUrls): string | null {
  const address = (urls[lang] || urls[lang === "ar" ? "en" : "ar"]).trim();
  return /^https:\/\/calendly\.com\/[^/\s]+/.test(address) ? address : null;
}

// ─── CONTACT DETAILS ───────────────────────────────────────
// Leave a field empty to hide it.
export const contactDetails: { email: string; phone: string; address: Record<Lang, string> } = {
  email: "",
  phone: "",
  address: { ar: "", en: "" },
};

export const navLabels: Record<PageKey, Text> = {
  home: { ar: "الرئيسية", en: "Home" },
  career: { ar: "المسيرة المهنية", en: "Career" },
  research: { ar: "الأبحاث", en: "Research" },
  teaching: { ar: "التعليم والتدريب", en: "Teaching & Training" },
  awards: { ar: "الجوائز والعضويات", en: "Awards & Memberships" },
  community: { ar: "العمل المجتمعي", en: "Community Service" },
  consultation: { ar: "حجز استشارة", en: "Book a Consultation" },
};

export const ui = {
  skipToContent: { ar: "انتقل إلى المحتوى", en: "Skip to content" },
  menu: { ar: "القائمة", en: "Menu" },
  mainNav: { ar: "القائمة الرئيسية", en: "Main menu" },
  footerNav: { ar: "روابط الصفحات", en: "Pages" },
  // Each toggle is labelled in the language it switches to.
  switchLanguage: { ar: "English", en: "العربية" },
  bookOnline: { ar: "احجز استشارة عبر الإنترنت", en: "Book an online consultation" },
  viewPublication: { ar: "عرض البحث", en: "View publication" },
  onThisPage: { ar: "في هذه الصفحة", en: "On this page" },
  rights: { ar: "جميع الحقوق محفوظة.", en: "All rights reserved." },
} satisfies Record<string, Text>;

export const consultationText = {
  title: { ar: "حجز استشارة عبر الإنترنت", en: "Book an online consultation" },
  stepsTitle: { ar: "خطوات الحجز", en: "How booking works" },
  steps: [
    { ar: "اختر اليوم المناسب من التقويم.", en: "Pick a day from the calendar." },
    { ar: "اختر الوقت المتاح.", en: "Choose an available time." },
    { ar: "اكتب اسمك وبريدك الإلكتروني، ثم أكّد الحجز.", en: "Enter your name and email, then confirm." },
    { ar: "تصلك رسالة تأكيد على بريدك الإلكتروني.", en: "A confirmation arrives by email." },
  ],
  openExternal: { ar: "افتح صفحة الحجز في Calendly", en: "Open the booking page on Calendly" },
  frameTitle: { ar: "تقويم حجز المواعيد", en: "Appointment booking calendar" },
  soonTitle: { ar: "الحجز عبر الإنترنت يفتح قريباً", en: "Online booking opens soon" },
  emergencyTitle: { ar: "تنبيه للحالات الطارئة", en: "Not for emergencies" },
  emergencyText: {
    ar: "الحجز عبر الإنترنت غير مخصص للحالات الطارئة. إذا كان طفلك يعاني من صعوبة في التنفس أو ازرقاق أو فقدان للوعي، توجّه فوراً إلى أقرب مستشفى أو اتصل بالإسعاف (123 في مصر).",
    en: "Online booking is not for emergencies. If your child has trouble breathing, turns blue or loses consciousness, go to the nearest hospital or call an ambulance (123 in Egypt) immediately.",
  },
  contactTitle: { ar: "بيانات التواصل", en: "Contact details" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  phone: { ar: "الهاتف", en: "Phone" },
  address: { ar: "العنوان", en: "Address" },
};
