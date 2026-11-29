import type { Entry, Text } from "./types";

export const teachingText = {
  title: { ar: "التعليم والتدريب", en: "Teaching & Training" },
  intro: {
    ar: "الدورات وورش العمل التي أدارتها أو شاركت في تدريسها، والمنح والزمالات الدولية، والتدريب الذي حصلت عليه.",
    en: "Courses and workshops she directed or taught, international fellowships and her own training.",
  },
  coursesDirected: { ar: "إدارة الدورات وورش العمل", en: "Course director and workshop instructor" },
  regionalTraining: { ar: "التدريب الطبي الإقليمي والدولي", en: "International and regional medical training" },
  fellowships: { ar: "الزمالات والمنح الدولية", en: "International fellowships and scholarships" },
  coursesAttended: { ar: "الدورات التدريبية التي حصلت عليها", en: "Professional courses attended" },
};

const cuch: Text = { ar: "مستشفى الأطفال بجامعة القاهرة، القاهرة", en: "Cairo University Children's Hospital, Cairo" };
const cardioAlex: Text = { ar: "مؤتمر CardioAlex الدولي، الإسكندرية", en: "CardioAlex International Conference, Alexandria" };
const nti: Text = { ar: "المعهد القومي للتدريب، القاهرة", en: "National Training Institute, Cairo" };

const ebac = (credits: 20 | 22): Text => ({
  ar: `معتمدة من المجلس الأوروبي لاعتماد أمراض القلب (EBAC) بعدد ${credits} ساعة تعليم طبي مستمر`,
  en: `Accredited by the European Board for Accreditation in Cardiology (EBAC), ${credits} CME credits`,
});

export const coursesDirected: Entry[] = [
  {
    period: "2016",
    title: { ar: "ورشة عمل: التصوير رباعي الأبعاد لقلب الأطفال عبر جدار الصدر", en: "Four-Dimensional Pediatric Transthoracic Echocardiography: hands-on workshop" },
    place: cardioAlex,
    note: ebac(20),
  },
  {
    period: "2014",
    title: { ar: "ورشة عمل: الدوبلر النسيجي وتتبع الحركة في تصوير قلب الأطفال", en: "Tissue Doppler and Speckle-Tracking in Pediatric Echocardiography: hands-on workshop" },
    place: cardioAlex,
    note: ebac(20),
  },
  {
    period: "2013, 2015",
    title: { ar: "دورة عملية: تصوير القلب رباعي الأبعاد", en: "Four-Dimensional Echocardiography: hands-on course" },
    place: cuch,
    note: {
      ar: "بالاشتراك مع أ.د. Jaroslaw D. Kasprzak، أستاذ الطب ورئيس قسم القلب بجامعة لودز الطبية، بولندا",
      en: "With Prof. Jaroslaw D. Kasprzak, Professor of Medicine and Chair of the Department of Cardiology, Medical University of Lodz, Poland",
    },
  },
  {
    period: "2013, 2015",
    title: { ar: "ورشة عمل: التصوير رباعي الأبعاد لقلب الأطفال", en: "Four-Dimensional Pediatric Echocardiography: hands-on workshop" },
    place: cardioAlex,
    note: ebac(22),
  },
  {
    period: "2013",
    title: { ar: "ورشة عمل: تصوير قلب الجنين", en: "Fetal Echocardiography: hands-on workshop" },
    place: cardioAlex,
    note: ebac(22),
  },
  {
    period: "2013",
    title: { ar: "الدورة الأساسية لتصوير قلب الجنين", en: "Basic Fetal Echocardiography Course" },
    place: cuch,
    note: {
      ar: "بالاشتراك مع أ.د. Klaus G. Schmidt، أستاذ طب الأطفال ومدير قسم قلب ورئة الأطفال بالمركز الطبي لجامعة هاينريش هاينه، دوسلدورف، ألمانيا",
      en: "With Prof. Klaus G. Schmidt, Professor of Pediatrics and Director of Pediatric Cardiology and Pulmonology, Heinrich Heine University Medical Center, Düsseldorf, Germany",
    },
  },
  {
    period: "2012",
    title: { ar: "دورة عملية: الدوبلر النسيجي وتتبع الحركة وميكانيكا عضلة القلب", en: "Tissue Doppler and Speckle-Tracking Imaging: Myocardial Mechanics, hands-on course" },
    place: cuch,
    note: {
      ar: "بالاشتراك مع أ.د. F.E.A. Udink ten Cate، قسم قلب الأطفال بمركز القلب في كولونيا، المستشفى الجامعي بكولونيا، ألمانيا",
      en: "With Prof. F.E.A. Udink ten Cate, Department of Pediatric Cardiology, Heart Center Cologne, University Hospital of Cologne, Germany",
    },
  },
  {
    period: "2011",
    title: { ar: "تصوير قلب الجنين في الثلث الأول المبكر من الحمل", en: "Early First-Trimester Fetal Echocardiography" },
    place: { ar: "المؤتمر السنوي الرابع لجمعية أصدقاء مستشفى الجلاء", en: "Fourth Annual Conference, Society of El Galaa Hospital Friends" },
    note: {
      ar: "تنظيم وإدارة بالاشتراك مع أ.د. Lindsey D. Allan، أخصائية تصوير قلب الجنين بمستشفى كينغز كوليدج، لندن",
      en: "Organized and conducted with Prof. Lindsey D. Allan, Fetal Echocardiographer, King's College Hospital, London, UK",
    },
  },
];

