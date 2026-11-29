import type { Text } from "./types";

export type Thesis = { year: string; title: string; degree: Text; university?: Text; student?: string; url?: string };

const msc: Text = { ar: "ماجستير", en: "M.Sc." };
const md: Text = { ar: "دكتوراه", en: "M.D." };
const postgraduate: Text = { ar: "رسالة دراسات عليا", en: "Postgraduate thesis" };
const cairo: Text = { ar: "جامعة القاهرة", en: "Cairo University" };
const ainShams: Text = { ar: "جامعة عين شمس", en: "Ain Shams University" };

export const supervisedTheses: Thesis[] = [
  { year: "2014", title: "Early Detection of Congenital Heart Disease in the First Trimester in High-Risk Pregnancy", degree: msc, university: cairo },
  { year: "2014", title: "Assessment of the Fetal Heart in the First Trimester for Detection of Major Cardiac Anomalies", degree: md, university: cairo },
  { year: "2014", title: "Fetal Versus Neonatal Echocardiography in Congenital Heart Disease: A Prospective Cross-Sectional Study", degree: md, university: cairo },
  { year: "2014", title: "Study of the Ductus Venosus in the First Trimester and Its Relation to Fetal Abnormalities", degree: postgraduate, university: cairo },
  { year: "2014", title: "Multimodality Echocardiography in Assessment of Hemodynamically Significant VSD", degree: msc, university: cairo },
  { year: "2013", title: "Tissue Doppler and Speckle Tracking in Children with Rickets", degree: msc, university: cairo },
  { year: "2012", title: "Accuracy and Feasibility of Real-Time Three-Dimensional Transthoracic Echocardiography in Valvular Pulmonary Stenosis Pre- and Post-Catheterization", degree: msc, university: cairo },
  { year: "2011", title: "Dermatoglyphic Profile Pattern: An Egyptian Study Among Children with Rheumatic Fever and Rheumatic Heart Disease", degree: msc, university: ainShams },
  { year: "2011", title: "Prevalence of Rheumatic Heart Disease in Egypt Among Pediatric Age Group", degree: msc, university: cairo },
  { year: "2010", title: "Association of Polymorphism Within the Promoter Region of Tumor Necrosis Factor Alpha with Development of Rheumatic Heart Disease", degree: msc, university: cairo },
  { year: "2009", title: "Tissue Doppler Echocardiography Assessment in RV Versus LV Postoperative Pacing", degree: msc, university: cairo },
  { year: "2008", title: "Early Somatic Catch-Up Growth in Postoperative Cardiac Patients at Cairo University Hospitals", degree: msc, university: cairo },
  { year: "2007–2009", title: "Neurodevelopment and Somatic Catch-Up Growth in Children Following Cardiac Surgery", degree: msc, student: "Walid Mahamoud Abd Almagid Sad", url: "https://research.asu.edu.eg/bitstream/12345678/21221/1/74197r663.pdf" },
  { year: "2007", title: "Gestational Age-Specific Mortality Rate in NICU at Cairo University Hospitals", degree: msc, university: cairo },
  { year: "2006", title: "Evaluation of the Health Educational Program for Type I Diabetes Among Egyptian Children", degree: msc, university: cairo },
  { year: "2005", title: "Dermatoglyphic Profile Pattern: An Egyptian Study Among Children with Rheumatic Fever and Rheumatic Heart Disease", degree: msc, university: cairo },
  { year: "2004", title: "Study of Adrenomedullin in Children with Heart Failure", degree: msc, university: cairo },
  { year: "2003", title: "Prevalence and Epidemiology of New Emerging Organisms Causing Acute Follicular Tonsillitis Among Egyptian Children", degree: msc, university: cairo },
  { year: "2002", title: "Re-Evaluation of Management Policy of Patients with High Anti-Streptolysin O Titre", degree: msc, university: cairo },
  { year: "2001", title: "Interleukin Level in Acute and Congestive Heart Failure", degree: msc, university: cairo },
  { year: "1999", title: "Mitral Valve Affection in Rheumatic Activity Without Carditis", degree: msc, university: cairo },
];

export const thesisGroups: { id: string; label: Text; from: number; to: number }[] = [
  { id: "2010", label: { ar: "من 2010 إلى 2014", en: "2010 to 2014" }, from: 2010, to: 9999 },
  { id: "1999", label: { ar: "من 1999 إلى 2009", en: "1999 to 2009" }, from: 0, to: 2009 },
];
