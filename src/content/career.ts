import type { Entry, Text } from "./types";

export const careerText = {
  title: { ar: "المسيرة المهنية", en: "Career" },
  intro: {
    ar: "الدرجات العلمية والشهادات والمناصب الأكاديمية والقيادية والمهام الدولية.",
    en: "Degrees, certifications, academic appointments, leadership roles and international assignments.",
  },
  degrees: { ar: "الدرجات العلمية", en: "Degrees" },
  thesis: { ar: "موضوع الرسالة", en: "Thesis" },
  certifications: { ar: "الشهادات المهنية", en: "Certifications" },
  appointments: { ar: "المناصب الأكاديمية بجامعة القاهرة", en: "Academic appointments at Cairo University" },
  leadership: { ar: "المناصب القيادية والإدارية", en: "Leadership and administration" },
  assignments: { ar: "المهام والأنشطة الدولية", en: "International assignments" },
};

const cairoUniversity = { ar: "جامعة القاهرة، كلية طب قصر العيني", en: "Cairo University, Kasr Al Ainy Faculty of Medicine" };
const pediatricsDepartment = {
  ar: "قسم طب الأطفال، كلية الطب، جامعة القاهرة",
  en: "Department of Pediatrics, Faculty of Medicine, Cairo University",
};
const abuElReesh = { ar: "مستشفى أبو الريش للأطفال التخصصي", en: "Abu El-Reesh Specialized Children's Hospital" };
const echoLab = {
  ar: "معمل الموجات فوق الصوتية على القلب، مستشفى الأطفال بجامعة القاهرة",
  en: "Non-Invasive Echocardiography Laboratory, Cairo University Children's Hospital",
};

/** `thesis` is the title of her own research thesis, kept in English as submitted. */
export const degrees: { year: string; title: Text; place: Text; honors?: Text; thesis?: string }[] = [
  {
    year: "1998",
    title: { ar: "دكتوراه (MD) في طب الأطفال", en: "Medical Doctorate (MD) in Pediatrics" },
    place: cairoUniversity,
    thesis: "Predictive Accuracy of the Different Diagnostic Measures in Neurologically Free Syncope in Children",
  },
  {
    year: "1993",
    title: { ar: "ماجستير (MSc) في طب الأطفال", en: "Master of Science (MSc) in Pediatrics" },
    place: cairoUniversity,
    honors: { ar: "بمرتبة الشرف", en: "With highest honors" },
    thesis: "Screening the Different Underlying Etiologies of Neonatal Cyanosis",
  },
  {
    year: "1989",
    title: { ar: "بكالوريوس الطب والجراحة (MBBCh)", en: "Bachelor of Medicine and Surgery (MBBCh)" },
    place: cairoUniversity,
    honors: { ar: "بمرتبة الشرف", en: "With highest honors" },
  },
];

export const certifications: Entry[] = [
  {
    period: "2004–",
    title: { ar: "شهادة RDCS (ARDMS)", en: "RDCS (ARDMS)" },
    place: {
      ar: "أخصائي تصوير القلب التشخيصي المسجّل، السجل الأمريكي للتصوير الطبي التشخيصي",
      en: "Registered Diagnostic Cardiac Sonographer, American Registry for Diagnostic Medical Sonography",
    },
  },
  {
    period: "2014–",
    title: {
      ar: "الزمالة الشرفية للجمعية الأمريكية لتصوير القلب بالموجات فوق الصوتية (FASE)",
      en: "Honorary Fellow of the American Society of Echocardiography (FASE)",
    },
  },
];

export const appointments: Entry[] = [
  { period: "2009–", title: { ar: "أستاذ طب الأطفال وقلب الأطفال", en: "Professor of Pediatrics and Pediatric Cardiology" }, place: pediatricsDepartment },
  { period: "2004–2009", title: { ar: "أستاذ مساعد طب الأطفال وقلب الأطفال", en: "Assistant Professor of Pediatrics and Pediatric Cardiology" }, place: pediatricsDepartment },
  { period: "1999–2004", title: { ar: "مدرس طب الأطفال", en: "Lecturer" }, place: pediatricsDepartment },
  { period: "1995–1999", title: { ar: "مدرس مساعد طب الأطفال", en: "Assistant Lecturer" }, place: pediatricsDepartment },
  { period: "1991–1994", title: { ar: "طبيب مقيم بقسم طب الأطفال", en: "Resident" }, place: pediatricsDepartment },
];

export const leadership: Entry[] = [
  { title: { ar: "رئيس قسم قلب الأطفال (المنصب الحالي)", en: "Head of the Pediatric Cardiology Department (current)" }, place: abuElReesh },
  { title: { ar: "رئيس سابق لأحد أقسام طب الأطفال", en: "Former head of one of the pediatrics departments" }, place: abuElReesh },
  { period: "2014–", title: { ar: "رئيس المعمل ومديره الطبي", en: "Head and Medical Director" }, place: echoLab },
  { period: "2012", title: { ar: "رئيس مجموعة العمل", en: "Head of the Working Group" }, place: { ar: "الجمعية المصرية لتصوير قلب الأطفال بالموجات فوق الصوتية", en: "Egyptian Society of Pediatric Echocardiography" } },
  { period: "2005–2010", title: { ar: "المدير التنفيذي للمعمل", en: "Executive Director" }, place: echoLab },
];

export const assignments: Entry[] = [
  {
    period: "2010–2022",
    title: { ar: "الممثل الوطني لمصر في دراسة REMEDY", en: "National Representative of Egypt, REMEDY Study" },
    place: { ar: "السجل العالمي لأمراض القلب الروماتيزمية", en: "Global Rheumatic Heart Disease Registry" },
  },
  {
    period: "2008",
    title: {
      ar: "مبادرة تقييم الاحتياجات التدريبية لإنشاء أكاديمية القيادة في إدارة الرعاية الصحية",
      en: "Training Needs Assessment initiative for the implementation of the Leadership Academy in Healthcare Management",
    },
    place: { ar: "وزارة الصحة المصرية والوكالة الأمريكية للتنمية الدولية (USAID)", en: "Ministry of Health, Egypt, with USAID" },
  },
  {
    period: "2006",
    title: { ar: "إنشاء وحدة طب الأم والجنين", en: "Implemented the Fetomaternal Unit" },
    place: { ar: "مستشفى مؤسسة حمد الطبية، الدوحة، قطر", en: "Hamad Medical Corporation Hospital, Doha, Qatar" },
  },
  {
    period: "2001–2002",
    title: { ar: "طبيبة أطفال متطوعة دولية", en: "International Pediatric Physician Volunteer" },
    place: {
      ar: "برنامج الأمم المتحدة الإنمائي (UNDP)، جزر تركس وكايكوس، جزر الهند الغربية البريطانية",
      en: "United Nations Development Programme (UNDP), Turks and Caicos Islands, British West Indies",
    },
    note: { ar: "رقم المهمة: TCI/R/0010", en: "Post No. TCI/R/0010" },
  },
];
