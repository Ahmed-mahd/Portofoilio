"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { professorData } from "./data";

// ─── SVG ICON COMPONENTS ──────────────────────────────────
const Icons = {
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  heartbeat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  echocardiography: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      <circle cx="12" cy="12" r="10" opacity="0.3"/>
    </svg>
  ),
  fetalCardiology: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  congenitalHeart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      <path d="M12 5.67v15.56" opacity="0.5"/>
    </svg>
  ),
  rheumaticHeart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      <path d="M9 11l2 2 4-4" />
    </svg>
  ),
  publications: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  conferences: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  students: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  experience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  journal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  researchGate: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.036.552v2.715h3.914l-.407 3.57h-3.507v9.202H12.27V9.049H9.578V5.479h2.692V3.345c0-1.296.324-2.363.973-3.2C13.891.488 14.749.121 15.816.004c.367-.04.734-.004 1.1.004h2.67V3.57h-1.577c-.408 0-.706.024-.893.072-.187.048-.328.14-.422.275-.094.134-.14.326-.14.574v1.504h3.033z" />
    </svg>
  ),
  googleScholar: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
    </svg>
  ),
  orcid: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-3.919-3.722h-2.4z" />
    </svg>
  ),
  scopus: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.5c5.247 0 9.5 4.253 9.5 9.5s-4.253 9.5-9.5 9.5S2.5 17.247 2.5 12 6.753 2.5 12 2.5zm0 3.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" />
    </svg>
  ),
  arrowUp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  externalLink: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  mapPin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
};

const getServiceIcon = (icon: string) => Icons[icon as keyof typeof Icons] || Icons.heartbeat;
const getStatIcon = (icon: string) => Icons[icon as keyof typeof Icons] || Icons.publications;

const copy = {
  ar: {
    about: "نبذة عني", expertise: "مجالات التخصص", career: "المسيرة المهنية", publications: "الأبحاث المنشورة", contact: "تواصل معنا",
    appointment: "حجز موعد", pediatric: "طب قلب الأطفال · قصر العيني", professor: "أستاذ طب الأطفال وقلب الأطفال",
    learnMore: "اعرف المزيد", location: "الموقع", specialty: "التخصص", phone: "الهاتف", email: "البريد الإلكتروني",
    aboutLabel: "نبذة", aboutSubtitle: "رائدة في طب قلب الأطفال وتصوير القلب بالموجات فوق الصوتية، ملتزمة بتطوير رعاية القلب للأطفال.",
    excellence: "التميز في رعاية قلوب الأطفال", education: "التعليم", academic: "الخلفية الأكاديمية",
    expertiseLabel: "التخصص", expertiseSubtitle: "متخصصة في تشخيص أمراض قلب الأطفال، وقلب الجنين، والبحث العلمي المتقدم.",
    impact: "الأثر الأكاديمي", careerLabel: "المسيرة المهنية", careerSubtitle: "مسيرة متميزة في الطب الأكاديمي والممارسة السريرية والبحث العلمي الدولي.",
    researchLabel: "محور البحث", research: "الاهتمامات البحثية", researchSubtitle: "استكشاف أساليب مبتكرة في تشخيص وعلاج أمراض قلب الأطفال.",
    all: "الكل", recent: "2020 وما بعد", mid: "2015–2019", classic: "قبل 2015", showAll: "عرض جميع الأبحاث", showLess: "عرض أقل",
    conferencesLabel: "الحضور الدولي", conferences: "المؤتمرات العلمية", thesesLabel: "الإشراف الأكاديمي", theses: "الرسائل العلمية",
    recognition: "التقدير والعضويات", awards: "الجوائز والعضويات", getInTouch: "تواصل معنا", contactSubtitle: "للمواعيد والاستشارات والاستفسارات الأكاديمية.",
    address: "العنوان", officeHours: "مواعيد العمل", fullName: "الاسم الكامل", subject: "الموضوع", message: "الرسالة", send: "إرسال الرسالة",
    namePlaceholder: "اكتب اسمك", emailPlaceholder: "your@email.com", subjectPlaceholder: "موضوع الاستفسار", messagePlaceholder: "اكتب رسالتك هنا...",
    language: "English", years: "عاماً من الخبرة", publicationsCount: "بحثاً منشوراً", conferencesCount: "مشاركة علمية", thesesCount: "رسالة تمت الإشراف عليها"
  },
  en: {
    about: "About", expertise: "Expertise", career: "Career", publications: "Publications", contact: "Contact", appointment: "Book Appointment",
    pediatric: "Pediatric Cardiology · Kasr Al Ainy", professor: "Professor of Pediatrics & Pediatric Cardiology", learnMore: "Learn More",
    location: "Location", specialty: "Specialty", phone: "Phone", email: "Email", aboutLabel: "About", aboutSubtitle: "A pioneer in pediatric cardiology and echocardiography, dedicated to advancing cardiac care for children.",
    excellence: "Dedicated to Pediatric Cardiac Excellence", education: "Education", academic: "Academic Background", expertiseLabel: "Expertise", expertiseSubtitle: "Specializing in advanced pediatric cardiac diagnostics, fetal cardiology, and internationally recognized research.",
    impact: "Academic Impact", careerLabel: "Career", careerSubtitle: "A distinguished career in academic medicine, clinical practice, and international research leadership.", researchLabel: "Research Focus", research: "Research Interests", researchSubtitle: "Exploring innovative approaches in pediatric cardiac diagnostics and treatment.",
    all: "All", recent: "2020+", mid: "2015–2019", classic: "Before 2015", showAll: "Show All Publications", showLess: "Show Less", conferencesLabel: "International Presence", conferences: "Conference Presentations", thesesLabel: "Mentorship", theses: "Supervised Theses", recognition: "Recognition", awards: "Awards & Memberships", getInTouch: "Get in Touch", contactSubtitle: "For appointments, consultations, or academic inquiries.",
    address: "Address", officeHours: "Office Hours", fullName: "Full Name", subject: "Subject", message: "Message", send: "Send Message", namePlaceholder: "Your name", emailPlaceholder: "your@email.com", subjectPlaceholder: "Subject of your inquiry", messagePlaceholder: "Your message...", language: "العربية", years: "Years of Experience", publicationsCount: "Journal Publications", conferencesCount: "Conference Presentations", thesesCount: "Supervised Theses"
  }
} as const;

