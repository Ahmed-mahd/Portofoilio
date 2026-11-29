import type { Text } from "./types";

export type Conference = {
  /** Empty when the CV gives no usable year. */
  year: string;
  title: string;
  venue: string;
  authors?: string;
  details?: string;
  /** Only an address that leads to this item. */
  url?: string;
  place?: Text;
  tag?: Text;
};

const poster: Text = { ar: "ملصق علمي", en: "Poster" };
const abstract: Text = { ar: "ملخص بحثي", en: "Abstract" };
const national: Text = { ar: "محاضرة محلية", en: "National presentation" };

const cairo: Text = { ar: "القاهرة، مصر", en: "Cairo, Egypt" };
const alexandria: Text = { ar: "الإسكندرية، مصر", en: "Alexandria, Egypt" };
const egypt: Text = { ar: "مصر", en: "Egypt" };
const marrakesh: Text = { ar: "مراكش، المغرب", en: "Marrakesh, Morocco" };

const CARDIOALEX = "CardioAlex International Conference";
const ROTATION = "Longitudinal Cardiac Rotation Abnormalities in Children and Young Adults with End-Stage Renal Failure Undergoing Hemodialysis: A Pilot Study";
const RT3D = "Real-Time Three-Dimensional Echocardiography in Valvular Pulmonary Stenosis Among Pediatric Age Group";

