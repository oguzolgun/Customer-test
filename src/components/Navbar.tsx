import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import imgLogo from "../assets/clarusway-logo.png";
import { useLanguage, normalizePath } from "@/context/LanguageContext";

const PRIMARY = "#e51a59";
const DARK = "#1a1d2e";

interface CourseMenuModule {
  label: string;
  sub: string;
  to: string;
}

interface CourseMenuItem {
  label: string;
  sub: string;
  to: string;
  modules?: CourseMenuModule[];
}

interface CourseMenuGroup {
  groupLabel: string;
  items: CourseMenuItem[];
}

const deCoursesGroups: CourseMenuGroup[] = [
  {
    groupLabel: "Daten & KI",
    items: [
      {
        label: "AI Engineering",
        sub: "Von Data Analytics bis Agentic AI",
        to: "/it-kurse/ai-engineer-weiterbildung/",
        modules: [
          { label: "Modul 1: Data Analytics & BI", sub: "13 Wochen · Python, SQL, Power BI", to: "/it-kurse/ai-engineer-weiterbildung/#data-analyst" },
          { label: "Modul 2: Data Science & ML", sub: "7 Wochen · Scikit-Learn, ML-Modelle", to: "/it-kurse/ai-engineer-weiterbildung/#ds-foundation" },
          { label: "Modul 3: AI Engineering & Agentic AI", sub: "13 Wochen · LLMs, RAG, Agenten", to: "/it-kurse/ai-engineer-weiterbildung/#ai-mastery" },
        ],
      },
    ],
  },
  {
    groupLabel: "Cloud & DevOps",
    items: [
      {
        label: "AWS & DevOps Engineering, KI-gestützt",
        sub: "IT Grundlagen + 3 KI-gestützte Module",
        to: "/it-kurse/aws-devops-weiterbildung/",
        modules: [
          { label: "IT Grundlagen mit Python", sub: "Einstieg · Computer, Python, Linux, Git", to: "/it-kurse/aws-devops-weiterbildung/#aws-eng-for-beginner" },
          { label: "Modul 1: AWS Cloud Engineer", sub: "3 Monate · AWS CLF-C02, SAA-C03, Amazon Q", to: "/it-kurse/aws-devops-weiterbildung/#aws-eng-for-pro" },
          { label: "Modul 2: DevOps Engineering", sub: "3 Monate · Docker, K8s, Terraform, Bedrock", to: "/it-kurse/aws-devops-weiterbildung/" },
          { label: "Modul 3: Azure Grundlagen", sub: "2 Monate · Azure AZ-900 & Copilot", to: "/it-kurse/aws-devops-weiterbildung/" },
        ],
      },
      { label: "Kubernetes CKAD", sub: "Zertifikatskurs in 4 Wochen", to: "/it-kurse/kubernetes-ckad-zertifikat-kurs/" },
    ],
  },
  {
    groupLabel: "Cyber Security",
    items: [
      {
        label: "AI-Enhanced Cyber Security",
        sub: "SOC Analyst & Cloud Security",
        to: "/it-kurse/cyber-security-weiterbildung/",
        modules: [
          { label: "Modul 1: CompTIA Security+", sub: "Netzwerk, OS Hardening & SY0-701", to: "/it-kurse/cyber-security-weiterbildung/#cs-for-beginner" },
          { label: "Modul 2: KI-SOC Analyst Praxis", sub: "SIEM (Splunk/ELK), EDR & Triage", to: "/it-kurse/cyber-security-weiterbildung/#cs-for-pro" },
          { label: "Modul 3: Agentic AI in SecOps", sub: "SOAR-Playbooks & Bedrohungsabwehr", to: "/it-kurse/cyber-security-weiterbildung/" },
          { label: "Modul 4: Cloud Security (AWS)", sub: "IAM, GuardDuty & OWASP LLM Top 10", to: "/it-kurse/cyber-security-weiterbildung/" },
        ],
      },
    ],
  },
  {
    groupLabel: "Software & QA",
    items: [
      {
        label: "AI-Assisted Full Stack",
        sub: "KI-gestützte Webentwicklung",
        to: "/it-kurse/full-stack-entwickler-weiterbildung/",
        modules: [
          { label: "Modul 1: Frontend Grundlagen", sub: "HTML, CSS, JavaScript & Git", to: "/it-kurse/full-stack-entwickler-weiterbildung/#fs-for-beginner" },
          { label: "Modul 2: React & Next.js", sub: "TypeScript, Tailwind & UI-Systeme", to: "/it-kurse/full-stack-entwickler-weiterbildung/#fs-for-pro" },
          { label: "Modul 3: Backend & Datenbanken", sub: "Node.js, Express, PostgreSQL & APIs", to: "/it-kurse/full-stack-entwickler-weiterbildung/" },
          { label: "Modul 4: AI-Assisted Engineering", sub: "Cursor, Claude Code & Cloud-Deploy", to: "/it-kurse/full-stack-entwickler-weiterbildung/" },
        ],
      },
      { label: "SDET", sub: "Testautomatisierung & QA", to: "/it-kurse/sdet-weiterbildung/" },
    ],
  },
  {
    groupLabel: "Noch unsicher?",
    items: [
      { label: "IT-Orientierungskurs", sub: "5 IT-Bereiche in 5 Wochen testen", to: "/it-orientierungskurs/" },
      { label: "Alle IT-Kurse", sub: "Vergleichstabelle & Übersicht", to: "/it-kurse/" },
    ],
  },
];

