import type { Entry, Text } from "./types";
import { memberships } from "./awards.ts";
import { certifications } from "./career.ts";
import { coursesAttendedAbroad } from "./teaching.ts";

export const internationalText = {
  title: { ar: "الخبرات الدولية والإسهامات العالمية", en: "International Experience & Global Contributions" },
  subtitle: {
    ar: "الزمالات الدولية، والتعيينات الإكلينيكية، والأبحاث، والبعثات الطبية، والتقدير المهني",
    en: "International Fellowships, Clinical Appointments, Research, Medical Missions & Professional Recognition",
  },
  fellowships: { ar: "الزمالات الدولية والتدريب الإكلينيكي المتقدم", en: "International Fellowships & Advanced Clinical Training" },
  fellowshipsIntro: {
    ar: "أجرت الأستاذة الدكتورة شتا تدريبًا متخصصًا وحصلت على زمالات مرموقة في مؤسسات دولية رائدة في قلب الأطفال والطب.",
    en: "Professor Sheta has undertaken specialized training and prestigious fellowships at internationally renowned pediatric cardiology and medical institutions.",
  },
  courses: { ar: "الدورات المهنية والتدريب المتخصص على المستوى الدولي", en: "International Professional Courses & Specialized Training" },
  coursesIntro: {
    ar: "يشمل تدريبها الدولي دورات متقدمة في تصوير القلب وتشخيص أمراض القلب والأوعية الدموية لدى الأطفال:",
    en: "Her international training includes advanced courses in cardiac imaging and pediatric cardiovascular diagnostics:",
  },
  assignments: { ar: "التعيينات الإكلينيكية والمهام الطبية الدولية", en: "International Clinical Appointments & Medical Assignments" },
  humanitarian: { ar: "العمل الإنساني والمجتمعي الدولي", en: "International Humanitarian & Community Service" },
  humanitarianIntro: {
    ar: "يمتد التزامها برعاية صحة الأطفال إلى ما وراء الممارسة المؤسسية، من خلال المشاركة في مبادرات طبية دولية.",
    en: "Her commitment to pediatric healthcare extends beyond institutional practice through participation in international medical initiatives.",
  },
  research: { ar: "التمثيل البحثي والعلمي على المستوى الدولي", en: "International Research & Scientific Representation" },
  recognition: { ar: "الجوائز الدولية والتقدير المهني", en: "International Awards & Professional Recognition" },
  affiliations: {
    ar: "الشهادات والزمالات والعضويات المهنية الدولية",
    en: "International Certifications, Fellowships & Professional Affiliations",
  },
};

const heartCologne = {
  ar: "مركز القلب بكولونيا، المستشفى الجامعي ومستشفى الأطفال بكولونيا",
  en: "Heart Center Cologne, University Hospital of Cologne & Children's Hospital Cologne",
};

export const fellowshipGroups: { country: Text; items: Entry[] }[] = [
  {
    country: { ar: "المملكة المتحدة", en: "United Kingdom" },
    items: [
      {
        period: "2011",
        title: {
          ar: "زمالة دانيال تيرنبرغ (المملكة المتحدة / الشرق الأوسط)، أكاديمية العلوم الطبية",
          en: "Academy of Medical Sciences – Daniel Turnberg UK/Middle East Fellowship",
        },
        place: {
          ar: "مستشفى كينغز كوليدج، لندن، المملكة المتحدة، قسم تصوير قلب الجنين بالموجات فوق الصوتية",
          en: "King's College Hospital, London, UK, Department of Fetal Echocardiography",
        },
      },
      {
        period: "2017",
        title: { ar: "منحة زمالة إضافية", en: "Additional Fellowship Award" },
        note: {
          ar: "تقدير إضافي من خلال برنامج زمالة دانيال تيرنبرغ.",
          en: "Further recognition through the Daniel Turnberg Fellowship programme.",
        },
      },
    ],
  },
  {
    country: { ar: "ألمانيا", en: "Germany" },
    items: [
      {
        period: "2009",
        title: { ar: "زمالة الهيئة الألمانية للتبادل العلمي (DAAD)", en: "German Academic Exchange Service (DAAD) Fellowship" },
        place: heartCologne,
        note: {
          ar: "خبرة إكلينيكية وأكاديمية متقدمة في قلب الأطفال.",
          en: "Advanced clinical and academic exposure in pediatric cardiology.",
        },
      },
      {
        period: "1987",
        title: { ar: "منحة دراسية، قسم طب الأطفال", en: "Scholar, Department of Pediatrics" },
        place: { ar: "مستشفى توبنغن، ألمانيا", en: "Tübingen Hospital, Germany" },
        note: {
          ar: "اختيرت «طالبة مثالية» أثناء دراستها بكلية الطب.",
          en: "Selected as a Model Student during medical school.",
        },
      },
    ],
  },
  {
    country: { ar: "الولايات المتحدة الأمريكية", en: "United States" },
    items: [
      {
        period: "1995, 2004",
        title: { ar: "زميلة دولية، قسم قلب الأطفال", en: "International Fellow, Department of Pediatric Cardiology" },
        place: { ar: "مؤسسة كليفلاند كلينك، كليفلاند، أوهايو", en: "Cleveland Clinic Foundation, Cleveland, Ohio" },
      },
      {
        period: "1996",
        title: { ar: "زميلة زائرة، قسم قلب الأطفال", en: "Visiting Fellow, Department of Pediatric Cardiology" },
        place: { ar: "مستشفى كولومبيا-بريسبيتيريان، نيويورك", en: "Columbia-Presbyterian Hospital, New York" },
      },
    ],
  },
  {
    country: { ar: "كندا", en: "Canada" },
    items: [
      {
        period: "1997",
        title: {
          ar: "زميلة، قسم قلب الأطفال، وحدة قلب الجنين",
          en: "Fellow, Department of Pediatric Cardiology, Fetal Division",
        },
        place: { ar: "مستشفى سانت جوستين للأطفال، مونتريال", en: "St. Justin's Children's Hospital, Montreal" },
      },
    ],
  },
];

