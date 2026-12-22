import type { Text } from "./types";

export const profile = {
  name: { ar: "أ.د. سحر شاكر شتا", en: "Prof. Sahar Shaker Sheta" },
  headline: {
    ar: "أستاذ طب الأطفال وقلب الأطفال، كلية طب قصر العيني، جامعة القاهرة",
    en: "Professor of Pediatrics and Pediatric Cardiology, Kasr Al Ainy Faculty of Medicine, Cairo University",
  },
  photo: "/sahar-sheta.jpg",
  photoWidth: 1170,
  photoHeight: 1280,
  photoAlt: { ar: "صورة الأستاذة الدكتورة سحر شاكر شتا", en: "Portrait of Prof. Sahar Shaker Sheta" },
};

export const currentPositions: { title: Text; place: Text; since?: Text }[] = [
  {
    title: { ar: "رئيس قسم قلب الأطفال", en: "Head of the Pediatric Cardiology Department" },
    place: { ar: "مستشفى أبو الريش للأطفال التخصصي", en: "Abu El-Reesh Specialized Children's Hospital" },
  },
  {
    title: { ar: "أستاذ طب الأطفال", en: "Professor of Pediatrics" },
    place: {
      ar: "مستشفى الأطفال التخصصي، قصر العيني، جامعة القاهرة",
      en: "Specialized Children's Hospital, Kasr Al Ainy, Cairo University",
    },
    since: { ar: "منذ 2009", en: "Since 2009" },
  },
  {
    title: { ar: "أستاذ قلب الأطفال", en: "Professor of Pediatric Cardiology" },
    place: {
      ar: "مستشفى الأطفال التخصصي، قصر العيني، جامعة القاهرة",
      en: "Specialized Children's Hospital, Kasr Al Ainy, Cairo University",
    },
    since: { ar: "منذ 2010", en: "Since 2010" },
  },
  {
    title: {
      ar: "رئيس معمل الموجات فوق الصوتية على القلب ومديره الطبي",
      en: "Head and Medical Director, Non-Invasive Echocardiography Laboratory",
    },
    place: { ar: "مستشفى الأطفال بجامعة القاهرة", en: "Cairo University Children's Hospital" },
    since: { ar: "منذ 2014", en: "Since 2014" },
  },
];

export const biography: Text[] = [
  {
    ar: "الأستاذة الدكتورة سحر شاكر شتا أستاذة طب الأطفال وقلب الأطفال بكلية طب قصر العيني، جامعة القاهرة، ورئيسة قسم قلب الأطفال بمستشفى أبو الريش للأطفال التخصصي، وقد سبق لها رئاسة أحد أقسام طب الأطفال بالمستشفى.",
    en: "Prof. Sahar Shaker Sheta is Professor of Pediatrics and Pediatric Cardiology at Kasr Al Ainy Faculty of Medicine, Cairo University, and heads the Pediatric Cardiology Department at Abu El-Reesh Specialized Children's Hospital, where she previously headed one of its pediatrics departments.",
  },
  {
    ar: "حصلت على بكالوريوس الطب والجراحة بمرتبة الشرف عام 1989، والماجستير بمرتبة الشرف عام 1993، والدكتوراه في طب الأطفال عام 1998، وتدرّبت في مراكز لقلب الأطفال بالولايات المتحدة وكندا وألمانيا والمملكة المتحدة.",
    en: "She received her MBBCh with highest honors in 1989, her MSc with highest honors in 1993 and her MD in Pediatrics in 1998, and trained at pediatric cardiology centers in the United States, Canada, Germany and the United Kingdom.",
  },
  {
    ar: "مثّلت مصر في دراسة REMEDY الدولية لأمراض القلب الروماتيزمية، ونظّمت دورات تدريبية في تصوير القلب بالموجات فوق الصوتية لأطباء من مصر وليبيا واليمن، وشاركت في قوافل طبية للأطفال في مصر والسودان.",
    en: "She served as Egypt's national representative in the international REMEDY study of rheumatic heart disease, has run echocardiography training for physicians from Egypt, Libya and Yemen, and has joined medical missions for children in Egypt and Sudan.",
  },
];

export const expertise: { title: Text; description: Text }[] = [
  {
    title: { ar: "تصوير قلب الأطفال بالموجات فوق الصوتية", en: "Pediatric echocardiography" },
    description: {
      ar: "التصوير ثلاثي ورباعي الأبعاد، والدوبلر النسيجي، وتقنية تتبع الحركة لتقييم وظائف القلب.",
      en: "Three- and four-dimensional imaging, tissue Doppler and speckle tracking to assess heart function.",
    },
  },
  {
    title: { ar: "قلب الجنين", en: "Fetal cardiology" },
    description: {
      ar: "فحص قلب الجنين بالموجات فوق الصوتية، بدءاً من الثلث الأول من الحمل.",
      en: "Ultrasound examination of the fetal heart, from the first trimester of pregnancy.",
    },
  },
  {
    title: { ar: "أمراض القلب الخلقية", en: "Congenital heart disease" },
    description: {
      ar: "تشخيص ومتابعة عيوب القلب الخلقية لدى حديثي الولادة والأطفال.",
      en: "Diagnosis and follow-up of heart defects present from birth, in newborns and children.",
    },
  },
  {
    title: { ar: "أمراض القلب الروماتيزمية", en: "Rheumatic heart disease" },
    description: {
      ar: "البحث والمسح الميداني والمتابعة، ضمن جهود منها دراسة REMEDY الدولية.",
      en: "Research, community screening and follow-up, including the international REMEDY study.",
    },
  },
];

export const homeText = {
  positionsTitle: { ar: "المناصب الحالية", en: "Current positions" },
  aboutTitle: { ar: "نبذة", en: "About" },
  expertiseTitle: { ar: "مجالات التخصص", en: "Areas of expertise" },
  highlightsTitle: { ar: "السجل الأكاديمي", en: "Academic record" },
  exploreTitle: { ar: "تصفّح الموقع", en: "Explore" },
  bookingTitle: { ar: "هل ترغب في استشارة؟", en: "Would you like a consultation?" },
  highlights: {
    publications: { ar: "بحثاً منشوراً ومساهمة بحثية", en: "journal publications and contributions" },
    conferences: { ar: "مشاركة في المؤتمرات", en: "conference presentations" },
    theses: { ar: "رسالة علمية تحت إشرافها", en: "supervised theses" },
    courses: { ar: "دورة وورشة عمل تدريبية", en: "training courses and workshops" },
  },
};

export const pageSummaries: Record<"career" | "research" | "teaching" | "awards" | "community", Text> = {
  career: {
    ar: "الدرجات العلمية والشهادات والمناصب والمهام الدولية.",
    en: "Degrees, certifications, appointments, leadership and international assignments.",
  },
  research: {
    ar: "الأبحاث المنشورة والمؤتمرات والإشراف على الرسائل ودراسة REMEDY.",
    en: "Publications, conference presentations, supervised theses and the REMEDY study.",
  },
  teaching: {
    ar: "الدورات التي أدارتها، والمنح والزمالات، والتدريب الذي حصلت عليه.",
    en: "Courses she directed, her fellowships and her own training.",
  },
  awards: {
    ar: "الجوائز التكريمية وعضويات الجمعيات العلمية.",
    en: "Honorary awards and professional society memberships.",
  },
  community: {
    ar: "الحملات الصحية والقوافل الطبية والعمل التطوعي.",
    en: "Health campaigns, medical missions and volunteer work.",
  },
};