const enCoursesGroups: CourseMenuGroup[] = [
  {
    groupLabel: "Data & AI",
    items: [
      {
        label: "AI Engineering",
        sub: "From Data Analytics to Agentic AI",
        to: "/it-courses/ai-engineering/",
        modules: [
          { label: "Module 1: Data Analytics & BI", sub: "13 Weeks · Python, SQL, Power BI", to: "/it-courses/ai-engineering/#data-analyst" },
          { label: "Module 2: Data Science & ML", sub: "7 Weeks · Scikit-Learn, Predictive ML", to: "/it-courses/ai-engineering/#ds-foundation" },
          { label: "Module 3: AI Engineering & Agentic AI", sub: "13 Weeks · LLMs, RAG, MCP, Agents", to: "/it-courses/ai-engineering/#ai-mastery" },
        ],
      },
    ],
  },
  {
    groupLabel: "Cloud & DevOps",
    items: [
      {
        label: "AI-Enhanced AWS & DevOps Engineering",
        sub: "IT Basics + 3 AI-Enhanced Modules",
        to: "/it-courses/devops-aws/",
        modules: [
          { label: "IT Basics with Python", sub: "2 Months · Fundamentals, Python, Linux, Git", to: "/it-courses/devops-aws/#aws-eng-for-beginner" },
          { label: "Module 1: AI-Enhanced AWS Cloud Engineer", sub: "3 Months · AWS CLF-C02, SAA-C03, Amazon Q", to: "/it-courses/devops-aws/#aws-eng-for-pro" },
          { label: "Module 2: AI-Enhanced DevOps Engineer", sub: "3 Months · Docker, K8s, Terraform, LangGraph", to: "/it-courses/devops-aws/" },
          { label: "Module 3: AI-Enhanced Azure Basics", sub: "2 Months · Azure AZ-900 & Copilot", to: "/it-courses/devops-aws/" },
        ],
      },
      { label: "Kubernetes CKAD", sub: "4-Week certification course", to: "/it-courses/kubernetes-ckad-certification-course/" },
    ],
  },
  {
    groupLabel: "Cyber Security",
    items: [
      {
        label: "AI-Enhanced Cyber Security",
        sub: "SOC Analyst & Cloud Security",
        to: "/it-courses/cyber-security/",
        modules: [
          { label: "Module 1: CompTIA Security+", sub: "Networking, OS Hardening & SY0-701", to: "/it-courses/cyber-security/#cs-for-beginner" },
          { label: "Module 2: AI-Enhanced SOC Analyst", sub: "SIEM (Splunk/ELK), EDR & Alert Triage", to: "/it-courses/cyber-security/#cs-for-pro" },
          { label: "Module 3: Agentic AI in SecOps", sub: "SOAR Playbooks & AI Threat Defense", to: "/it-courses/cyber-security/" },
          { label: "Module 4: Cloud Security (AWS)", sub: "IAM, GuardDuty & OWASP LLM Top 10", to: "/it-courses/cyber-security/" },
        ],
      },
    ],
  },
  {
    groupLabel: "Software & QA",
    items: [
      {
        label: "AI-Assisted Full Stack",
        sub: "AI-assisted web development",
        to: "/it-courses/full-stack-developer/",
        modules: [
          { label: "Module 1: Frontend Essentials", sub: "HTML, CSS, JavaScript & Git", to: "/it-courses/full-stack-developer/#fs-for-beginner" },
          { label: "Module 2: React & Next.js", sub: "TypeScript, Tailwind & UI Systems", to: "/it-courses/full-stack-developer/#fs-for-pro" },
          { label: "Module 3: Backend & Databases", sub: "Node.js, Express, PostgreSQL & APIs", to: "/it-courses/full-stack-developer/" },
          { label: "Module 4: AI-Assisted Engineering", sub: "Cursor, Claude Code & Cloud Deploy", to: "/it-courses/full-stack-developer/" },
        ],
      },
      { label: "SDET", sub: "Test automation & QA", to: "/it-courses/software-development-engineer-in-test/" },
    ],
  },
  {
    groupLabel: "Not sure yet",
    items: [
      { label: "IT Orientation Course", sub: "Explore 5 IT fields in 5 weeks", to: "/it-orientation-course/" },
      { label: "All courses", sub: "Comparison table & overview", to: "/it-courses/" },
    ],
  },
];