export const conferences: Conference[] = [
  { year: "2020", title: "PDA Stenting in Duct-Dependent Pulmonary Circulation by Different Approach: Single-Center Experience", venue: "PICS-AICS Virtual Symposium", authors: "Hala Agha, Osama Abd El Aziz, Sahar Shaker, Amal El-Sisi, Sonia El Seidi, Ola Kamal, Rodina Sobhy, Aya Fatouh, Amira Esmat", url: "https://link.springer.com/article/10.1007/s00246-020-02408-w", place: { ar: "مؤتمر افتراضي", en: "Virtual" }, tag: abstract },
  { year: "2015", title: RT3D, venue: "6th International Conference on Clinical & Experimental Cardiology", details: "Journal of Clinical & Experimental Cardiology, 2015;6(10), C1.026, p. 49", url: "https://www.longdom.org/conference-abstracts-files/2155-9880.C1.026-020.pdf", place: { ar: "سان أنطونيو، الولايات المتحدة", en: "San Antonio, USA" }, tag: abstract },
  { year: "2015", title: ROTATION, venue: "Conference abstract", url: "https://www.longdom.org/conference-abstracts-files/2155-9880.C1.026-024.pdf", tag: abstract },
  { year: "2014", title: RT3D, venue: "19th World Congress on Heart Disease, International Academy of Cardiology", place: { ar: "بوسطن، الولايات المتحدة", en: "Boston, USA" } },
  { year: "2014", title: "Perinatal Changes in Cardiac Function: Improvement from Fetus to Neonate", venue: "24th World Congress on Ultrasound in Obstetrics and Gynecology", place: { ar: "برشلونة، إسبانيا", en: "Barcelona, Spain" } },
  { year: "2014", title: "Three-Dimensional Rotational Angiography in the Catheter Lab", venue: CARDIOALEX, place: alexandria, tag: national },
  { year: "2014", title: "Four-Dimensional Echocardiography in Congenital Mitral Stenosis", venue: CARDIOALEX, place: alexandria, tag: national },
  { year: "2013", title: ROTATION, venue: "Annual Congress of the German Society of Pediatric Cardiology", place: { ar: "فايمار، ألمانيا", en: "Weimar, Germany" }, tag: poster },
  { year: "2013", title: "New Modalities of Visualizing the Heart", venue: "1st Annual Scientific Meeting of Pediatric Cardiac Surgery, Health Insurance Hospital", place: egypt },
  { year: "2013", title: "Fetal Echocardiography: Why? When? Where?", venue: CARDIOALEX, place: alexandria },
  { year: "2013", title: "Early Trimester Fetal Echocardiography", venue: CARDIOALEX, place: alexandria },
  { year: "2013", title: "Four-Dimensional Fetal Echocardiography in Egypt", venue: "Ramses, Stem Cells & Pediatric Cardiology: “Hand in Hand”", place: egypt },
  { year: "2012", title: "Heterotaxia: Role of Fetal Echocardiography", venue: CARDIOALEX, place: alexandria },
  { year: "2012", title: "Role of Echocardiography in the NICU", venue: "3rd Scientific Conference of Pediatric Intensive Care, Ain Shams University", place: alexandria },
  { year: "2011", title: "Echocardiographic Myocardial Performance (Tei Index) Assessment of Right Ventricle in Healthy Newborns", venue: "16th World Congress on Heart Disease, International Academy of Cardiology", place: { ar: "فانكوفر، كندا", en: "Vancouver, Canada" } },
  { year: "2011", title: "Neonatal Cardiac Emergencies", venue: "4th Annual Conference, Society of El Galaa Hospital Friends", place: egypt },
  { year: "2010", title: "Feasibility and Reproducibility of Conventional and Color-Coded Tissue Doppler M-Mode Echocardiography in the Assessment of Septal-to-Posterior Wall Motion Delay in Children with Right Ventricular Pacing", venue: "Association for European Paediatric and Congenital Cardiology meeting", place: { ar: "إنسبروك، النمسا", en: "Innsbruck, Austria" }, tag: poster },
  { year: "2010", title: "Four-Dimensional Echocardiographic Assessment of Semilunar Valves", venue: "3rd International Meeting of Pediatric Cardiology and Cardiac Surgery" },
  { year: "2009", title: "Cardiovascular Changes in End-Stage Renal Failure Patients", venue: "21st Annual Conference of the Pediatrics Department, Cairo University", place: cairo },
  { year: "2007", title: "Dermatoglyphic Profile Pattern: An Egyptian Study Among Children with Rheumatic Fever and Rheumatic Heart Disease", venue: "International Congress of Pediatrics", place: { ar: "أثينا، اليونان", en: "Athens, Greece" } },
  { year: "2007", title: "Neurocardiogenic Syncope: Head-Up Tilt Test as a Diagnostic Tool in Children", venue: "19th Annual Conference of the Pediatrics Department, Cairo University", place: cairo },
  { year: "2003", title: "Correlation Between Neurological and Ocular Findings in Craniofacial Anomalies", venue: "6th Ophthalmic Panarab African International Conference", place: { ar: "تونس", en: "Tunis" } },
  { year: "2003", title: "Acute Follicular Tonsillitis Among Egyptian Children: Towards New Emerging Pathogens with Changing Therapeutic Strategies", venue: "UMEMPS Congress", place: marrakesh, tag: poster },
  { year: "2003", title: "Infants and Children with Protein Energy Malnutrition: Cardiac Aspect and Echocardiographic Systolic, Diastolic and LV Mass Indices", venue: "UMEMPS Congress", place: marrakesh, tag: poster },
  { year: "2003", title: "Anterior Malaligned Ventricular Septal Defect: An Echocardiographic Finding and Its Clinical Implication", venue: "16th Annual Egyptian Pediatric Conference", place: egypt },
  { year: "2000", title: "Neurological and Neuro-Ophthalmological Manifestations of Craniosynostosis Syndromes", venue: "Egyptian Ophthalmology Society annual meeting", place: cairo },
  { year: "2000", title: "Predictive Accuracy of the Different Diagnostic Measures in Neurologically Free Syncope in Children", venue: "Egyptian Ophthalmology Society annual meeting", place: cairo },
  { year: "1994", title: "Neonatal Cyanosis", venue: "International Pediatric Congress", place: cairo },
  { year: "", title: "Cardiac Aspect and Echocardiographic Assessment of Systolic, Diastolic and LV Mass Indices Among Infants with Protein Energy Malnutrition", venue: "American Society of Echocardiography meeting", place: { ar: "واشنطن العاصمة، الولايات المتحدة", en: "Washington, DC, USA" }, tag: poster },
  { year: "", title: "Turcot Syndrome and Optic Nerve Glioma: A New Association", venue: "American Academy of Ophthalmology meeting", details: "With Prof. Lindsey D. Allan", place: { ar: "نيو أورلينز، الولايات المتحدة", en: "New Orleans, USA" } },
];

/** Newest first; items without a year go in their own last group. */
export const conferenceGroups: { id: string; label: Text; from: number; to: number }[] = [
  { id: "2013", label: { ar: "من 2013 حتى الآن", en: "2013 onwards" }, from: 2013, to: 9999 },
  { id: "2007", label: { ar: "من 2007 إلى 2012", en: "2007 to 2012" }, from: 2007, to: 2012 },
  { id: "1994", label: { ar: "من 1994 إلى 2006", en: "1994 to 2006" }, from: 1994, to: 2006 },
  { id: "undated", label: { ar: "مشاركات أخرى", en: "Other presentations" }, from: 0, to: 0 },
];