export const regionalTraining: Entry[] = [
  { period: "2011", title: { ar: "دورة قلب حديثي الولادة للأطباء الليبيين", en: "Neonatal Cardiology Course for Libyan Physicians" }, place: nti },
  {
    period: "2011",
    title: { ar: "دورة ميدانية في طب حديثي الولادة وأمراض القلب للمناطق النائية المحرومة", en: "Outreach Neonatal and Cardiology Course for Underserved Remote Areas" },
    place: { ar: "الوادي الجديد، صعيد مصر", en: "El Wadi El Gedid, Upper Egypt" },
  },
  { period: "2010", title: { ar: "تدريب عملي على أساسيات تصوير قلب الأطفال ثنائي الأبعاد للأطباء الليبيين", en: "Fundamentals of Two-Dimensional Pediatric Echocardiography: hands-on training for Libyan physicians" }, place: nti },
  { period: "2010", title: { ar: "تدريب عملي على أساسيات تصوير قلب الأطفال ثنائي الأبعاد للأطباء اليمنيين", en: "Fundamentals of Two-Dimensional Pediatric Echocardiography: hands-on training for Yemeni physicians" }, place: nti },
];

export const fellowships: Entry[] = [
  {
    period: "2011, 2017",
    title: { ar: "زمالة دانيال تيرنبرغ (المملكة المتحدة / الشرق الأوسط)، أكاديمية العلوم الطبية", en: "Daniel Turnberg UK/Middle East Fellowship, Academy of Medical Sciences" },
    place: { ar: "قسم تصوير قلب الجنين، مستشفى كينغز كوليدج، لندن، المملكة المتحدة", en: "Fetal Echocardiography Department, King's College Hospital, London, UK" },
    note: { ar: "منحة زمالة إضافية عام 2017", en: "Additional fellowship award in 2017" },
  },
  {
    period: "2009",
    title: { ar: "الزمالة الألمانية من الهيئة الألمانية للتبادل العلمي (DAAD)", en: "German Fellowship, DAAD (German Academic Exchange Service)" },
    place: { ar: "مركز القلب بكولونيا، المستشفى الجامعي ومستشفى الأطفال بكولونيا، ألمانيا", en: "Heart Center Cologne, University Hospital of Cologne and Children's Hospital Cologne, Germany" },
  },
  {
    period: "1997",
    title: { ar: "زميلة بمستشفى سانت جوستين للأطفال", en: "Fellow, Sainte-Justine Children's Hospital" },
    place: { ar: "قسم قلب الأطفال، وحدة قلب الجنين، مونتريال، كندا", en: "Pediatric Cardiology Department, Fetal Division, Montreal, Canada" },
  },
  {
    period: "1996",
    title: { ar: "زميلة زائرة بمستشفى كولومبيا بريسبيتيريان", en: "Visiting Fellow, Columbia Presbyterian Hospital" },
    place: { ar: "قسم قلب الأطفال، نيويورك، الولايات المتحدة", en: "Pediatric Cardiology Department, New York, USA" },
  },
  {
    period: "1995, 2004",
    title: { ar: "زميلة دولية بمؤسسة كليفلاند كلينك", en: "International Fellow, Cleveland Clinic Foundation" },
    place: { ar: "قسم قلب الأطفال، كليفلاند، أوهايو، الولايات المتحدة", en: "Pediatric Cardiology Department, Cleveland, Ohio, USA" },
  },
  {
    period: "1987",
    title: { ar: "منحة دراسية بمستشفى توبنغن", en: "Scholar, Tübingen Hospital" },
    place: { ar: "قسم طب الأطفال، ألمانيا", en: "Pediatric Department, Germany" },
  },
];

export const coursesAttended: Entry[] = [
  {
    period: "2013",
    title: { ar: "دورة التنفس الصناعي بوحدة الرعاية المركزة", en: "Mechanical Ventilation Course, Critical Care Unit" },
    place: cuch,
  },
  {
    period: "1996",
    title: { ar: "دورة عملية في تصوير قلب الجنين", en: "Hands-on Fetal Echocardiography Course" },
    place: { ar: "مستشفى كولومبيا بريسبيتيريان، نيويورك، الولايات المتحدة", en: "Columbia Presbyterian Hospital, New York, USA" },
  },
  {
    period: "1995",
    title: { ar: "دورة تصوير القلب عبر المريء (TEE)", en: "Transesophageal Echocardiography (TEE) Course" },
    place: { ar: "مؤسسة كليفلاند كلينك، أوهايو، الولايات المتحدة", en: "Cleveland Clinic Foundation, Cleveland, Ohio, USA" },
  },
];