const deFundingItems = [
  { label: "Alle Finanzierungswege", sub: "Alle Förderoptionen im Überblick", to: "/finanzierung/" },
  { label: "Bildungsgutschein", sub: "100 % Kostenübernahme über Agentur / Jobcenter", to: "/bildungsgutschein/" },
  { label: "AVGS", sub: "Kostenloses Karriere-Coaching & Orientierung", to: "/avgs/" },
  { label: "Qualifizierungschancengesetz", sub: "Förderung für Beschäftigte & Arbeitgeber", to: "/qualifizierungschancengesetz/" },
  { label: "Für Unternehmen", sub: "Geförderte Weiterbildung für Teams & Unternehmen", to: "/fuer-unternehmen/" },
];

const enFundingItems = [
  { label: "Funding overview", sub: "Compare all funding options in Germany", to: "/financing-and-tuition/" },
  { label: "Bildungsgutschein", sub: "100% funded via Agentur für Arbeit / Jobcenter", to: "/bildungsgutschein/" },
  { label: "AVGS", sub: "Free career coaching & orientation voucher", to: "/avgs/" },
  { label: "Qualifizierungschancengesetz", sub: "Employer-funded training for employees", to: "/qualifizierungschancengesetz/" },
  { label: "For companies", sub: "Corporate IT training for teams", to: "/enterprise-corporate-training/" },
];

const deRatgeberItems = [
  { label: "Blog", sub: "Tipps zu Quereinstieg, Förderung & Lernen", to: "/blog/" },
  { label: "Alle Ratgeber", sub: "Alle Leitfäden zu IT-Berufen & Förderung", to: "/ratgeber/" },
  { label: "Weiterbildung über Arbeitsagentur", sub: "Schritt für Schritt zur Förderung", to: "/ratgeber/weiterbildung-arbeitsagentur/" },
  { label: "Quereinstieg in die IT", sub: "Wege, Voraussetzungen & Perspektiven", to: "/ratgeber/quereinstieg-it/" },
  { label: "Agentic AI einfach erklärt", sub: "Wie autonome KI-Agenten arbeiten", to: "/ratgeber/agentic-ai/" },
];

const enGuidesItems = [
  { label: "Blog", sub: "Tips on career change, funding & learning", to: "/en/blog/" },
  { label: "All guides", sub: "All career & certification guides", to: "/guides/" },
  { label: "What does a data analyst do?", sub: "Daily tasks, Python, SQL & skills", to: "/guides/data-analyst/" },
  { label: "What does a SOC analyst do?", sub: "Incident triage, SIEM & tools", to: "/guides/soc-analyst/" },
  { label: "AWS certifications", sub: "Which AWS certification to take first", to: "/guides/aws-certifications/" },
];