export const internationalCourses: Entry[] = coursesAttendedAbroad;

export const internationalAssignments: Entry[] = [
  {
    period: "2006",
    title: { ar: "قطر – مؤسسة حمد الطبية", en: "Qatar – Hamad Medical Corporation" },
    note: {
      ar: "أنشأت وحدة طب الأم والجنين بمستشفى مؤسسة حمد الطبية في الدوحة، قطر، وأسهمت في تطوير خدمات متخصصة لرعاية قلب الجنين والأم.",
      en: "Implemented the Fetomaternal Unit at Hamad Medical Corporation Hospital, Doha, Qatar, contributing to the development of specialized fetal and maternal cardiovascular care services.",
    },
  },
  {
    period: "2001–2002",
    title: { ar: "منطقة البحر الكاريبي – برنامج الأمم المتحدة الإنمائي", en: "Caribbean – United Nations Development Programme" },
    points: [
      {
        ar: "عملت طبيبة أطفال متطوعة دولية مع برنامج الأمم المتحدة الإنمائي (UNDP) في جزر تركس وكايكوس، جزر الهند الغربية البريطانية.",
        en: "Served as an International Pediatric Physician Volunteer with the United Nations Development Programme (UNDP) in the Turks and Caicos Islands, British West Indies.",
      },
      {
        ar: "قدمت خدمات طبية للأطفال ضمن مهمة دولية للرعاية الصحية الإنسانية.",
        en: "Provided pediatric medical services as part of an international humanitarian healthcare assignment.",
      },
    ],
  },
];

export const humanitarianService: Entry[] = [
  {
    period: "2002",
    title: { ar: "برنامج الأمم المتحدة الإنمائي (UNDP)، منطقة البحر الكاريبي", en: "United Nations Development Programme (UNDP), Caribbean" },
    note: {
      ar: "مهمة دولية كطبيبة أطفال متطوعة لرعاية الأطفال في جزر تركس وكايكوس.",
      en: "International pediatric medical volunteer assignment serving children in the Turks and Caicos Islands.",
    },
  },
  {
    title: { ar: "مبادرات طبية إنسانية دولية", en: "International humanitarian medical initiatives" },
    note: {
      ar: "المشاركة في بعثات طبية وأنشطة ميدانية لدعم الأطفال في المناطق المحرومة من الخدمات الصحية.",
      en: "Participation in medical missions and outreach activities supporting underserved pediatric populations.",
    },
  },
];

export const researchRepresentation: Entry[] = [
  {
    period: "2010–2022",
    title: { ar: "الدراسة الدولية REMEDY", en: "International REMEDY Study" },
    points: [
      {
        ar: "عملت ممثلًا وطنيًا لمصر في الدراسة الدولية REMEDY حول أمراض القلب الروماتيزمية.",
        en: "Served as Egypt's National Representative in the international REMEDY study on rheumatic heart disease.",
      },
      {
        ar: "أسهمت في مشاركة مصر في مبادرة بحثية متعددة الجنسيات تتناول العبء العالمي لأمراض القلب الروماتيزمية.",
        en: "Contributed to Egypt's participation in a multinational research initiative addressing the global burden of rheumatic heart disease.",
      },
    ],
  },
];

export const internationalRecognition: Entry[] = [
  {
    period: "2012",
    title: { ar: "جامعة كيب تاون، جنوب أفريقيا", en: "University of Cape Town, South Africa" },
    note: {
      ar: "جائزة تكريمية للتميز في الممارسة السريرية، تقديرًا للتميز الإكلينيكي والإسهامات المهنية.",
      en: "Honorary Award for Excellent Clinical Practice, recognizing clinical excellence and professional contributions.",
    },
  },
];

const fromAmericaOrEurope = (entry: Entry) => /^(Fellow and )?Member, (American|European)/.test(entry.title.en);

/** The certifications plus her American and European society memberships, as listed on this page. */
export const internationalAffiliations: Entry[] = [...certifications, ...memberships.filter(fromAmericaOrEurope)];
