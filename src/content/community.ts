import type { Entry, Text } from "./types";

export const communityText = {
  title: { ar: "العمل المجتمعي", en: "Community Service" },
  intro: {
    ar: "الحملات الصحية القومية، والقوافل الطبية، والعمل التطوعي في خدمة المجتمع.",
    en: "National health campaigns, medical missions and volunteer work.",
  },
  missions: { ar: "القوافل الطبية وحملات الفحص", en: "Medical missions and screening" },
  campaigns: { ar: "الحملات الصحية والعمل التطوعي", en: "Health campaigns and volunteer work" },
};

const mission: Text = { ar: "تقديم الرعاية الطبية للأطفال في المناطق المحرومة", en: "Provided medical care to underserved children" };

export const activities: (Entry & { group: "missions" | "campaigns" })[] = [
  {
    group: "missions",
    period: "2014, 2016",
    title: { ar: "حملات الفحص بالموجات فوق الصوتية على القلب", en: "Echocardiography screening campaigns" },
    place: { ar: "محافظات نائية محرومة من الخدمات الطبية", en: "Medically underserved remote governorates" },
    note: {
      ar: "فحص قلب بالموجات فوق الصوتية للكشف عن أمراض القلب الخلقية والروماتيزمية",
      en: "Screening for congenital and rheumatic heart disease",
    },
  },
  {
    group: "missions",
    period: "2014",
    title: { ar: "قافلة طب الأطفال مع الاتحاد الدولي لجمعيات الصليب الأحمر والهلال الأحمر", en: "Pediatric medical mission, International Red Cross and Red Crescent Societies" },
    place: { ar: "صعيد مصر", en: "Upper Egypt" },
    note: mission,
  },
  {
    group: "missions",
    period: "2013",
    title: { ar: "قافلة طب الأطفال مع الهلال الأحمر المصري", en: "Pediatric medical mission, Egyptian Red Crescent Society" },
    place: { ar: "الخرطوم، السودان", en: "Khartoum, Sudan" },
    note: mission,
  },
  {
    group: "campaigns",
    period: "2004",
    title: { ar: "الحملة القومية لمكافحة شلل الأطفال (USAID)", en: "USAID National Polio Campaign" },
    note: { ar: "المشاركة بصفة مشرفة ومراجِعة في الحملة الفرعية لمكافحة شلل الأطفال", en: "Supervisor and auditor in the Sub-National Polio Campaign" },
  },
  {
    group: "campaigns",
    period: "1991–1994",
    title: { ar: "الحملات القومية للتطعيم", en: "National immunization campaigns" },
    note: {
      ar: "المشاركة خلال فترة النيابة في حملات التطعيم على مستوى الجمهورية التي نظمتها مستشفيات جامعة القاهرة ووزارة الصحة المصرية",
      en: "Nationwide campaigns organized by Cairo University Hospitals and the Egyptian Ministry of Health, during residency",
    },
  },
  {
    group: "campaigns",
    period: "1991",
    title: { ar: "إدارة الصحة المدرسية بوزارة الصحة المصرية", en: "School Health Service Department, Ministry of Health, Egypt" },
    points: [
      { ar: "تنفيذ برامج الإصحاح البيئي في المدارس", en: "School sanitation programs" },
      { ar: "تطعيم تلاميذ المدارس", en: "Immunization of schoolchildren" },
      { ar: "متابعة مراحل النمو السلوكي والجسدي", en: "Monitoring behavioral and physical developmental milestones" },
      {
        ar: "التثقيف الغذائي للفتيات والنساء في سن الإنجاب، بما يشمل التغذية أثناء الحمل والرضاعة الطبيعية",
        en: "Nutrition education for girls and women of childbearing age, including prenatal nutrition and breastfeeding",
      },
    ],
  },
  {
    group: "campaigns",
    period: "1988",
    title: { ar: "مركز رعاية الأمومة", en: "Maternal Healthcare Center" },
    note: {
      ar: "تقديم التثقيف الصحي للنساء في سن الإنجاب حول القضايا الصحية الأساسية للمرأة والطفل والأسرة",
      en: "Health education for women of childbearing age on essential issues affecting women, children and families",
    },
  },
  {
    group: "campaigns",
    title: { ar: "المركز الطبي الوقائي بمستشفى الأطفال الجديد، جامعة القاهرة", en: "Preventive Medical Center, New Children's Hospital, Cairo University" },
    note: {
      ar: "متطوعة ضمن فريق المركز الذي أنشأته الحكومة اليابانية بالقاهرة، لتقديم الدعم الطبي مرتين أسبوعياً للأطفال الذين يعانون من مشكلات التغذية",
      en: "Staff volunteer, giving twice-weekly medical support to children with nutritional problems at the center established by the Japanese Government in Cairo",
    },
  },
  {
    group: "campaigns",
    title: { ar: "حملات التبرع بالدم", en: "Blood donation campaigns" },
    note: {
      ar: "التطوع في حملات متعددة عبر الوحدات المتنقلة لوزارة الصحة، لدعم التبرع بالدم وفحص التهاب الكبد وفيروس نقص المناعة البشرية",
      en: "Volunteered with Ministry of Health mobile units, supporting blood donation and screening for hepatitis and HIV",
    },
  },
];