// ─── ANIMATED COUNTER ─────────────────────────────────────
function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// ─── MAIN PAGE ────────────────────────────────────────────
export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const currentYear = new Date().getFullYear();
  const [showAllPubs, setShowAllPubs] = useState(false);
  const [pubFilter, setPubFilter] = useState<string>("all");
  const d = professorData;
  const t = copy[language];
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.body.classList.toggle("rtl", isArabic);
  }, [language, isArabic]);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("animated");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-on-scroll, .animate-stagger").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loaded]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const filteredPubs = pubFilter === "all"
    ? d.publications
    : d.publications.filter((p) => {
        const y = parseInt(p.year);
        if (pubFilter === "recent") return y >= 2020;
        if (pubFilter === "2015-2019") return y >= 2015 && y <= 2019;
        if (pubFilter === "classic") return y < 2015;
        return true;
      });

  const displayedPubs = showAllPubs ? filteredPubs : filteredPubs.slice(0, 8);

  return (
    <>
      {/* LOADER */}
      <div className={`loader-screen ${loaded ? "hidden" : ""}`}>
        <div className="loader-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28" style={{ color: "var(--color-primary)" }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
        <div className="loader-bar"><div className="loader-bar-fill" /></div>
      </div>

      {/* NAVIGATION */}
      <nav className={`nav ${navScrolled ? "scrolled" : ""}`} id="nav">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollToSection("hero"); }}>
            <div className="nav-logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20" style={{ color: "var(--color-primary)" }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <span className="nav-logo-text">Prof. Sheta</span>
          </a>
          <button className={`nav-toggle ${mobileMenuOpen ? "active" : ""}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
          <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
            {[["about","About"],["services","Expertise"],["experience","Career"],["publications","Publications"],["contact","Contact"]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToSection(id); }}>{label}</a></li>
            ))}
            <li><button type="button" className="language-toggle" onClick={() => setLanguage(isArabic ? "en" : "ar")} aria-label={`Switch to ${t.language}`}>{t.language}</button></li><li><a href={d.contact.appointmentUrl} className="nav-cta">{t.appointment}</a></li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg"><div className="hero-bg-gradient" /><div className="hero-bg-pattern" /></div>
        <div className="hero-heartbeat-line" aria-hidden="true">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth="2">
            <path d="M0 40 L300 40 L350 10 L380 70 L410 20 L440 60 L470 40 L900 40 L950 10 L980 70 L1010 20 L1040 60 L1070 40 L1200 40" />
          </svg>
        </div>
        <div className="hero-particles">{[...Array(8)].map((_, i) => <div key={i} className="particle" />)}</div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge"><div className="hero-badge-dot" />{t.pediatric}</div>
            <h1 className="hero-name">Prof. Sahar <span className="hero-name-highlight">Sheta</span></h1>
            <p className="hero-title">{isArabic ? d.titleArabic : d.title} — {d.name.credentials}</p>
            <p className="hero-institution">{isArabic ? d.institutionArabic : d.institution}</p>
            <p className="hero-description">{d.hero.subtitle}</p>
            <div className="hero-actions">
              <a href={d.contact.appointmentUrl} className="btn btn-primary">{t.appointment} {Icons.arrowRight}</a>
              <a href="#about" className="btn btn-outline" onClick={(e) => { e.preventDefault(); scrollToSection("about"); }}>{t.learnMore}</a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-glow" /><div className="hero-image-frame" />
              <div className="hero-image">
                <Image src={d.about.image} alt={d.name.full} fill sizes="(max-width: 768px) 220px, 380px" style={{ objectFit: "cover" }} priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <div className="info-bar"><div className="container"><div className="info-bar-grid">
        <div className="info-bar-item"><div className="info-bar-icon">{Icons.location}</div><div><div className="info-bar-label">{t.location}</div><div className="info-bar-value">{d.contact.location}</div></div></div>
        <div className="info-bar-item"><div className="info-bar-icon">{Icons.heart}</div><div><div className="info-bar-label">{t.specialty}</div><div className="info-bar-value">{isArabic ? "طب قلب الأطفال" : "Pediatric Cardiology"}</div></div></div>
        <div className="info-bar-item"><div className="info-bar-icon">{Icons.phone}</div><div><div className="info-bar-label">{t.phone}</div><div className="info-bar-value"><a href={`tel:${d.contact.phone.replace(/\s/g, "")}`}>{d.contact.phone}</a></div></div></div>
        <div className="info-bar-item"><div className="info-bar-icon">{Icons.mail}</div><div><div className="info-bar-label">{t.email}</div><div className="info-bar-value"><a href={`mailto:${d.contact.email}`}>{d.contact.email}</a></div></div></div>
      </div></div></div>

      {/* ABOUT */}
      <section className="section" id="about"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.aboutLabel}<span className="section-label-line" /></div>
          <h2 className="section-title">Prof. Sahar Shaker Sheta</h2>
          <p className="section-subtitle">{t.aboutSubtitle}</p>
        </div>
        <div className="about-grid">
          <div className="animate-on-scroll"><div className="about-image-card">
            <Image src={d.about.image} alt={d.name.full} width={500} height={600} style={{ width: "100%", height: "auto" }} />
            <div className="about-image-overlay"><h3>{d.name.full}</h3><p>{d.title}</p></div>
          </div></div>
          <div className="about-content animate-on-scroll">
            <h3>{t.excellence}</h3>
            <div className="about-bio">
              {d.about.bio.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              <p className="arabic-text" style={{ color: "var(--color-secondary-dark)", marginTop: "1rem", fontSize: "0.95rem" }}>{d.about.bioArabic}</p>
            </div>
            <div className="about-details-grid">
              <div className="about-detail"><span className="about-detail-label">Specialty</span><span className="about-detail-value">{d.department}</span></div>
              <div className="about-detail"><span className="about-detail-label">Institution</span><span className="about-detail-value">Kasr Al Ainy, Cairo University</span></div>
              <div className="about-detail"><span className="about-detail-label">Email</span><span className="about-detail-value">{d.contact.email}</span></div>
              <div className="about-detail"><span className="about-detail-label">Phone</span><span className="about-detail-value">{d.contact.phone}</span></div>
            </div>
            <div className="about-social">{Object.entries(d.social).map(([key, url]) => (
              <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={key}>{Icons[key as keyof typeof Icons]}</a>
            ))}</div>
          </div>
        </div>
      </div></section>

      {/* EDUCATION */}
      <section className="section section-alt" id="education"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.education}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.academic}</h2>
          <p className="section-subtitle">A strong foundation from Egypt&apos;s most prestigious medical institution.</p>
        </div>
        <div className="timeline animate-on-scroll">{d.education.map((edu, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot" /><div className="timeline-year">{edu.year}</div>
            <div className="timeline-degree">{edu.degree}</div><div className="timeline-institution">{edu.institution}</div>
            {edu.thesis && <div className="timeline-thesis">Thesis: {edu.thesis}</div>}
          </div>
        ))}</div>
      </div></section>

      {/* SERVICES */}
      <section className="section" id="services"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.expertiseLabel}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.expertise}</h2>
          <p className="section-subtitle">{t.expertiseSubtitle}</p>
        </div>
        <div className="services-grid animate-stagger">{d.services.map((service, i) => (
          <div className="service-card" key={i}>
            <div className="service-icon">{getServiceIcon(service.icon)}</div>
            <h3>{service.title}</h3>
            <p className="arabic-text" style={{ fontSize: "0.8rem", color: "var(--color-secondary-dark)", marginBottom: "0.5rem" }}>{service.titleArabic}</p>
            <p>{isArabic ? service.titleArabic : service.description}</p>
          </div>
        ))}</div>
      </div></section>

      {/* STATISTICS */}
      <section className="section stats-section" id="statistics"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label" style={{ color: "var(--color-secondary)" }}><span className="section-label-line" />{t.impact}<span className="section-label-line" /></div>
          <h2 className="section-title" style={{ color: "white" }}>{t.impact}</h2>
        </div>
        <div className="stats-grid animate-stagger">{d.statistics.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{getStatIcon(stat.icon)}</div>
            <div className="stat-number"><AnimatedCounter target={stat.value} /><span style={{ fontSize: "1.5rem" }}>+</span></div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}</div>
      </div></section>

      {/* EXPERIENCE */}
      <section className="section" id="experience"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.careerLabel}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.career}</h2>
          <p className="section-subtitle">{t.careerSubtitle}</p>
        </div>
        <div className="experience-list animate-stagger">{d.experience.map((exp, i) => (
          <div className="experience-card" key={i}>
            <div className="experience-period">{exp.period}</div>
            <div className="experience-content"><h3>{exp.title}</h3><div className="institution">{exp.institution}</div><p>{exp.description}</p></div>
          </div>
        ))}</div>
      </div></section>

      {/* RESEARCH INTERESTS */}
      <section className="section section-dark" id="research"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label" style={{ color: "var(--color-secondary)" }}><span className="section-label-line" />{t.researchLabel}<span className="section-label-line" /></div>
          <h2 className="section-title" style={{ color: "white" }}>{t.research}</h2>
          <p className="section-subtitle">{t.researchSubtitle}</p>
        </div>
        <div className="research-tags animate-stagger">{d.researchInterests.map((interest, i) => <span className="research-tag" key={i}>{interest}</span>)}</div>
      </div></section>

      {/* PUBLICATIONS */}
      <section className="section" id="publications"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.publications}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.publications}</h2>
          <p className="section-subtitle">{d.publications.length} peer-reviewed publications including articles in Circulation, European Heart Journal, and The Lancet Global Health.</p>
        </div>
        <div className="pub-filters animate-on-scroll">
          {[["all",t.all],["recent",t.recent],["2015-2019",t.mid],["classic",t.classic]].map(([key, label]) => (
            <button key={key} className={`pub-filter-btn ${pubFilter === key ? "active" : ""}`} onClick={() => { setPubFilter(key); setShowAllPubs(false); }}>{label}</button>
          ))}
        </div>
        <div className="publications-list animate-stagger">{displayedPubs.map((pub, i) => (
          <div className="publication-card" key={i}>
            <div className="publication-type-badge">{Icons.journal}</div>
            <div className="publication-info">
              <h4>{pub.title}</h4>
              <div className="publication-meta">{pub.authors && <>{pub.authors}<br /></>}<span>{pub.journal}</span>{pub.year ? ` · ${pub.year}` : ""}</div>
              {pub.doi && pub.doi !== "#" && <a href={pub.doi} target="_blank" rel="noopener noreferrer" className="publication-link">View Publication {Icons.externalLink}</a>}
            </div>
          </div>
        ))}</div>
        {filteredPubs.length > 8 && <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <button className="btn btn-outline-dark" onClick={() => setShowAllPubs(!showAllPubs)}>{showAllPubs ? t.showLess : `${t.showAll} (${filteredPubs.length})`}</button>
        </div>}
        <div style={{ textAlign: "center", marginTop: "1.5rem" }} className="animate-on-scroll">
          <a href={d.social.googleScholar} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Google Scholar Profile {Icons.externalLink}</a>
        </div>
      </div></section>

      {/* CONFERENCES */}
      <section className="section section-alt" id="conferences"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.conferencesLabel}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.conferences}</h2>
          <p className="section-subtitle">Selected international presentations from {d.conferences.length} of 31+ conference appearances worldwide.</p>
        </div>
        <div className="conferences-grid animate-stagger">{d.conferences.map((conf, i) => (
          <div className="conference-card" key={i}>
            <div className="conference-year">{conf.year}</div>
            <div className="conference-content"><h4>{conf.title}</h4><p className="conference-venue">{conf.venue}</p><p className="conference-location">{Icons.mapPin} {conf.location}</p></div>
          </div>
        ))}</div>
      </div></section>

      {/* SUPERVISED THESES */}
      <section className="section" id="theses"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.thesesLabel}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.theses}</h2>
          <p className="section-subtitle">Over 22 M.Sc. and MD theses supervised, shaping the next generation of pediatric cardiologists.</p>
        </div>
        <div className="theses-grid animate-stagger">{d.supervisedTheses.map((thesis, i) => (
          <div className="thesis-card" key={i}><div className="thesis-badge">{thesis.degree}</div><h4>{thesis.title}</h4><p>{thesis.university} · {thesis.year}</p></div>
        ))}</div>
      </div></section>

      {/* AWARDS & MEMBERSHIPS */}
      <section className="section section-dark" id="awards"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label" style={{ color: "var(--color-secondary)" }}><span className="section-label-line" />{t.recognition}<span className="section-label-line" /></div>
          <h2 className="section-title" style={{ color: "white" }}>{t.awards}</h2>
        </div>
        <div className="awards-grid animate-stagger">{d.awards.map((award, i) => (
          <div className="award-card" key={i}><div className="award-icon">{Icons.award}</div><div className="award-info"><h4>{award.title}</h4><p>{award.organization}</p><p className="award-year">{award.year}</p></div></div>
        ))}</div>
        <div className="memberships-list animate-stagger">{d.memberships.map((m, i) => (
          <div className="membership-item" key={i}><span className="membership-bullet" />{m}</div>
        ))}</div>
      </div></section>

      {/* CONTACT */}
      <section className="section" id="contact"><div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-label"><span className="section-label-line" />{t.getInTouch}<span className="section-label-line" /></div>
          <h2 className="section-title">{t.contact}</h2>
          <p className="section-subtitle">{t.contactSubtitle}</p>
        </div>
        <div className="contact-grid animate-on-scroll">
          <div className="contact-info-list">
            <div className="contact-info-item"><div className="contact-info-icon">{Icons.location}</div><div><div className="contact-info-label">{t.address}</div><div className="contact-info-value">{d.contact.address}</div></div></div>
            <div className="contact-info-item"><div className="contact-info-icon">{Icons.phone}</div><div><div className="contact-info-label">{t.phone}</div><div className="contact-info-value"><a href={`tel:${d.contact.phone.replace(/\s/g, "")}`}>{d.contact.phone}</a></div></div></div>
            <div className="contact-info-item"><div className="contact-info-icon">{Icons.mail}</div><div><div className="contact-info-label">{t.email}</div><div className="contact-info-value"><a href={`mailto:${d.contact.email}`}>{d.contact.email}</a></div></div></div>
            <div className="contact-info-item"><div className="contact-info-icon">{Icons.clock}</div><div><div className="contact-info-label">{t.officeHours}</div><div className="contact-info-value">{d.contact.officeHours}</div></div></div>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group"><label htmlFor="contact-name">{t.fullName}</label><input type="text" id="contact-name" placeholder={t.namePlaceholder} /></div>
              <div className="form-group"><label htmlFor="contact-email">{t.email}</label><input type="email" id="contact-email" placeholder={t.emailPlaceholder} /></div>
            </div>
            <div className="form-group"><label htmlFor="contact-subject">{t.subject}</label><input type="text" id="contact-subject" placeholder={t.subjectPlaceholder} /></div>
            <div className="form-group"><label htmlFor="contact-message">{t.message}</label><textarea id="contact-message" placeholder={t.messagePlaceholder} /></div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>{t.send} {Icons.arrowRight}</button>
          </form>
        </div>
      </div></section>

      {/* FOOTER */}
      <footer className="footer"><div className="container"><div className="footer-inner">
        <div className="footer-logo">
          <div className="footer-logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16" style={{ color: "var(--color-primary)" }}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <span className="footer-text">© {currentYear} {d.name.full}. All rights reserved.</span>
        </div>
        <div className="footer-social">{Object.entries(d.social).map(([key, url]) => (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={key}>{Icons[key as keyof typeof Icons]}</a>
        ))}</div>
      </div></div></footer>

      {/* SCROLL TO TOP */}
      <button className={`scroll-top ${showScrollTop ? "visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top">{Icons.arrowUp}</button>
    </>
  );
}
