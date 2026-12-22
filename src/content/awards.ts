import type { Entry, Text } from "./types";

export const awardsText = {
  title: { ar: "الجوائز والعضويات", en: "Awards & Memberships" },
  intro: {
    ar: "التكريمات والجوائز، وعضويات الجمعيات والهيئات العلمية.",
    en: "Honors, awards and membership of professional societies.",
  },
  honoraryAwards: { ar: "الجوائز التكريمية", en: "Honorary awards" },
  otherHonors: { ar: "تكريمات أخرى", en: "Other honors" },
  memberships: { ar: "عضويات الجمعيات العلمية والزمالات", en: "Professional society memberships and fellowships" },
};

const syndicate: Text = { ar: "نقابة الأطباء المصرية", en: "Egyptian Medical Syndicate" };

export const honoraryAwards: Entry[] = [
  { period: "2024", title: { ar: "جائزة «الأستاذ القدوة» التكريمية", en: "Honorary Award for “Model Professor”" }, place: syndicate },
  {
    period: "2012",
    title: { ar: "جائزة تكريمية للتميز في الممارسة السريرية", en: "Honorary Award for Excellent Clinical Practice" },
    place: { ar: "جامعة كيب تاون، جنوب أفريقيا", en: "University of Cape Town, South Africa" },
  },
  {
    period: "2005",
    title: { ar: "جائزة «الطبيب القدوة في خدمة المجتمع» التكريمية", en: "Honorary Award for “Model Clinician Serving their Community”" },
    place: syndicate,
  },
];

export const otherHonors: Entry[] = [
  {
    period: "2014–",
    title: {
      ar: "الزمالة الشرفية للجمعية الأمريكية لتصوير القلب بالموجات فوق الصوتية (FASE)",
      en: "Honorary Fellow of the American Society of Echocardiography (FASE)",
    },
  },
  { title: { ar: "اختيارها «طالبة مثالية» أثناء دراستها بكلية الطب", en: "Selected as a Model Student during medical school" } },
];

const member = (since: string, ar: string, en: string): Entry => ({ period: `${since}–`, title: { ar, en } });

export const memberships: Entry[] = [
  member("1991", "عضو نقابة الأطباء المصرية", "Member, Egyptian Medical Syndicate"),
  member("1991", "عضو الجمعية المصرية لطب الأطفال", "Member, Egyptian Pediatric Society"),
  member("1994", "عضو الجمعية الأوروبية لطب الأطفال", "Member, European Pediatric Society"),
  member("1995", "زميل وعضو الجمعية الأمريكية لتصوير القلب بالموجات فوق الصوتية", "Fellow and Member, American Society of Echocardiography"),
  member("1995", "عضو الجمعية الأمريكية لقلب الأطفال", "Member, American Society of Pediatric Cardiology"),
  member("1996", "عضو الجمعية الأمريكية لطب الأطفال", "Member, American Pediatric Society"),
  member("1997", "عضو الجمعية الأوروبية لأمراض القلب", "Member, European Society of Cardiology"),
  member("1999", "عضو الجمعية المصرية لأمراض القلب الخلقية", "Member, Egyptian Society for Congenital Heart Diseases"),
  member("2004", "عضو الجمعية المصرية لقلب الأطفال", "Member, Egyptian Society of Pediatric Cardiology"),
  member("2005", "عضو جمعية أمراض القلب الروماتيزمية", "Member, Rheumatic Heart Disease Association"),
  member("2012", "عضو مجموعة عمل الجمعية المصرية لتصوير قلب الجنين", "Member, Working Group of the Egyptian Society of Fetal Echocardiography"),
  member("2012", "عضو مجموعة عمل الرعاية المركزة لقلب الأطفال بعد العمليات", "Member, Pediatric Post-Operative Cardiac ICU Working Group"),
];
