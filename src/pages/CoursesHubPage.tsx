import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SeoHead, trackClaruswayEvent } from "../components/SeoHead";
import { Breadcrumb } from "../components/Breadcrumb";
import { FaqSection } from "../components/FaqSection";
import { COURSES_HUB_IMAGES, getImageSrc } from "../data/pageImagesData";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ClockIcon,
  CalendarIcon,
  BookOpenIcon,
} from "../components/Icons";

const PRIMARY = "#e51a59";
const DARK = "#1a1d2e";
const SOFT_BG = "#f6f7fb";

export function CoursesHubPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const currentPath = isEn ? "/it-courses/" : "/it-kurse/";
  const consultPath = isEn ? "/application-form/" : "/beratung/";

  // Exact Titles from German SEO Plan Page 23 & English SEO Plan Page 13
  // Note: Cannibalization rule strictly prohibits "Weiterbildung" in the Title & H1 of this page
  const metaTitle = isEn
    ? "IT Courses and Training Programs in English | Clarusway"
    : "IT Kurse mit Bildungsgutschein im Vergleich | Clarusway";

  const metaDescription = isEn
    ? "Compare all AZAV-certified IT courses at Clarusway: AI Engineering, Cloud & DevOps Engineering, Cyber Security, Full Stack Development, and SDET. Live online, funded with Bildungsgutschein."
    : "Alle IT-Kurse bei Clarusway im Vergleich: AI Engineering, Cloud & DevOps, Cyber Security, Full Stack, SDET und Kubernetes. 100 % förderfähig mit Bildungsgutschein.";

  // Comparison table rows (7 courses) in standard order: AI -> Cloud & DevOps -> Cyber -> Full Stack -> SDET -> CKAD -> Orientation
  const comparisonRows = isEn
    ? [
        {
          title: "AI Engineering",
          subtitle: "AI Engineer Course with Agentic AI",
          to: "/it-courses/ai-engineering/",
          duration: "33 Weeks (or modular)",
          entry: "No prior knowledge (M1) or Assessment (M2/M3)",
          modules: "3 Modules",
          cert: "Clarusway Certificate, Cert. AI Specialist",
          start: "27 Jul 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AI-Enhanced AWS & DevOps Engineering",
          subtitle: "AWS & DevOps Training",
          to: "/it-courses/devops-aws/",
          duration: "3 – 10 Months",
          entry: "Beginner or Assessment",
          modules: "IT Basics + 3 Modules",
          cert: "AWS Certified Cloud Practitioner, SAA-C03, AZ-900",
          start: "24 Aug 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AI-Enhanced Cyber Security Analyst",
          subtitle: "Cyber Security Analyst Course",
          to: "/it-courses/cyber-security/",
          duration: "4 Modules",
          entry: "No prior knowledge (M1) or Assessment (M2)",
          modules: "4 Modules",
          cert: "CompTIA Security+, SOC Analyst Certificate",
          start: "24 Aug 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AI-Assisted Full Stack Development",
          subtitle: "Full Stack Developer Course",
          to: "/it-courses/full-stack-developer/",
          duration: "3 – 11 Months",
          entry: "No prior programming knowledge",
          modules: "4 Modules",
          cert: "Clarusway Full Stack Engineer Certificate",
          start: "27 Jul 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "SDET (Software Testing)",
          subtitle: "Software Development Engineer in Test",
          to: "/it-courses/software-development-engineer-in-test/",
          duration: "Full-Time Track",
          entry: "Beginner friendly",
          modules: "Comprehensive Track",
          cert: "SDET Automation Certificate",
          start: "14 Sep 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "Kubernetes CKAD Certification Course",
          subtitle: "Kubernetes CKAD Course",
          to: "/it-courses/kubernetes-ckad-certification-course/",
          duration: "4 Weeks",
          entry: "Linux & Docker Basics",
          modules: "1 Intensive Module",
          cert: "CNCF CKAD Preparation",
          start: "12 Oct 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "IT Orientation Course",
          subtitle: "Career Orientation with AVGS",
          to: "/it-orientation-course/",
          duration: "5 Weeks",
          entry: "No prior IT knowledge",
          modules: "5 Exploration Modules",
          cert: "Orientation Certificate",
          start: "03 Aug 2026",
          funding: "AVGS Voucher (100% Free)",
        },
      ]
    : [
        {
          title: "AI Engineering",
          subtitle: "AI Engineer Weiterbildung ansehen",
          to: "/it-kurse/ai-engineer-weiterbildung/",
          duration: "33 Wochen (modular)",
          entry: "Ohne Vorkenntnisse (M1) oder Einstufung (M2/M3)",
          modules: "3 Module",
          cert: "Clarusway Zertifikat, KI-Zertifizierung",
          start: "27 Jul 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AWS & DevOps Engineering, KI-gestützt",
          subtitle: "AWS & DevOps Weiterbildung ansehen",
          to: "/it-kurse/aws-devops-weiterbildung/",
          duration: "3 – 10 Monate",
          entry: "Quereinsteiger oder mit IT-Basis",
          modules: "IT Grundlagen + 3 Module",
          cert: "AWS CLF-C02, SAA-C03, AZ-900",
          start: "24 Aug 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AI-Enhanced Cyber Security Analyst",
          subtitle: "Cyber Security Weiterbildung ansehen",
          to: "/it-kurse/cyber-security-weiterbildung/",
          duration: "4 Module",
          entry: "Ohne Vorkenntnisse (M1) oder Einstufung (M2)",
          modules: "4 Module",
          cert: "CompTIA Security+, SOC Analyst Zertifikat",
          start: "24 Aug 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "AI-Assisted Full Stack Development",
          subtitle: "Full Stack Entwickler Weiterbildung ansehen",
          to: "/it-kurse/full-stack-entwickler-weiterbildung/",
          duration: "3 – 11 Monate",
          entry: "Ohne Programmierkenntnisse",
          modules: "4 Module",
          cert: "Clarusway Full Stack Entwickler Zertifikat",
          start: "27 Jul 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "SDET",
          subtitle: "SDET Weiterbildung ansehen",
          to: "/it-kurse/sdet-weiterbildung/",
          duration: "Vollzeit-Programm",
          entry: "Ohne Vorkenntnisse",
          modules: "Vollzeit-Track",
          cert: "SDET Automatisierungs-Zertifikat",
          start: "14 Sep 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "Kubernetes CKAD",
          subtitle: "Kubernetes CKAD Zertifikat Kurs",
          to: "/it-kurse/kubernetes-ckad-zertifikat-kurs/",
          duration: "4 Wochen",
          entry: "Linux- & Docker-Grundkenntnisse",
          modules: "1 Intensiv-Modul",
          cert: "CNCF CKAD Vorbereitung",
          start: "12 Okt 2026",
          funding: "Bildungsgutschein, QCG",
        },
        {
          title: "IT-Orientierungskurs",
          subtitle: "IT-Orientierungskurs mit AVGS",
          to: "/it-orientierungskurs/",
          duration: "5 Wochen",
          entry: "Ohne Vorkenntnisse",
          modules: "5 Orientierungsmodule",
          cert: "Teilnahmebescheinigung",
          start: "03 Aug 2026",
          funding: "AVGS Gutschein (100 % kostenlos)",
        },
      ];

  // 4 Groups strictly adhering to Page 23 Block 3:
  // "Daten und KI, Softwareentwicklung und Testing, IT-Sicherheit, Cloud und DevOps.
  // Data Analyst ist Modul 1 von AI Engineering, keine separate Kursseite!"
  const groups = isEn
    ? [
        {
          groupH3: "Data and AI",
          desc: "From Python and SQL foundations to Machine Learning and autonomous Agentic AI.",
          items: [
            {
              title: "AI Engineering",
              subtitle: "AI Engineer Course with Agentic AI",
              to: "/it-courses/ai-engineering/",
              meta: "33 Weeks · Modules 1 + 2 + 3",
              summary: "Three modular stages: Data Analytics & BI (Module 1), Data Science & Machine Learning (Module 2), and AI Engineering & Agentic AI (Module 3).",
            },
          ],
        },
        {
          groupH3: "Cloud and DevOps",
          desc: "Design resilient cloud architectures on AWS & Azure and automate container deployments.",
          items: [
            {
              title: "AI-Enhanced AWS & DevOps Engineering",
              subtitle: "AWS & DevOps Training",
              to: "/it-courses/devops-aws/",
              meta: "3 – 10 Months · IT Basics + 3 Modules",
              summary: "Master AWS Cloud Architecture, Docker, Kubernetes, Terraform, and CI/CD pipelines.",
            },
            {
              title: "Kubernetes CKAD Certification Course",
              subtitle: "Kubernetes CKAD Course",
              to: "/it-courses/kubernetes-ckad-certification-course/",
              meta: "4 Weeks · Intensive Exam Prep",
              summary: "Intensive CNCF CKAD certification preparation for developers and DevOps engineers.",
            },
          ],
        },
        {
          groupH3: "IT Security",
          desc: "Protect networks, monitor threats in the SOC, and prepare for CompTIA Security+.",
          items: [
            {
              title: "AI-Enhanced Cyber Security Analyst",
              subtitle: "Cyber Security Analyst Course",
              to: "/it-courses/cyber-security/",
              meta: "4 Modules · SOC, AI & Cloud Security",
              summary: "From CompTIA Security+ to AI-enhanced SOC operations and AWS Cloud Security.",
            },
          ],
        },
        {
          groupH3: "Software Development and Testing",
          desc: "Build modern full-stack web applications or automate end-to-end software quality assurance.",
          items: [
            {
              title: "AI-Assisted Full Stack Development",
              subtitle: "Full Stack Developer Course",
              to: "/it-courses/full-stack-developer/",
              meta: "4 Modules · React, Next.js & Node.js",
              summary: "Full-stack TypeScript web development with Cursor, Claude Code, and GitHub Copilot.",
            },
            {
              title: "SDET (Software Testing)",
              subtitle: "Software Development Engineer in Test",
              to: "/it-courses/software-development-engineer-in-test/",
              meta: "Full-Time Track · QA Automation",
              summary: "Automate web, API, and database testing with Java, Selenium, Playwright, and CI/CD.",
            },
          ],
        },
      ]
    : [
        {
          groupH3: "Daten und KI",
          desc: "Von den Grundlagen in Python und SQL über Machine Learning bis hin zu Agentic AI.",
          items: [
            {
              title: "AI Engineering",
              subtitle: "AI Engineer Weiterbildung ansehen",
              to: "/it-kurse/ai-engineer-weiterbildung/",
              meta: "33 Wochen · Modul 1 + 2 + 3",
              summary: "Drei modulare Stufen: Data Analytics & BI (Modul 1), Data Science & Machine Learning (Modul 2) sowie AI Engineering & Agentic AI (Modul 3).",
            },
          ],
        },
        {
          groupH3: "Cloud und DevOps",
          desc: "Plane hochverfügbare Cloud-Architekturen auf AWS & Azure und automatisiere Container-Infrastrukturen.",
          items: [
            {
              title: "AWS & DevOps Engineering, KI-gestützt",
              subtitle: "AWS & DevOps Weiterbildung ansehen",
              to: "/it-kurse/aws-devops-weiterbildung/",
              meta: "3 – 10 Monate · IT Grundlagen + 3 Module",
              summary: "AWS Cloud Architecture, Docker, Kubernetes, Terraform, CI/CD und Azure Fundamentals mit KI.",
            },
            {
              title: "Kubernetes CKAD",
              subtitle: "Kubernetes CKAD Zertifikat Kurs",
              to: "/it-kurse/kubernetes-ckad-zertifikat-kurs/",
              meta: "4 Wochen · Intensivkurs",
              summary: "Praxisorientierte Vorbereitung auf die offizielle CNCF Certified Kubernetes Application Developer Prüfung.",
            },
          ],
        },
        {
          groupH3: "IT-Sicherheit",
          desc: "Überwache Unternehmensnetzwerke im Security Operations Center (SOC) und sichere Cloud-Systeme ab.",
          items: [
            {
              title: "AI-Enhanced Cyber Security Analyst",
              subtitle: "Cyber Security Weiterbildung ansehen",
              to: "/it-kurse/cyber-security-weiterbildung/",
              meta: "4 Module · SOC & Cloud Security",
              summary: "Von der CompTIA Security+ Vorbereitung über praxisnahe SOC-Labs bis hin zu AWS Cloud Security.",
            },
          ],
        },
        {
          groupH3: "Softwareentwicklung und Testing",
          desc: "Entwickle moderne Full-Stack-Webanwendungen oder sichere Softwarequalität durch Testautomatisierung.",
          items: [
            {
              title: "AI-Assisted Full Stack Development",
              subtitle: "Full Stack Entwickler Weiterbildung ansehen",
              to: "/it-kurse/full-stack-entwickler-weiterbildung/",
              meta: "4 Module · React, Next.js & Node.js",
              summary: "Moderne Full-Stack-Webentwicklung mit React, TypeScript, Node.js und KI-Workflows (Cursor, Claude Code).",
            },
            {
              title: "SDET",
              subtitle: "SDET Weiterbildung ansehen",
              to: "/it-kurse/sdet-weiterbildung/",
              meta: "Vollzeit · QA & Testautomatisierung",
              summary: "Automatisierte Softwaretests für Web und APIs mit Java, Selenium, Playwright, Cypress und CI/CD.",
            },
          ],
        },
      ];

  // 6 Exact FAQ questions from Page 24 of German SEO Plan
  const faqs = isEn
    ? [
        {
          q: "Which IT course is suitable for beginners?",
          a: "All main Clarusway programs (AI Engineering, Full Stack Development, Cyber Security, AWS & DevOps, and SDET) start at Module 1 with zero technical or programming experience required. If you are undecided which field suits you best, the 5-week IT Orientation Course is the ideal starting point.",
        },
        {
          q: "Can I book multiple modules individually?",
          a: "Yes. Clarusway's modular system is AZAV-certified, allowing you to book complete tracks or individual modules (for example, Module 1 Data Analytics within AI Engineering, or direct entry into Module 2 of Cyber Security via assessment).",
        },
        {
          q: "How often do new cohorts start?",
          a: "New cohorts start regularly throughout the year, typically every 1 to 2 months depending on the specific program. Upcoming start dates are published in the comparison table above.",
        },
        {
          q: "Are all IT courses eligible for a Bildungsgutschein?",
          a: "Yes. All programs listed are officially AZAV-certified in Germany and can be funded 100% through a Bildungsgutschein from the Agentur für Arbeit or Jobcenter.",
        },
        {
          q: "How many hours per day does instruction take?",
          a: "Full-time programs take place from Monday to Friday, 09:00 to 16:45 CET, including live lectures, hands-on lab sessions, and mentor office hours.",
        },
        {
          q: "What happens after the course (Career Support)?",
          a: "Our Career Management team works with you on technical portfolio presentation, German CV and LinkedIn profile refinement, and mock interviews to prepare you for tech applications in Germany.",
        },
      ]
    : [
        {
          q: "Welcher IT-Kurs ist für Anfänger geeignet?",
          a: "Alle Hauptweiterbildungen bei Clarusway (AI Engineering, Full Stack Entwicklung, Cyber Security, AWS & DevOps und SDET) starten in Modul 1 ohne vorausgesetzte Programmier- oder IT-Kenntnisse. Wer noch unsicher ist, welcher Bereich am besten passt, startet im 5-wöchigen IT-Orientierungskurs.",
        },
        {
          q: "Kann ich mehrere Module einzeln buchen?",
          a: "Ja. Dank unseres modularen, AZAV-zertifizierten Baukastensystems kannst du sowohl die gesamte Weiterbildung als auch einzelne Module belegen — zum Beispiel Modul 1 (Data Analytics) im AI Engineering oder den Direkteinstieg ab Modul 2 in Cyber Security.",
        },
        {
          q: "Wie oft starten neue Kurse?",
          a: "Neue Kurse starten regelmäßig im Abstand von 1 bis 2 Monaten. Die nächsten verbindlichen Starttermine findest du in der obigen Vergleichstabelle.",
        },
        {
          q: "Sind alle IT-Kurse mit Bildungsgutschein förderfähig?",
          a: "Ja. Alle hier aufgeführten Kurse sind staatlich nach AZAV zugelassen und werden bei Bewilligung eines Bildungsgutscheins zu 100 % von der Agentur für Arbeit oder dem Jobcenter übernommen.",
        },
        {
          q: "Wie viele Stunden pro Tag dauert der Unterricht?",
          a: "Der Vollzeit-Unterricht findet von Montag bis Freitag zwischen 09:00 und 16:45 Uhr im Live-Online-Format statt — inklusive interaktiver Dozentenphasen, praktischer Labs und Mentor-Sprechstunden.",
        },
        {
          q: "Was passiert nach dem Kurs (Karriere-Support)?",
          a: "Unser integriertes Karriere-Management unterstützt dich mit individueller Profil- und LinkedIn-Optimierung, GitHub-Portfolio-Reviews sowie praxisnahem Bewerbungs- und Interviewtraining bis zum erfolgreichen Jobeinstieg.",
        },
      ];

  const origin = isEn ? "https://en.clarusway.de" : "https://clarusway.de";
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: metaTitle,
      itemListElement: comparisonRows.map((row, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: row.title,
        url: `${origin}${row.to}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: DARK }} className="bg-white">
      <SeoHead
        title={metaTitle}
        description={metaDescription}
        path={currentPath}
        breadcrumbs={[{ label: isEn ? "IT Courses" : "IT-Kurse" }]}
        schema={schema}
      />

      <Breadcrumb items={[{ label: isEn ? "IT Courses" : "IT-Kurse" }]} />

      {/* =====================================================================
          B1: HERO SECTION — H1 + Tanım Paragrafı + CTA
          ===================================================================== */}
      <section
        style={{ background: "linear-gradient(135deg, #fff8f9 0%, #fff 60%)" }}
        className="py-14 md:py-18"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 lg:gap-12 items-center">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 bg-[#fde8ef] text-[#e51a59] text-xs font-medium px-3.5 py-1.5 rounded-full mb-4">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>
                {isEn
                  ? "AZAV-Certified IT Training Programs"
                  : "AZAV-zertifizierte Live-Online-Kurse"}
              </span>
            </div>

            {/* Exact H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.025em] text-[#1a1d2e] mb-4 leading-tight">
              {isEn
                ? "IT and Coding Bootcamps in Comparison, Funded with a Bildungsgutschein"
                : "Alle IT Kurse im Vergleich, gefördert mit Bildungsgutschein"}
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
              {isEn
                ? "Compare all AZAV-certified IT courses at Clarusway. Every program is taught live online with instruction in English or German (Monday–Friday, 09:00–16:45 CET) and is 100% fundable with a Bildungsgutschein (education voucher), AVGS, or Qualifizierungschancengesetz."
                : "Vergleiche alle geförderten IT-Kurse von Clarusway. Jedes Programm wird im interaktiven Live-Online-Unterricht durchgeführt und kann dank modularer AZAV-Zulassung flexibel an dein Vorwissen und deine Bildungsförderung angepasst werden."}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to={consultPath}
                onClick={() =>
                  trackClaruswayEvent("beratung_angefragt", { source: "courses_hub_hero", lang })
                }
                style={{ backgroundColor: PRIMARY }}
                className="inline-flex items-center gap-2 text-white font-medium px-6 py-3 rounded-xl text-sm shadow-sm hover:opacity-90"
              >
                <span>{isEn ? "Free consultation" : "Kostenlose Beratung"}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                to={isEn ? "/it-orientation-course/" : "/it-orientierungskurs/"}
                className="inline-flex items-center gap-2 border border-[#1a1d2e]/30 text-[#1a1d2e] font-medium px-6 py-3 rounded-xl text-sm hover:border-[#1a1d2e]/60 hover:bg-gray-50 transition-colors"
              >
                <span>
                  {isEn ? "Not sure yet? IT Orientation Course" : "Noch unsicher? IT-Orientierungskurs"}
                </span>
              </Link>
            </div>
          </div>

          {/* Hero visual — right column on desktop, below the CTAs on mobile */}
          <div className="min-w-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_18px_50px_rgba(26,29,46,0.10)] border border-gray-100">
            <img
              src={getImageSrc(COURSES_HUB_IMAGES.landscapeHero, lang)}
              alt={COURSES_HUB_IMAGES.landscapeHero.alt[lang]}
              className="w-full h-auto object-contain"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          B10: ALLE IT-KURSE IM ÜBERBLICK (HTML Comparison Table per Page 23)
          ===================================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span
              style={{ color: PRIMARY }}
              className="text-xs font-medium uppercase tracking-widest block mb-2"
            >
              {isEn ? "Direct Comparison" : "Direkter Kursvergleich"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">
              {isEn ? "All IT courses at a glance" : "Alle IT-Kurse im Überblick"}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isEn
                ? "Click on any program title to view the full syllabus, module options, and upcoming start dates."
                : "Klicke auf einen Kursnamen, um den vollständigen Lehrplan, die Modulkombinationen und Starttermine einzusehen."}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr style={{ backgroundColor: DARK }} className="text-white text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-medium">{isEn ? "Program" : "Kurs"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Duration" : "Dauer"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Entry Level" : "Einstieg"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Modules" : "Module"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Credential / Certificate" : "Abschluss / Zertifikat"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Next Cohort" : "Nächster Start"}</th>
                  <th className="py-4 px-5 font-medium">{isEn ? "Funding" : "Förderung"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.to}
                    className={idx % 2 === 0 ? "bg-white hover:bg-[#fde8ef]/25" : "bg-[#f6f7fb] hover:bg-[#fde8ef]/25"}
                  >
                    <td className="py-4 px-5">
                      <Link to={row.to} className="font-medium text-[#e51a59] hover:underline block">
                        {row.title}
                      </Link>
                      <Link to={row.to} className="text-[11px] text-gray-500 hover:text-gray-700">
                        {row.subtitle}
                      </Link>
                    </td>
                    <td className="py-4 px-5 text-gray-700 whitespace-nowrap">{row.duration}</td>
                    <td className="py-4 px-5 text-gray-700">{row.entry}</td>
                    <td className="py-4 px-5 text-gray-700 whitespace-nowrap">{row.modules}</td>
                    <td className="py-4 px-5 text-gray-700">{row.cert}</td>
                    <td className="py-4 px-5 font-medium text-[#1a1d2e] whitespace-nowrap">{row.start}</td>
                    <td className="py-4 px-5 font-medium text-[#1a1d2e] whitespace-nowrap">{row.funding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          B14: IT-KURSE NACH FACHGEBIET (4 Groups per Page 23)
          ===================================================================== */}
      <section style={{ backgroundColor: SOFT_BG }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span
              style={{ color: PRIMARY }}
              className="text-xs font-medium uppercase tracking-widest block mb-2"
            >
              {isEn ? "Subject Areas" : "Fachgebiete"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">
              {isEn ? "IT courses by subject area" : "IT-Kurse nach Fachgebiet"}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isEn
                ? "Explore our 4 key disciplines — with modular tracks from complete beginner level to advanced certifications."
                : "Entdecke unsere 4 IT-Schwerpunkte — modular aufgebaut für Quereinsteiger und Fortgeschrittene."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {groups.map((grp) => (
              <div
                key={grp.groupH3}
                className="bg-white rounded-3xl p-7 border border-gray-200 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 pb-3 border-b border-gray-100">
                    <p className="font-heading text-xl font-medium text-[#1a1d2e] mb-1">
                      {grp.groupH3}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">{grp.desc}</p>
                  </div>

                  <div className="space-y-4">
                    {grp.items.map((item) => (
                      <div
                        key={item.to}
                        style={{ backgroundColor: SOFT_BG }}
                        className="rounded-2xl p-5 border border-gray-100 hover:border-[#e51a59] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#fde8ef] text-[#e51a59]">
                            {item.meta}
                          </span>
                        </div>
                        <h3 className="text-base font-medium text-[#1a1d2e] mb-1.5">
                          <Link to={item.to} className="hover:text-[#e51a59] transition-colors">
                            {item.title}
                          </Link>
                        </h3>
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                          {item.summary}
                        </p>
                        <Link
                          to={item.to}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e51a59] hover:underline"
                        >
                          <span>{item.subtitle}</span>
                          <ArrowRightIcon className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Landscape Alumni Banner */}
          <div className="mt-12 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src={getImageSrc(COURSES_HUB_IMAGES.landscapeAlumni, lang)}
              alt={COURSES_HUB_IMAGES.landscapeAlumni.alt[lang]}
              className="w-full h-auto object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          WELCHER IT-KURS PASST ZU WELCHEM ZIEL? (H2 per Page 23)
          ===================================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span
              style={{ color: PRIMARY }}
              className="text-xs font-medium uppercase tracking-widest block mb-2"
            >
              {isEn ? "Goal-Oriented Pathways" : "Zielgerichtete Orientierung"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">
              {isEn
                ? "Which IT course fits your goal?"
                : "Welcher IT-Kurs passt zu welchem Ziel?"}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isEn
                ? "Whether starting fresh with no tech background, upgrading existing IT skills, or training employees — find the ideal route."
                : "Egal ob Quereinstieg ohne Vorkenntnisse, gezielte Vertiefung für IT-Fachkräfte oder Mitarbeiterqualifizierung für Arbeitgeber."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-[#e51a59]/30 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#fde8ef] text-[#e51a59] border border-[#e51a59]/20 mb-3 inline-block">
                  {isEn ? "Complete Beginner" : "Quereinstieg"}
                </span>
                <p className="font-heading text-lg font-medium text-[#1a1d2e] mb-2 group-hover:text-[#e51a59] transition-colors">
                  {isEn ? "Without prior knowledge" : "Ohne Vorkenntnisse"}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {isEn
                    ? "Start directly in Module 1 of AI Engineering, Cloud & DevOps, Cyber Security, Full Stack, or SDET. Or test all five IT fields in the 5-week IT Orientation Course."
                    : "Starte in Modul 1 unserer Hauptkurse oder erprobe fünf IT-Bereiche im 5-wöchigen IT-Orientierungskurs."}
                </p>
              </div>
              <Link
                to={isEn ? "/it-orientation-course/" : "/it-orientierungskurs/"}
                className="text-xs font-medium text-[#e51a59] hover:underline inline-flex items-center gap-1.5 pt-3 border-t border-gray-100"
              >
                <span>{isEn ? "IT Orientation Course" : "Zum IT-Orientierungskurs"}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-[#e51a59]/30 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#fde8ef] text-[#e51a59] border border-[#e51a59]/20 mb-3 inline-block">
                  {isEn ? "Experienced Professionals" : "Fachkräfte"}
                </span>
                <p className="font-heading text-lg font-medium text-[#1a1d2e] mb-2 group-hover:text-[#e51a59] transition-colors">
                  {isEn ? "With IT experience" : "Mit IT-Erfahrung"}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {isEn
                    ? "Skip beginner modules via our technical placement assessment (e.g. direct entry into Module 2 for Cyber Security or Module 2/3 for AI Engineering) or earn Kubernetes CKAD in 4 weeks."
                    : "Verkürze deine Weiterbildung über unsere Einstufungsprüfung (z. B. Direkteinstieg ab Modul 2 in Cyber Security oder AI Engineering) oder mache CKAD in 4 Wochen."}
                </p>
              </div>
              <Link
                to={isEn ? "/it-courses/kubernetes-ckad-certification-course/" : "/it-kurse/kubernetes-ckad-zertifikat-kurs/"}
                className="text-xs font-medium text-[#e51a59] hover:underline inline-flex items-center gap-1.5 pt-3 border-t border-gray-100"
              >
                <span>{isEn ? "Kubernetes CKAD Course" : "Zum Kubernetes CKAD Kurs"}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-2xs hover:shadow-md hover:border-[#e51a59]/30 transition-all flex flex-col justify-between group">
              <div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#fde8ef] text-[#e51a59] border border-[#e51a59]/20 mb-3 inline-block">
                  {isEn ? "Corporate Upskilling" : "Unternehmen"}
                </span>
                <p className="font-heading text-lg font-medium text-[#1a1d2e] mb-2 group-hover:text-[#e51a59] transition-colors">
                  {isEn ? "For employers" : "Als Arbeitgeber"}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {isEn
                    ? "Upskill your staff with government subsidies through the Qualifizierungschancengesetz (QCG), covering up to 100% of training fees and 75% of employee wages."
                    : "Qualifiziere deine Mitarbeitenden gefördert über das Qualifizierungschancengesetz (QCG) — bis zu 100 % Lehrgangskostenzuschuss und 75 % Lohnfortzahlung."}
                </p>
              </div>
              <Link
                to="/qualifizierungschancengesetz/"
                className="text-xs font-medium text-[#e51a59] hover:underline inline-flex items-center gap-1.5 pt-3 border-t border-gray-100"
              >
                <span>{isEn ? "QCG for Employers" : "Qualifizierungschancengesetz"}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          B8: IT-KURSE MIT BILDUNGSGUTSCHEIN (H2 per Page 23)
          ===================================================================== */}
      <section style={{ backgroundColor: SOFT_BG }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-2xs">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-medium uppercase tracking-widest text-[#e51a59] block mb-2">
                {isEn ? "100% Public Funding" : "100 % Staatliche Förderung"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-3">
                {isEn ? "IT courses funded with a Bildungsgutschein" : "IT-Kurse mit Bildungsgutschein"}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {isEn
                  ? "All Clarusway programs are AZAV-certified. When you receive a Bildungsgutschein (education voucher) from the Agentur für Arbeit or Jobcenter, 100% of your tuition costs are covered. Clarusway handles the German administrative paperwork for your advisor."
                  : "Alle IT-Kurse bei Clarusway sind nach der Akkreditierungs- und Zulassungsverordnung Arbeitsförderung (AZAV) zertifiziert. Mit einem Bildungsgutschein der Agentur für Arbeit oder des Jobcenters entstehen für dich 0 € Ausbildungskosten. Wir erstellen dein offizielles Maßnahmeangebot innerhalb von 24 Stunden."}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-[#f6f7fb] p-5 rounded-xl border border-gray-100">
                <span className="text-2xl font-medium tracking-tight text-[#e51a59] block mb-1">0 €</span>
                <span className="text-xs font-medium text-gray-800 block mb-1">
                  {isEn ? "Tuition Cost" : "Eigenanteil"}
                </span>
                <p className="text-[11px] text-gray-500">
                  {isEn ? "100% covered with voucher" : "100 % Kostenübernahme durch Kostenträger"}
                </p>
              </div>

              <div className="bg-[#f6f7fb] p-5 rounded-xl border border-gray-100">
                <span className="text-2xl font-medium tracking-tight text-[#1a1d2e] block mb-1">24h</span>
                <span className="text-xs font-medium text-gray-800 block mb-1">
                  {isEn ? "Offer Turnaround" : "Maßnahmeangebot"}
                </span>
                <p className="text-[11px] text-gray-500">
                  {isEn ? "Full application support" : "Fertig vorbereitet für dein Jobcenter"}
                </p>
              </div>

              <div className="bg-[#f6f7fb] p-5 rounded-xl border border-gray-100">
                <span className="text-2xl font-medium tracking-tight text-[#1a1d2e] block mb-1">100 %</span>
                <span className="text-xs font-medium text-gray-800 block mb-1">
                  {isEn ? "Live Online" : "Live-Unterricht"}
                </span>
                <p className="text-[11px] text-gray-500">
                  {isEn ? "With real instructors & mentors" : "Echte Dozenten, keine reinen Videos"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-medium text-[#e51a59]">
              <Link to="/bildungsgutschein/" className="hover:underline">
                {isEn ? "→ Bildungsgutschein Step-by-Step Guide" : "→ Bildungsgutschein beantragen"}
              </Link>
              <Link to="/finanzierung/" className="hover:underline">
                {isEn ? "→ All Funding Options in Germany" : "→ Alle Finanzierungswege im Überblick"}
              </Link>
              <Link to={isEn ? "/guides/" : "/ratgeber/quereinstieg-it/"} className="hover:underline">
                {isEn ? "→ IT Career Change Guide" : "→ Ratgeber Quereinstieg in die IT"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          B13: HÄUFIGE FRAGEN ZU DEN IT-KURSEN (2-Column Standard FAQ)
          ===================================================================== */}
      <FaqSection
        title={isEn ? "Frequently asked questions about IT courses" : "Häufige Fragen zu den IT-Kursen"}
        items={faqs}
        consultPath={consultPath}
        consultText={isEn ? "Free consultation" : "Kostenlose Beratung"}
        description={
          isEn
            ? "Have questions about choosing between AI Engineering, Cyber Security, Cloud, or SDET? We help you choose the right track and module entry point."
            : "Hast du Fragen zur Auswahl zwischen AI Engineering, Cyber Security, Cloud oder SDET? Wir beraten dich gerne bei der Kurswahl und dem passenden Einstiegsmodul."
        }
        trackingSource="courses_hub_faq"
      />

      {/* =====================================================================
          B16: SON CTA BANDI (Final Call to Action Banner per Page 23)
          ===================================================================== */}
      <section
        className="py-16"
        style={{ background: `linear-gradient(135deg, ${DARK} 0%, #2d1b3d 100%)` }}
      >
        <div className="max-w-4xl mx-auto px-5 text-center text-white">
          <p className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] mb-4">
            {isEn
              ? "Find the right IT course for your career"
              : "Finde den passenden IT-Kurs für deine Karriere"}
          </p>
          <p className="text-gray-300 text-sm sm:text-base mb-8 max-w-2xl mx-auto">
            {isEn
              ? "Speak with a Clarusway advisor, explore modular options, and receive your official course offer within 24 hours."
              : "Sprich mit unserer Studienberatung, kläre Fördermöglichkeiten und erhalte dein offizielles Maßnahmeangebot innerhalb von 24 Stunden."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to={consultPath}
              onClick={() =>
                trackClaruswayEvent("beratung_angefragt", { source: "courses_hub_bottom_cta", lang })
              }
              style={{ backgroundColor: PRIMARY }}
              className="inline-flex items-center gap-2 text-white font-medium px-7 py-3.5 rounded-xl text-sm shadow-md hover:opacity-95"
            >
              <span>{isEn ? "Free consultation" : "Kostenlose Beratung"}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to={isEn ? "/financing-and-tuition/" : "/finanzierung/"}
              className="inline-flex items-center gap-2 border border-white/30 text-white font-medium px-7 py-3.5 rounded-xl text-sm hover:border-white/70 transition-colors"
            >
              <span>{isEn ? "Compare all funding options" : "Alle Förderwege im Vergleich"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
