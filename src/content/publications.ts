import type { Text } from "./types";

export type Publication = {
  /** Empty when the record has no confirmed year. */
  year: string;
  title: string;
  journal: string;
  /** Volume, issue, pages and DOI, as recorded. */
  details?: string;
  authors?: string;
  /** Only an address that leads to this item. */
  url?: string;
  tag?: Text;
};

const collaborative: Text = { ar: "مساهمة بحثية جماعية", en: "Collaborative contribution" };
const EHJ = "Egyptian Heart Journal";
const KEMJ = "Kasr El Eini Medical Journal";
const GEPA = "Gazette of the Egyptian Pediatric Association";
const EPAG = "Egyptian Pediatric Association Gazette";
const AJP = "Alexandria Journal of Pediatrics";

export const publications: Publication[] = [
  { year: "2026", title: "Screening of Pediatric Patients with Congenital Anomalies of the Kidney and Urinary Tract for Associated Congenital Heart Disease in a Tertiary Care Setting", journal: "Pediatric Nephrology", details: "41:4609–4616. DOI: 10.1007/s00467-026-07454-9", url: "https://pubmed.ncbi.nlm.nih.gov/42432369/" },
  { year: "2026", title: "Left Atrium Function Study Affection and Myocardial Deformations Before and After Ventricular Septal Defect Surgical Closure", journal: "Journal of Cardiovascular Echography", details: "36(3):244–249. DOI: 10.4103/jcecho.jcecho_56_25", url: "https://doi.org/10.4103/jcecho.jcecho_56_25" },
  { year: "2026", title: "The Blood Speckle Tracking Fluid Dynamics Before and After Ventricular Septal Defect Surgery", journal: "Journal of Cardiovascular Echography", details: "36(3):277–286. DOI: 10.4103/jcecho.jcecho_169_25", url: "https://doi.org/10.4103/jcecho.jcecho_169_25" },
  { year: "2026", title: "Prenatal Detection of Interatrial Septal Aneurysm With Postnatal Follow-Up: A Rare Pediatric Case of Arrhythmia in a Two-Year-Old Male", journal: "Cureus", details: "18(4):e106728. DOI: 10.7759/cureus.106728", url: "https://doi.org/10.7759/cureus.106728" },
  { year: "2025", title: "Comparative Study Between Oral and Intralesional Injection of Beta-Blocker in the Treatment of Infantile Capillary Hemangioma", journal: EPAG, details: "DOI: 10.1186/s43054-025-00371-w", url: "https://doi.org/10.1186/s43054-025-00371-w" },
  { year: "2025", title: "Interventional Nutritional Rehabilitation Regimen Impact on Myocardial Function Indices in Infants with Interventricular Septal Defect", journal: EPAG, details: "73:25. DOI: 10.1186/s43054-025-00359-6", authors: "Sahar S. Sheta, Khalil Abdelkhalek, Hanan Zekri Khaled, Nadeen Eltoukhy, Mohamed Gamal, Christine G. Salama", url: "https://doi.org/10.1186/s43054-025-00359-6" },
  { year: "2024", title: "Vitamin D Levels and Its Correlation with the Severity of Mitral Valve Insufficiency in Rheumatic Heart Disease Pediatric Patients: A Case Control Study from Egypt", journal: "African Journal of Biological Sciences", details: "6(14):5608–5622. DOI: 10.48047/AFJBS.6.14.2024.5608-5622", url: "https://www.afjbs.com/uploads/paper/7fe5ec274dcc23136ca021f5d1d6dac1.pdf" },
  { year: "2023", title: "Developmental Assessment of Infants with Congenital Heart Disease: A Cross-Sectional Study", journal: EPAG, details: "71:2. DOI: 10.1186/s43054-022-00154-7", url: "https://doi.org/10.1186/s43054-022-00154-7" },
  { year: "2022", title: "Margin Between Success and Failure of PDA Stenting for Duct-Dependent Pulmonary Circulation", journal: "PLOS ONE", details: "17(4):e0265031. DOI: 10.1371/journal.pone.0265031. PMID: 35421117", authors: "Agha HM, Abd-El Aziz O, Kamel O, Sheta SS, El-Sisi A, El-Saiedi S, et al.", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0265031" },
  { year: "2020", title: "Experience with Balloon Pulmonary Valvuloplasty and Predictors of Outcome: A Ten-Year Study", journal: "Cardiology in the Young", details: "30(4):482–488. DOI: 10.1017/S1047951120000360", url: "https://pubmed.ncbi.nlm.nih.gov/32070441/" },
  { year: "2019", title: "Fetal Heart Examination at the Time of 13 Weeks Scan: A 5 Years' Prospective Study", journal: "Journal of Perinatal Medicine", details: "47(8):871–878. DOI: 10.1515/jpm-2019-0143", url: "https://doi.org/10.1515/jpm-2019-0143" },
  { year: "2018", title: "Participation in Research Improves Overall Patient Management: Insights from the Global Rheumatic Heart Disease Registry (REMEDY)", journal: "Cardiovascular Journal of Africa", details: "29(2):98–105. DOI: 10.5830/CVJA-2017-054", url: "https://pubmed.ncbi.nlm.nih.gov/29570206/" },
  { year: "2016", title: "Clinical Outcomes in 3343 Children and Adults with Rheumatic Heart Disease from 14 Low- and Middle-Income Countries: Two-Year Follow-Up of the Global Rheumatic Heart Disease Registry (the REMEDY Study)", journal: "Circulation", details: "134(19):1456–1466", authors: "REMEDY Study Investigators", url: "https://pubmed.ncbi.nlm.nih.gov/27702773/" },
  { year: "2015", title: "Inhomogeneous Longitudinal Cardiac Rotation and Impaired Left Ventricular Longitudinal Strain in Children and Young Adults with End-Stage Renal Failure Undergoing Hemodialysis", journal: "Echocardiography", details: "32(8):1250–1260. DOI: 10.1111/echo.12842", url: "https://pubmed.ncbi.nlm.nih.gov/25441704/" },
  { year: "2015", title: "Characteristics, Complications, and Gaps in Evidence-Based Interventions in Rheumatic Heart Disease: The Global Rheumatic Heart Disease Registry (the REMEDY Study)", journal: "European Heart Journal", details: "36(18):1115–1122. DOI: 10.1093/eurheartj/ehu449", authors: "REMEDY Study Investigators", url: "https://pubmed.ncbi.nlm.nih.gov/25425448/" },
  { year: "2014", title: "Rheumatic Heart Disease in Africa: The Mosi-o-Tunya Call to Action", journal: "The Lancet Global Health", details: "2(8):e438–e439. DOI: 10.1016/S2214-109X(14)70234-7", url: "https://pubmed.ncbi.nlm.nih.gov/25103507/", tag: collaborative },
  { year: "2012", title: "Rationale and Design of a Global Rheumatic Heart Disease Registry: The REMEDY Study", journal: "American Heart Journal", details: "163(4):535–540.e1", tag: collaborative },
  { year: "2010", title: "Association of Tumor Necrosis Factor-Alpha Polymorphisms with Susceptibility and Clinical Outcomes of Rheumatic Heart Disease", journal: "Saudi Medical Journal", details: "31(6):644–649. PMID: 20563362", authors: "Amal A. Mohamed, Laila A. Rashed, Saher M. Shaker, Rasha I. Ammar", url: "https://pubmed.ncbi.nlm.nih.gov/20563362/" },
  { year: "2008", title: "Early Somatic Catch-Up Growth in Postoperative Cardiac Patients at Cairo University Hospitals", journal: EHJ, details: "60(1)" },
  { year: "2008", title: "Pulsed Doppler-Derived Echocardiographic Assessment of Right Ventricle in Healthy Neonates", journal: EHJ, details: "60(1)" },
  { year: "2008", title: "Dermatoglyphic Profile Pattern: An Egyptian Study Among Children with Rheumatic Fever and Rheumatic Heart Disease", journal: EHJ, details: "60(1):29–35" },
  { year: "2008", title: "Neurocardiogenic Syncope: Head-Up Tilt Test as a Diagnostic Tool in Children", journal: EHJ, details: "60(1):37–43" },
  { year: "2008", title: "Gestational Age-Specific Mortality Rate in NICU at Cairo University Hospitals", journal: KEMJ, details: "14(12)" },
  { year: "2007", title: "Evaluation of the Health Educational Program for Type I Diabetes Among Egyptian Children", journal: GEPA, details: "55(1)" },
  { year: "2007", title: "Protein C Activity, Protein S, Antithrombin III, Factor V Leiden (Q506) and MTHFR 677 C/T Polymorphism in Children with Hepatic Veno-Occlusive Disease", journal: AJP, details: "21(3)" },
  { year: "2007", title: "Effects of L-Carnitine on Cardiac Function in Hemodialyzed Children", journal: "Journal of the Egyptian Society for Pediatric Nephrology and Transplantation", details: "7:73–82", authors: "Bahia Mostafa, Sahar Shaker, Fateena Fadel, Mona Farid, Osama Elsayed Geget" },
  { year: "2005", title: "Study of Adrenomedullin in Children with Heart Failure", journal: AJP, details: "19(1)", authors: "Hala Agha, Sahar Shaker, Amal A. Mohamed", url: "https://applications.emro.who.int/imemrf/Alexandria_j_Pediatrics/2005_19_1_17.pdf" },
  { year: "2004", title: "Optic Nerve Glioma and Colonic Polyposis: Report of a New Association", journal: "Acta Paediatrica", details: "93(9):1259–1260. DOI: 10.1080/08035250410029371", authors: "S. S. Sheta, E. A. El-Toukhy, H. M. Khattab", url: "https://pubmed.ncbi.nlm.nih.gov/15384896/" },
  { year: "2003", title: "Infants and Children with Protein Energy Malnutrition: Cardiac Aspect and Echocardiographic Systolic, Diastolic and LV Mass Indices", journal: EHJ, details: "55(3)" },
  { year: "2003", title: "Anterior Malaligned Ventricular Septal Defect: An Echocardiographic Finding and Its Clinical Implication", journal: AJP, details: "17(1)" },
  { year: "2003", title: "Leaky Mitral Valve in the Pediatric Age Group", journal: GEPA, details: "51(4)" },
  { year: "2003", title: "Acute Follicular Tonsillitis Among Egyptian Children: Towards New Emerging Pathogens with Changing Therapeutic Strategies", journal: GEPA, details: "51(2)" },
  { year: "2003", title: "Correlation Between Neurological and Ocular Findings in Craniofacial Anomalies", journal: KEMJ, details: "9(6)" },
  { year: "2003", title: "Re-Evaluation of Management Policy of Patients with High Anti-Streptolysin O Titre", journal: KEMJ, details: "9(6)" },
  { year: "2001", title: "Valvular Affection in Rheumatic Patients Without Evident Carditis", journal: AJP, details: "15(2)" },
  // Kept last: the journal record gives no confirmed year.
  { year: "", title: "Transcatheter Closure of Ventricular Septal Defects: Early and Midterm Follow-up Results", journal: "CVREP Journal", details: "8(1)", authors: "Sahar S. Sheta, Rasha Amar, Mohamed Samir, Samar Hassan", url: "https://cvrepj.journals.ekb.eg/article_367329.html" },
];

/** Newest first; items without a year go in their own last group. */
export const publicationGroups: { id: string; label: Text; from: number; to: number }[] = [
  { id: "2020", label: { ar: "2020 حتى الآن", en: "2020 to present" }, from: 2020, to: 9999 },
  { id: "2010", label: { ar: "من 2010 إلى 2019", en: "2010 to 2019" }, from: 2010, to: 2019 },
  { id: "2000", label: { ar: "من 2001 إلى 2009", en: "2001 to 2009" }, from: 2001, to: 2009 },
  { id: "undated", label: { ar: "أبحاث أخرى", en: "Other publications" }, from: 0, to: 0 },
];