const deAboutItems = [
  { label: "Über Clarusway", sub: "Mission, AZAV-Zertifizierung & Standort Neuss", to: "/ueber-uns/" },
  { label: "Erfolgsgeschichten", sub: "Erfahrungen und Bewertungen von Absolventen", to: "/erfolgsgeschichten/" },
  { label: "Karriere-Management", sub: "Coaching, Interview-Prep & Absolventen-Support", to: "/karriere-management/" },
  { label: "Events", sub: "Kostenlose Webinare, Workshops & Info-Sessions", to: "/events/" },
  { label: "Smart Matching Tool", sub: "KI-Matching von Mentoren & Neuankömmlingen", to: "/smart-matching-tool/" },
];

const enAboutItems = [
  { label: "About Clarusway", sub: "AZAV certification, mentors & Neuss campus", to: "/about/" },
  { label: "Success stories", sub: "Graduate stories & independent platform reviews", to: "/success-stories/" },
  { label: "Career Management", sub: "Coaching, interview prep & graduate support", to: "/career-management/" },
  { label: "Events", sub: "Free info sessions, workshops & Demo Days", to: "/events/" },
  { label: "Smart Matching Tool", sub: "AI matching of mentors & newcomers", to: "/en/smart-matching-tool/" },
];

export default function Navbar() {
  const { lang, switchLanguage, counterpartPath } = useLanguage();
  const location = useLocation();
  const normPath = normalizePath(location.pathname);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredCourseTo, setHoveredCourseTo] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string>("courses");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const coursesGroups = lang === "de" ? deCoursesGroups : enCoursesGroups;
  const fundingItems = lang === "de" ? deFundingItems : enFundingItems;
  const guidesItems = lang === "de" ? deRatgeberItems : enGuidesItems;
  const aboutItems = lang === "de" ? deAboutItems : enAboutItems;
  const ctaLink = lang === "de" ? "/beratung/" : "/application-form/";
  const ctaLabel = lang === "de" ? "Kostenlose Beratung" : "Free consultation";

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo (no heading tag) */}
        <Link to="/" className="shrink-0 flex items-center h-[34px] sm:h-[42px]">
          <img
            src={imgLogo}
            alt="Clarusway Germany"
            width={162}
            height={42}
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation (All links rendered in initial HTML DOM, toggled via CSS) */}
        <nav aria-label={lang === "de" ? "Hauptnavigation" : "Main navigation"} className="hidden lg:flex items-center gap-1">
          {/* 1. Courses Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("courses")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "courses" ? null : "courses")}
              aria-expanded={openDropdown === "courses"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[14px] font-medium tracking-[-0.01em] transition-colors hover:bg-gray-50"
              style={{
                color:
                  normPath.startsWith("/it-kurse/") ||
                  normPath.startsWith("/it-courses/") ||
                  normPath === "/it-orientierungskurs/" ||
                  normPath === "/it-orientation-course/"
                    ? PRIMARY
                    : DARK,
              }}
            >
              <span>{lang === "de" ? "IT-Kurse" : "Courses"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openDropdown === "courses" ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform .2s",
                }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={`absolute top-full left-0 pt-2 z-50 transition-all duration-150 ${
                openDropdown === "courses"
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible -translate-y-1 pointer-events-none"
              }`}
              style={{ width: 820 }}
            >
              {(() => {
                const allCoursesWithModules = coursesGroups.flatMap((g) => g.items).filter((i) => i.modules && i.modules.length > 0);
                const selectedCourse =
                  allCoursesWithModules.find((c) => c.to === hoveredCourseTo) || allCoursesWithModules[0];
                return (
                  <div className="rounded-2xl border border-gray-100 bg-white shadow-2xl overflow-hidden grid grid-cols-12">
                    {/* Left 7 Cols: Separated Course Groups */}
                    <div className="col-span-7 p-5 grid grid-cols-2 gap-x-5 gap-y-4">
                      {coursesGroups.map((grp) => (
                        <div key={grp.groupLabel} className="space-y-1">
                          <div
                            className="text-[11px] font-semibold uppercase tracking-[0.09em] mx-3 pb-1.5 mb-1.5 border-b border-gray-100"
                            style={{ color: PRIMARY }}
                          >
                            {grp.groupLabel}
                          </div>
                          {grp.items.map((item) => {
                            const active = normPath === item.to;
                            const isSubActive = selectedCourse?.to === item.to && item.modules && item.modules.length > 0;
                            return (
                              <Link
                                key={item.to}
                                to={item.to}
                                onMouseEnter={() => {
                                  if (item.modules && item.modules.length > 0) {
                                    setHoveredCourseTo(item.to);
                                  }
                                }}
                                className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors hover:bg-pink-50/70"
                                style={{
                                  background: active || isSubActive ? `${PRIMARY}10` : undefined,
                                  borderLeft: active ? `3px solid ${PRIMARY}` : "3px solid transparent",
                                }}
                              >
                                <div className="min-w-0">
                                  <div
                                    className={`text-[13px] font-medium leading-snug transition-colors ${
                                      active || isSubActive ? "text-[#e51a59]" : "text-[#1a1d2e] group-hover:text-[#e51a59]"
                                    }`}
                                  >
                                    {item.label}
                                  </div>
                                  <div className="text-[11.5px] text-gray-500 leading-snug mt-0.5 truncate">{item.sub}</div>
                                </div>
                                {item.modules && item.modules.length > 0 && (
                                  <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    aria-hidden="true"
                                    className={`shrink-0 transition-transform ${isSubActive ? "text-[#e51a59] translate-x-0.5" : "text-gray-300 group-hover:text-[#e51a59]"}`}
                                  >
                                    <path d="M4.5 2.5L8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    {/* Right 5 Cols: Active Course Modules Submenu */}
                    <div className="col-span-5 bg-[#f6f7fb] border-l border-gray-100 p-5 flex flex-col justify-between">
                      <div>
                        <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-gray-400 mb-1">
                          {lang === "de" ? "Module & Einstieg" : "Program Modules"}
                        </div>
                        <div className="text-sm font-semibold text-[#1a1d2e] mb-3.5">
                          {selectedCourse?.label}
                        </div>
                        <div className="space-y-2">
                          {selectedCourse?.modules?.map((mod) => (
                            <Link
                              key={mod.label}
                              to={mod.to}
                              className="block rounded-xl bg-white px-3.5 py-2.5 border border-gray-200/70 hover:border-[#e51a59]/40 hover:shadow-xs transition-all group"
                            >
                              <div className="text-[12.5px] font-medium text-[#1a1d2e] group-hover:text-[#e51a59] transition-colors">
                                {mod.label}
                              </div>
                              <div className="text-[11px] text-gray-500 mt-0.5">{mod.sub}</div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {selectedCourse && (
                        <Link
                          to={selectedCourse.to}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#e51a59] hover:underline"
                        >
                          <span>{lang === "de" ? "Gesamten Lehrplan ansehen" : "View full program"}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* 2. Funding Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("funding")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "funding" ? null : "funding")}
              aria-expanded={openDropdown === "funding"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[14px] font-medium tracking-[-0.01em] transition-colors hover:bg-gray-50"
              style={{
                color: [
                  "/finanzierung/",
                  "/financing-and-tuition/",
                  "/bildungsgutschein/",
                  "/avgs/",
                  "/qualifizierungschancengesetz/",
                  "/enterprise-corporate-training/",
                  "/fuer-unternehmen/",
                ].includes(normPath)
                  ? PRIMARY
                  : DARK,
              }}
            >
              <span>{lang === "de" ? "Finanzierung" : "Funding"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openDropdown === "funding" ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform .2s",
                }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={`absolute top-full left-0 pt-2 z-50 transition-all duration-150 ${
                openDropdown === "funding"
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible -translate-y-1 pointer-events-none"
              }`}
              style={{ width: 340 }}
            >
              <div className="rounded-2xl border border-gray-100 bg-white shadow-2xl p-3 space-y-1">
                {fundingItems.map((item) => {
                  const active = normPath === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-pink-50/70"
                      style={{
                        background: active ? `${PRIMARY}10` : undefined,
                        borderLeft: active ? `3px solid ${PRIMARY}` : "3px solid transparent",
                      }}
                    >
                      <div
                        className={`text-[13.5px] font-medium leading-snug transition-colors ${
                          active ? "text-[#e51a59]" : "text-[#1a1d2e] group-hover:text-[#e51a59]"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[12px] text-gray-500 leading-snug mt-0.5">{item.sub}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Ratgeber / Guides Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("guides")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "guides" ? null : "guides")}
              aria-expanded={openDropdown === "guides"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[14px] font-medium tracking-[-0.01em] transition-colors hover:bg-gray-50"
              style={{
                color: normPath.startsWith("/ratgeber/") || normPath.startsWith("/guides/") || normPath.startsWith("/blog/") || normPath.startsWith("/en/blog/") ? PRIMARY : DARK,
              }}
            >
              <span>{lang === "de" ? "Ratgeber" : "Guides"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openDropdown === "guides" ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform .2s",
                }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={`absolute top-full left-0 pt-2 z-50 transition-all duration-150 ${
                openDropdown === "guides"
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible -translate-y-1 pointer-events-none"
              }`}
              style={{ width: 350 }}
            >
              <div className="rounded-2xl border border-gray-100 bg-white shadow-2xl p-3 space-y-1">
                {guidesItems.map((item) => {
                  const active = normPath === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-pink-50/70"
                      style={{
                        background: active ? `${PRIMARY}10` : undefined,
                        borderLeft: active ? `3px solid ${PRIMARY}` : "3px solid transparent",
                      }}
                    >
                      <div
                        className={`text-[13.5px] font-medium leading-snug transition-colors ${
                          active ? "text-[#e51a59]" : "text-[#1a1d2e] group-hover:text-[#e51a59]"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[12px] text-gray-500 leading-snug mt-0.5">{item.sub}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Über uns / About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")}
              aria-expanded={openDropdown === "about"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[14px] font-medium tracking-[-0.01em] transition-colors hover:bg-gray-50"
              style={{
                color: [
                  "/ueber-uns/",
                  "/about/",
                  "/erfolgsgeschichten/",
                  "/success-stories/",
                  "/karriere-management/",
                  "/career-management/",
                  "/events/",
                ].includes(normPath)
                  ? PRIMARY
                  : DARK,
              }}
            >
              <span>{lang === "de" ? "Über uns" : "About"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: openDropdown === "about" ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform .2s",
                }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={`absolute top-full right-0 pt-2 z-50 transition-all duration-150 ${
                openDropdown === "about"
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible -translate-y-1 pointer-events-none"
              }`}
              style={{ width: 320 }}
            >
              <div className="rounded-2xl border border-gray-100 bg-white shadow-2xl p-3 space-y-1">
                {aboutItems.map((item) => {
                  const active = normPath === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-pink-50/70"
                      style={{
                        background: active ? `${PRIMARY}10` : undefined,
                        borderLeft: active ? `3px solid ${PRIMARY}` : "3px solid transparent",
                      }}
                    >
                      <div
                        className={`text-[13.5px] font-medium leading-snug transition-colors ${
                          active ? "text-[#e51a59]" : "text-[#1a1d2e] group-hover:text-[#e51a59]"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[12px] text-gray-500 leading-snug mt-0.5">{item.sub}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Right CTAs + Language Switcher (Matches header layout: [DE/EN] [CTA]) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Bilateral Language Switcher (DE <-> EN counterpart page) */}
          <div
            className="inline-flex items-center rounded-xl border border-gray-200 p-0.5 bg-gray-50"
            role="group"
            aria-label={lang === "de" ? "Sprachauswahl" : "Language selector"}
          >
            <button
              type="button"
              onClick={() => switchLanguage("de")}
              title={lang === "en" ? `Auf Deutsch wechseln (${counterpartPath})` : "Deutsch"}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium tracking-wider transition-all"
              style={{
                background: lang === "de" ? PRIMARY : "transparent",
                color: lang === "de" ? "#fff" : DARK,
              }}
            >
              DE
            </button>
            <button
              type="button"
              onClick={() => switchLanguage("en")}
              title={lang === "de" ? `Switch to English (${counterpartPath})` : "English"}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium tracking-wider transition-all"
              style={{
                background: lang === "en" ? PRIMARY : "transparent",
                color: lang === "en" ? "#fff" : DARK,
              }}
            >
              EN
            </button>
          </div>

          <Link
            to={ctaLink}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-[13px] font-medium tracking-[-0.01em] text-white transition-all hover:opacity-90 shadow-xs"
            style={{ background: PRIMARY }}
          >
            {ctaLabel}
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Accordion (All links always in HTML DOM, toggled with CSS class) */}
      <div className={`lg:hidden border-t border-gray-100 bg-white max-h-[calc(100dvh-68px)] sm:max-h-[calc(100dvh-74px)] overflow-y-auto ${mobileOpen ? "block" : "hidden"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-2">
          {/* Courses Accordion */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "courses" ? "" : "courses")}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium bg-gray-50/70"
              style={{ color: DARK }}
            >
              <span>{lang === "de" ? "IT-Kurse" : "Courses"}</span>
              <span>{mobileAccordion === "courses" ? "−" : "+"}</span>
            </button>
            <div className={`p-3 space-y-3 ${mobileAccordion === "courses" ? "block" : "hidden"}`}>
              {coursesGroups.map((grp) => (
                <div key={grp.groupLabel} className="space-y-1">
                  <div
                    className="text-[11px] font-semibold uppercase tracking-[0.09em] px-2 pt-1 pb-1 border-b border-gray-100"
                    style={{ color: PRIMARY }}
                  >
                    {grp.groupLabel}
                  </div>
                  {grp.items.map((item) => (
                    <div key={item.to}>
                      <Link
                        to={item.to}
                        className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-pink-50"
                        style={{ color: normPath === item.to ? PRIMARY : DARK }}
                      >
                        {item.label}
                      </Link>
                      {item.modules && item.modules.length > 0 && (
                        <div className="pl-3 ml-2 border-l border-gray-200 space-y-1 my-1">
                          {item.modules.map((mod) => (
                            <Link
                              key={mod.label}
                              to={mod.to}
                              className="block px-2 py-1 rounded text-[11px] text-gray-600 hover:text-[#e51a59] hover:bg-pink-50/60"
                            >
                              {mod.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Funding Accordion */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "funding" ? "" : "funding")}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium bg-gray-50/70"
              style={{ color: DARK }}
            >
              <span>{lang === "de" ? "Finanzierung" : "Funding"}</span>
              <span>{mobileAccordion === "funding" ? "−" : "+"}</span>
            </button>
            <div className={`p-3 space-y-1 ${mobileAccordion === "funding" ? "block" : "hidden"}`}>
              {fundingItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-pink-50"
                  style={{ color: normPath === item.to ? PRIMARY : DARK }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Guides Accordion */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "guides" ? "" : "guides")}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium bg-gray-50/70"
              style={{ color: DARK }}
            >
              <span>{lang === "de" ? "Ratgeber" : "Guides"}</span>
              <span>{mobileAccordion === "guides" ? "−" : "+"}</span>
            </button>
            <div className={`p-3 space-y-1 ${mobileAccordion === "guides" ? "block" : "hidden"}`}>
              {guidesItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-pink-50"
                  style={{ color: normPath === item.to ? PRIMARY : DARK }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* About Accordion */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAccordion(mobileAccordion === "about" ? "" : "about")}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium bg-gray-50/70"
              style={{ color: DARK }}
            >
              <span>{lang === "de" ? "Über uns" : "About"}</span>
              <span>{mobileAccordion === "about" ? "−" : "+"}</span>
            </button>
            <div className={`p-3 space-y-1 ${mobileAccordion === "about" ? "block" : "hidden"}`}>
              {aboutItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-pink-50"
                  style={{ color: normPath === item.to ? PRIMARY : DARK }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to={ctaLink}
            className="flex items-center justify-center w-full py-3 rounded-xl text-white font-medium text-sm tracking-[-0.01em]"
            style={{ background: PRIMARY }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}


export { Navbar };
