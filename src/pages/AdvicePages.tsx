import React, { useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SeoHead, trackClaruswayEvent } from "../components/SeoHead";
import { Breadcrumb } from "../components/Breadcrumb";
import { FaqSection } from "../components/FaqSection";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  LockClosedIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
  VideoCameraIcon,
} from "../components/Icons";

// ============================================================================
// 1. KOSTENLOSE BERATUNG / ANMELDEFORMULAR  (DE /beratung/ · EN /application-form/)
//    Rebuilt from the old clarusway.de "Anmeldeformular" landing page,
//    in the current site design.
// 2. SMART MATCHING TOOL  (DE /smart-matching-tool/ · EN /en/smart-matching-tool/)
// ============================================================================

const DARK = "#1a1d2e";
const FONT = { fontFamily: "'Inter', -apple-system, sans-serif", color: DARK };

const CONTACT = {
  email: "info@clarusway.de",
  phone: "+49 2131 7762749",
  phoneHref: "tel:+4921317762749",
  address: "Bataverstraße 84, 41462 Neuss",
};

const inputCls =
  "w-full bg-[#f6f7fb] border border-gray-200 rounded-xl px-4 h-12 text-base sm:text-sm text-[#1a1d2e] placeholder:text-gray-400 focus:outline-none focus:border-[#e51a59] focus:ring-4 focus:ring-[#e51a59]/10 transition";

function LineIcon({ d, className = "w-5 h-5" }: { d: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {d.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}

const ICON = {
  ai: ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"],
  cloud: ["M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4.2 4.2 0 0 0 6.5 19Z"],
  cyber: ["M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z", "M9.5 12l1.8 1.8 3.4-3.6"],
  code: ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 6-3 12"],
  test: ["M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z", "m8.5 12.2 2.3 2.3 4.7-4.8"],
  k8s: ["M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z", "M12 8v8", "m8.5 10 7 4", "m15.5 10-7 4"],
  compass: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m15.5 8.5-2 5-5 2 2-5 5-2Z"],
  mentor: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M4 21a8 8 0 0 1 16 0"],
  lms: ["M3 5h18v11H3z", "M8 20h8", "M12 16v4"],
  briefcase: ["M4 8h16v11H4z", "M9 8V5h6v3", "M4 13h16"],
  lang: ["M4 5h8", "M8 3v2", "M6 5c0 4 2 7 5 8", "M11 5c-1 4-3 7-6 8", "m13 21 4-9 4 9", "M14.5 18h5"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l3 2"],
  users: ["M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M2 21a7 7 0 0 1 14 0", "M16 3.5a4 4 0 0 1 0 7.5", "M22 21a7 7 0 0 0-4-6.3"],
};

/* ===========================================================================
   1. CONSULTATION / APPLICATION
   ======================================================================== */

type Situation = "arbeitsuchend" | "bedroht" | "beschaeftigt" | "gutschein" | "selbstzahler";

export function ConsultationPage() {
  const isEn = useLocation().pathname.startsWith("/application-form");
  const path = isEn ? "/application-form/" : "/beratung/";
  const formRef = useRef<HTMLDivElement | null>(null);

  const [step, setStep] = useState(0);
  const [situation, setSituation] = useState<Situation | "">("");
  const [course, setCourse] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consultLang, setConsultLang] = useState(isEn ? "en" : "de");
  const [message, setMessage] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const situations: { key: Situation; title: string; sub: string }[] = isEn
    ? [
        { key: "arbeitsuchend", title: "Registered as job seeker / unemployed", sub: "With the Agentur für Arbeit or Jobcenter" },
        { key: "bedroht", title: "At risk of unemployment", sub: "E.g. notice received or contract ending" },
        { key: "beschaeftigt", title: "Currently employed", sub: "Training via your employer (QCG)" },
        { key: "gutschein", title: "I already have a voucher", sub: "Bildungsgutschein or AVGS" },
        { key: "selbstzahler", title: "Self-payer", sub: "Paying privately or in instalments" },
      ]
    : [
        { key: "arbeitsuchend", title: "Arbeitsuchend / arbeitslos gemeldet", sub: "Bei der Agentur für Arbeit oder beim Jobcenter" },
        { key: "bedroht", title: "Von Arbeitslosigkeit bedroht", sub: "Z. B. Kündigung erhalten oder Vertrag läuft aus" },
        { key: "beschaeftigt", title: "Aktuell beschäftigt", sub: "Weiterbildung über den Arbeitgeber (QCG)" },
        { key: "gutschein", title: "Ich habe schon einen Gutschein", sub: "Bildungsgutschein oder AVGS" },
        { key: "selbstzahler", title: "Selbstzahler", sub: "Privat oder in Raten" },
      ];

  const courses = [
    { key: "ai-engineering", icon: ICON.ai, de: "AI Engineering", en: "AI Engineering" },
    { key: "aws-devops", icon: ICON.cloud, de: "Cloud & DevOps", en: "Cloud & DevOps" },
    { key: "cyber-security", icon: ICON.cyber, de: "Cyber Security", en: "Cyber Security" },
    { key: "full-stack", icon: ICON.code, de: "Full Stack", en: "Full Stack" },
    { key: "sdet", icon: ICON.test, de: "Software Testing (SDET)", en: "Software Testing (SDET)" },
    { key: "kubernetes-ckad", icon: ICON.k8s, de: "Kubernetes CKAD", en: "Kubernetes CKAD" },
    { key: "it-orientation", icon: ICON.compass, de: "Noch unsicher – Orientierung", en: "Not sure yet – orientation" },
  ];

  const fundingHint: Record<Situation, { title: string; text: string }> = isEn
    ? {
        arbeitsuchend: { title: "Likely route: Bildungsgutschein (§ 81 SGB III)", text: "We prepare your official course offer so you can take it to your advisor at the Agentur für Arbeit or Jobcenter." },
        bedroht: { title: "Likely route: Bildungsgutschein (§ 81 SGB III)", text: "Register as a job seeker early – funding is also possible before unemployment starts. We'll walk you through it." },
        beschaeftigt: { title: "Likely route: Qualifizierungschancengesetz (§ 82 SGB III)", text: "Up to 100 % of course costs and up to 75 % wage subsidy for your employer. We'll explain the next steps." },
        gutschein: { title: "Great – you're almost there", text: "We'll check your voucher and get your course start ready." },
        selbstzahler: { title: "Self-payment", text: "We'll explain the course fees and instalment options in the consultation." },
      }
    : {
        arbeitsuchend: { title: "Voraussichtlicher Weg: Bildungsgutschein (§ 81 SGB III)", text: "Wir erstellen dein offizielles Maßnahmeangebot für dein Gespräch bei der Agentur für Arbeit oder beim Jobcenter." },
        bedroht: { title: "Voraussichtlicher Weg: Bildungsgutschein (§ 81 SGB III)", text: "Melde dich frühzeitig arbeitsuchend – eine Förderung ist auch schon vor der Arbeitslosigkeit möglich. Wir begleiten dich dabei." },
        beschaeftigt: { title: "Voraussichtlicher Weg: Qualifizierungschancengesetz (§ 82 SGB III)", text: "Bis zu 100 % der Lehrgangskosten und bis zu 75 % Arbeitsentgeltzuschuss für deinen Arbeitgeber. Wir erklären dir die nächsten Schritte." },
        gutschein: { title: "Super – du bist schon fast am Ziel", text: "Wir prüfen deinen Gutschein und bereiten deinen Kursstart vor." },
        selbstzahler: { title: "Selbstzahlung", text: "Im Gespräch erklären wir dir Kursgebühren und Möglichkeiten der Ratenzahlung." },
      };

  const steps = isEn ? ["Your situation", "Your interest", "Contact"] : ["Deine Situation", "Dein Interesse", "Kontakt"];
  const canNext = (step === 0 && situation) || (step === 1 && course);
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !privacy) return;
    trackClaruswayEvent("beratung_angefragt", { course, funding: situation, consult_lang: consultLang, lang: isEn ? "en" : "de" });
    setSubmitted(true);
  };

  const breadcrumbs = [{ label: isEn ? "Free consultation" : "Kostenlose Beratung" }];

  const benefits = isEn
    ? [
        { icon: ICON.clock, title: "Full-time live classes", text: "Monday to Friday, 09:00–16:45 CET – real instructors, no pre-recorded videos." },
        { icon: ICON.users, title: "Max. 15 per class", text: "Better learning in small groups, with daily 1-on-1 mentoring." },
        { icon: ICON.mentor, title: "Unique mentoring system", text: "Fixed mentors and teaching assistants for exercises, code reviews and questions." },
        { icon: ICON.briefcase, title: "Career Management Service", text: "CV, LinkedIn, interview training and support until you're hired." },
        { icon: ICON.lms, title: "Learning Management System", text: "All lessons, materials and projects in one place." },
        { icon: ICON.lang, title: "German & English", text: "Choose the language you learn best in." },
      ]
    : [
        { icon: ICON.clock, title: "Live-Unterricht in Vollzeit", text: "Montag bis Freitag, 09:00–16:45 Uhr – echte Dozenten, keine vorproduzierten Videos." },
        { icon: ICON.users, title: "Max. 15 pro Klasse", text: "Besseres Lernen in kleinen Gruppen, mit täglichem 1-zu-1-Mentoring." },
        { icon: ICON.mentor, title: "Einzigartiges Mentoring-System", text: "Feste Mentoren und Teaching Assistants für Übungen, Code Reviews und Fragen." },
        { icon: ICON.briefcase, title: "Karriere-Management-Service", text: "Lebenslauf, LinkedIn, Interviewtraining und Begleitung bis zur Anstellung." },
        { icon: ICON.lms, title: "Lernmanagementsystem (LMS)", text: "Alle Lektionen, Materialien und Projekte an einem Ort." },
        { icon: ICON.lang, title: "Deutsch & Englisch", text: "Lerne in der Sprache, in der du dich am wohlsten fühlst." },
      ];

  // Quotes taken from the former clarusway.de application page
  const reviews = [
    {
      name: "Iden W.",
      platform: "Google",
      url: "",
      quote: isEn
        ? "Clarusway has an innovative teaching model. The phases before, during and after class make sure you learn. There's no way to miss the curriculum – you work through the lessons step by step."
        : "Clarusway hat ein innovatives Lehrmodell. Die Phasen vor, während und nach dem Unterricht sorgen dafür, dass du lernst. Es gibt keinen Weg, das Curriculum zu verpassen. Du lernst die Lektionen nacheinander.",
    },
    {
      name: "Jason Rain",
      platform: "Course Report",
      url: "https://www.coursereport.com/schools/clarusway",
      quote: isEn
        ? "It makes me very happy to be at such a great institution at a turning point in my life. A team that teaches with passion – thank you to everyone!"
        : "Es macht mich sehr glücklich, an einem Wendepunkt meines Lebens in einer so großartigen Institution zu sein. Ein Team, das mit Begeisterung lehrt – vielen Dank an alle!",
    },
    {
      name: "David Moses",
      platform: "SwitchUp",
      url: "https://www.switchup.org/bootcamps/clarusway",
      quote: isEn
        ? "I started learning software development at Clarusway about two months ago. First of all, it's a lot of fun, and the mentoring is an excellent process."
        : "Ich habe vor etwa 2 Monaten mit dem Lernen der Softwareentwicklung bei Clarusway begonnen. Zunächst einmal macht es sehr viel Spaß, und das Mentoring ist ein hervorragender Prozess.",
    },
    {
      name: "Betul Kucuk",
      platform: "Trustpilot",
      url: "",
      quote: isEn
        ? "Clarusway is the bootcamp that changed my whole perspective on IT. I had no prior IT knowledge, and the whole team – from instructors to staff – did everything for us."
        : "Clarusway ist das Bootcamp, das meine gesamte Perspektive auf den IT-Bereich verändert hat. Ich hatte keine Vorkenntnisse in der IT, und das ganze Team hat alles für uns getan.",
    },
  ];

  const programmes = isEn
    ? [
        { icon: ICON.ai, title: "AI Engineering", meta: "33 weeks · or 7–20 weeks modular", text: "Data analytics, machine learning and agentic AI with Python and SQL.", to: "/it-courses/ai-engineering/" },
        { icon: ICON.cloud, title: "Cloud & DevOps Engineering", meta: "3–10 months · 5 combinations", text: "AWS, Docker, Kubernetes, Terraform and Azure fundamentals.", to: "/it-courses/devops-aws/" },
        { icon: ICON.cyber, title: "Cyber Security", meta: "4 modules · direct entry possible", text: "CompTIA Security+, SOC & SIEM and AWS cloud security.", to: "/it-courses/cyber-security/" },
        { icon: ICON.code, title: "Full Stack Development", meta: "3–11 months · 4 modules", text: "React, TypeScript, Next.js, Node.js – with AI coding tools.", to: "/it-courses/full-stack-developer/" },
        { icon: ICON.test, title: "Software Testing (SDET)", meta: "Full-time programme", text: "Java, Selenium, Playwright, API testing and CI/CD.", to: "/it-courses/software-development-engineer-in-test/" },
        { icon: ICON.compass, title: "IT Orientation Course", meta: "5 weeks · AVGS", text: "Try all five IT fields live before you decide.", to: "/it-orientation-course/" },
      ]
    : [
        { icon: ICON.ai, title: "AI Engineering", meta: "33 Wochen · oder 7–20 Wo. modular", text: "Datenanalyse, Machine Learning und Agentic AI mit Python und SQL.", to: "/it-kurse/ai-engineer-weiterbildung/" },
        { icon: ICON.cloud, title: "Cloud & DevOps Engineering", meta: "3–10 Monate · 5 Kombinationen", text: "AWS, Docker, Kubernetes, Terraform und Azure-Grundlagen.", to: "/it-kurse/aws-devops-weiterbildung/" },
        { icon: ICON.cyber, title: "Cyber Security", meta: "4 Module · Direkteinstieg möglich", text: "CompTIA Security+, SOC & SIEM und AWS Cloud Security.", to: "/it-kurse/cyber-security-weiterbildung/" },
        { icon: ICON.code, title: "Full Stack Entwicklung", meta: "3–11 Monate · 4 Module", text: "React, TypeScript, Next.js, Node.js – mit KI-Coding-Tools.", to: "/it-kurse/full-stack-entwickler-weiterbildung/" },
        { icon: ICON.test, title: "Software Testing (SDET)", meta: "Vollzeit-Programm", text: "Java, Selenium, Playwright, API Testing und CI/CD.", to: "/it-kurse/sdet-weiterbildung/" },
        { icon: ICON.compass, title: "IT-Orientierungskurs", meta: "5 Wochen · AVGS", text: "Alle fünf IT-Bereiche live ausprobieren, bevor du dich entscheidest.", to: "/it-orientierungskurs/" },
      ];

  const faqs = isEn
    ? [
        { q: "Is the consultation really free and non-binding?", a: "Yes. We discuss your background and goals and check whether you're eligible for 100 % funding via Bildungsgutschein, AVGS or QCG – with no obligation." },
        { q: "Do I need prior programming or IT experience?", a: "No. Our programmes take you from beginner level step by step. If you already have experience, we check in the consultation whether you can start directly in a later module." },
        { q: "Is there a selection process?", a: "There is no technical elimination test. We only do a short assessment of your communication skills. All levels are welcome." },
        { q: "How fast do I receive my course offer for the Agentur für Arbeit?", a: "Within 24 hours of your consultation you receive your complete official Maßnahmeangebot with the AZAV course number." },
        { q: "What equipment do I need?", a: "A laptop with at least 8 GB RAM and an i5 processor (Windows, Mac or Ubuntu) and a smartphone. A second monitor is helpful." },
        { q: "In which language can the consultation be held?", a: "Our advisors speak German and English – you choose." },
      ]
    : [
        { q: "Ist die Beratung wirklich kostenlos und unverbindlich?", a: "Ja. Wir besprechen deinen Hintergrund und deine Ziele und prüfen, ob du für eine 100 % Förderung über Bildungsgutschein, AVGS oder QCG infrage kommst – ganz ohne Verpflichtung." },
        { q: "Brauche ich Programmier- oder IT-Vorkenntnisse?", a: "Nein. Unsere Programme holen dich auf Anfängerniveau ab und führen dich Schritt für Schritt weiter. Mit Vorkenntnissen prüfen wir im Gespräch einen Direkteinstieg in ein späteres Modul." },
        { q: "Gibt es einen Auswahlprozess?", a: "Es gibt keinen technischen Eliminierungstest. Wir führen lediglich eine kurze Einschätzung deiner Kommunikationsfähigkeiten durch. Alle Niveaus sind willkommen." },
        { q: "Wie schnell erhalte ich mein Maßnahmeangebot?", a: "Innerhalb von 24 Stunden nach dem Gespräch erhältst du dein vollständiges Maßnahmeangebot mit offizieller AZAV-Maßnahmenummer." },
        { q: "Welche Ausstattung brauche ich?", a: "Einen Laptop mit mindestens 8 GB RAM und i5-Prozessor (Windows, Mac oder Ubuntu) sowie ein Smartphone. Ein zusätzlicher Monitor ist hilfreich." },
        { q: "In welcher Sprache findet die Beratung statt?", a: "Unsere Berater sprechen Deutsch und Englisch – du entscheidest." },
      ];

  const contactRow = (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
      <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-[#e51a59]">
        <PhoneIcon className="w-4 h-4 text-[#e51a59]" />
        {CONTACT.phone}
      </a>
      <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-[#e51a59]">
        <MailIcon className="w-4 h-4 text-[#e51a59]" />
        {CONTACT.email}
      </a>
    </div>
  );

  return (
    <div style={FONT} className="bg-white">
      <SeoHead
        title={isEn ? "Free Consultation & Funding Check | Clarusway" : "Kostenlose Beratung & Förder-Check | Clarusway"}
        description={
          isEn
            ? "Check in 3 steps whether your IT training can be 100 % funded with a Bildungsgutschein, AVGS or QCG. Free 1-on-1 consultation and official course offer in 24 hours."
            : "Prüfe in 3 Schritten, ob deine IT-Weiterbildung zu 100 % über Bildungsgutschein, AVGS oder QCG gefördert werden kann. Kostenlose 1:1-Beratung und Maßnahmeangebot in 24 Stunden."
        }
        path={path}
        breadcrumbs={breadcrumbs}
        noindex={submitted}
      />
      <Breadcrumb items={breadcrumbs} />

      {/* HERO + FORM */}
      <section style={{ background: "linear-gradient(135deg, #fff8f9 0%, #fff 60%)" }} className="relative overflow-hidden border-b border-gray-100">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -bottom-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(circle, rgba(229,26,89,0.08) 0%, rgba(229,26,89,0) 65%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 lg:pt-6">
            <div className="inline-flex items-center gap-2 bg-[#fde8ef] text-[#e51a59] text-xs font-medium px-3.5 py-1.5 rounded-full mb-4">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>{isEn ? "Free with an education voucher" : "Kostenlos mit dem Bildungsgutschein"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.08] mb-4">
              {isEn ? "Your IT career starts here" : "Deine IT-Karriere startet hier"}
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
              {isEn
                ? "Join the Clarusway family through the Agentur für Arbeit or the Jobcenter – completely free. Check in three steps whether you qualify, and we'll do the rest."
                : "Tritt der Clarusway-Familie über die Agentur für Arbeit oder das Jobcenter bei – vollkommen kostenlos. Prüfe in drei Schritten, ob du dich qualifizierst, den Rest erledigen wir mit dir."}
            </p>
            <div className="flex items-center gap-3 mb-7">
              <div className="flex text-[#e51a59]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="w-4 h-4" />
                ))}
              </div>
              <span className="text-sm text-gray-600">{isEn ? "4.9/5 — Google & Career Karma reviews" : "4,9/5 — Google & Career Karma Bewertungen"}</span>
            </div>
            <ul className="space-y-3 mb-8">
              {(isEn
                ? ["Limited places – better learning in small groups (max. 15)", "100 % funded – nothing to pay back", "Official course offer within 24 hours"]
                : ["Begrenzte Teilnehmerzahl – besseres Lernen in kleinen Gruppen (max. 15)", "100 % gefördert – du musst nichts zurückzahlen", "Offizielles Maßnahmeangebot innerhalb von 24 Stunden"]
              ).map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-gray-700">
                  <CheckCircleIcon className="w-5 h-5 text-[#e51a59] shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white/80 border border-gray-200/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-400 mb-3">{isEn ? "Prefer to talk directly?" : "Lieber direkt sprechen?"}</p>
              {contactRow}
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-6 scroll-mt-24" ref={formRef} id="foerder-check">
            <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_24px_60px_rgba(26,29,46,0.10)] overflow-hidden">
              {submitted ? (
                <div className="p-7 sm:p-9 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-7 h-7" />
                  </div>
                  <p className="text-2xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">{isEn ? `Thank you, ${firstName}!` : `Danke, ${firstName}!`}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {isEn
                      ? `A Clarusway advisor will contact you at ${email} within 24 hours to book your consultation.`
                      : `Unsere Studienberatung meldet sich innerhalb von 24 Stunden unter ${email} bei dir, um deinen Termin zu vereinbaren.`}
                  </p>
                  {situation && (
                    <div className="text-left rounded-2xl bg-[#f6f7fb] border border-gray-200/70 p-5 mb-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a59] mb-1">{isEn ? "Your funding check" : "Dein Förder-Check"}</p>
                      <p className="font-semibold text-[#1a1d2e] mb-1">{fundingHint[situation].title}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{fundingHint[situation].text}</p>
                    </div>
                  )}
                  <Link to={isEn ? "/it-courses/" : "/it-kurse/"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59] hover:underline">
                    {isEn ? "Browse all courses while you wait" : "Alle IT-Kurse ansehen"}
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <>
                  <div className="px-6 sm:px-8 pt-6 sm:pt-7">
                    <p className="text-lg font-semibold text-[#1a1d2e]">{isEn ? "Free funding check" : "Kostenloser Förder-Check"}</p>
                    <p className="text-sm text-gray-500 mb-5">{isEn ? "3 short steps · about 1 minute" : "3 kurze Schritte · ca. 1 Minute"}</p>
                    <ol className="grid grid-cols-3 gap-2 mb-6" aria-label={isEn ? "Progress" : "Fortschritt"}>
                      {steps.map((s, i) => (
                        <li key={s}>
                          <div className={`h-1.5 rounded-full ${i <= step ? "bg-[#e51a59]" : "bg-gray-200"}`} />
                          <p className={`mt-2 text-[11px] font-semibold ${i === step ? "text-[#1a1d2e]" : "text-gray-400"}`}>
                            {i + 1}. {s}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <form onSubmit={handleSubmit} className="px-6 sm:px-8 pb-7 sm:pb-8">
                    {step === 0 && (
                      <fieldset>
                        <legend className="text-sm font-semibold text-[#1a1d2e] mb-3">{isEn ? "What describes your situation best?" : "Was beschreibt deine Situation am besten?"}</legend>
                        <div className="grid gap-2.5">
                          {situations.map((s) => {
                            const on = situation === s.key;
                            return (
                              <label
                                key={s.key}
                                className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${on ? "border-[#e51a59] bg-[#fff5f8]" : "border-gray-200 hover:border-[#e51a59]/40"}`}
                              >
                                <input type="radio" name="situation" value={s.key} checked={on} onChange={() => setSituation(s.key)} className="sr-only" />
                                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${on ? "border-[#e51a59]" : "border-gray-300"}`}>
                                  {on && <span className="w-2.5 h-2.5 rounded-full bg-[#e51a59]" />}
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-[#1a1d2e]">{s.title}</span>
                                  <span className="block text-xs text-gray-500">{s.sub}</span>
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    )}

                    {step === 1 && (
                      <fieldset>
                        <legend className="text-sm font-semibold text-[#1a1d2e] mb-3">{isEn ? "Which field interests you?" : "Welcher Bereich interessiert dich?"}</legend>
                        <div className="grid grid-cols-2 gap-2.5">
                          {courses.map((c) => {
                            const on = course === c.key;
                            return (
                              <label
                                key={c.key}
                                className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 cursor-pointer transition-colors ${c.key === "it-orientation" ? "col-span-2" : ""} ${
                                  on ? "border-[#e51a59] bg-[#fff5f8]" : "border-gray-200 hover:border-[#e51a59]/40"
                                }`}
                              >
                                <input type="radio" name="course" value={c.key} checked={on} onChange={() => setCourse(c.key)} className="sr-only" />
                                <span className={`w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center ${on ? "bg-[#e51a59] text-white" : "bg-[#fde8ef] text-[#e51a59]"}`}>
                                  <LineIcon d={c.icon} className="w-[18px] h-[18px]" />
                                </span>
                                <span className="text-sm font-semibold text-[#1a1d2e] leading-tight">{isEn ? c.en : c.de}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="b-first" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "First name *" : "Vorname *"}</label>
                            <input id="b-first" required autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={inputCls} />
                          </div>
                          <div>
                            <label htmlFor="b-last" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Last name *" : "Nachname *"}</label>
                            <input id="b-last" required autoComplete="family-name" value={lastName} onChange={(e) => setLastName(e.target.value)} className={inputCls} />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="b-mail" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Email *" : "E-Mail *"}</label>
                            <input id="b-mail" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className={inputCls} />
                          </div>
                          <div>
                            <label htmlFor="b-tel" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Phone *" : "Telefon *"}</label>
                            <input id="b-tel" type="tel" inputMode="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 ..." className={inputCls} />
                          </div>
                        </div>
                        <fieldset>
                          <legend className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Consultation language" : "Sprache der Beratung"}</legend>
                          <div className="flex gap-2">
                            {[
                              { k: "de", l: "Deutsch" },
                              { k: "en", l: "English" },
                            ].map((o) => (
                              <label
                                key={o.k}
                                className={`flex-1 h-11 rounded-xl border flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${
                                  consultLang === o.k ? "border-[#e51a59] bg-[#fff5f8] text-[#e51a59]" : "border-gray-200 text-[#1a1d2e]"
                                }`}
                              >
                                <input type="radio" name="consultLang" className="sr-only" checked={consultLang === o.k} onChange={() => setConsultLang(o.k)} />
                                {o.l}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                        <div>
                          <label htmlFor="b-msg" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Message (optional)" : "Nachricht (optional)"}</label>
                          <textarea
                            id="b-msg"
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={isEn ? "E.g. your appointment date at the Agentur für Arbeit" : "Z. B. dein Termin bei der Agentur für Arbeit"}
                            className={`${inputCls} h-auto py-3`}
                          />
                        </div>
                        <label className="flex gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
                          <input type="checkbox" required checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#e51a59] shrink-0" />
                          <span>
                            {isEn ? "I agree to the processing of my data according to the " : "Ich stimme der Verarbeitung meiner Daten gemäß der "}
                            <Link to={isEn ? "/privacy-policy/" : "/datenschutz/"} className="text-[#e51a59] underline">
                              {isEn ? "privacy policy" : "Datenschutzerklärung"}
                            </Link>
                            {isEn ? ". *" : " zu. *"}
                          </span>
                        </label>
                      </div>
                    )}

                    <div className="flex items-center gap-3 mt-6">
                      {step > 0 && (
                        <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-5 rounded-xl border border-gray-200 text-sm font-semibold text-[#1a1d2e] hover:border-gray-300">
                          {isEn ? "Back" : "Zurück"}
                        </button>
                      )}
                      {step < 2 ? (
                        <button
                          type="button"
                          disabled={!canNext}
                          onClick={() => setStep(step + 1)}
                          className="flex-1 h-12 rounded-xl bg-[#e51a59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#c7154d] transition-colors"
                        >
                          {isEn ? "Next" : "Weiter"}
                          <ArrowRightIcon className="w-4 h-4" />
                        </button>
                      ) : (
                        <button type="submit" className="flex-1 h-12 rounded-xl bg-[#e51a59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#c7154d] transition-colors">
                          {isEn ? "Check for free" : "Kostenlos überprüfen"}
                          <ArrowRightIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-gray-500 text-center">
                      <LockClosedIcon className="w-3.5 h-3.5" />
                      {isEn ? "100 % free & non-binding · GDPR-compliant" : "100 % kostenlos & unverbindlich · DSGVO-konform"}
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* HOW QUALIFICATION WORKS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Funding" : "Förderung"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-4">{isEn ? "How qualification works" : "So funktioniert die Qualifizierung"}</h2>
            <p className="text-gray-600 leading-relaxed">
              {isEn
                ? "Our courses are officially certified (AZAV) and can be funded with a Bildungsgutschein from the Agentur für Arbeit or the Jobcenter – they cover all costs and you don't pay anything back later. Certain requirements apply, and we check them with you in advance."
                : "Unsere Kurse sind offiziell zertifiziert (AZAV) und können über einen Bildungsgutschein der Agentur für Arbeit oder des Jobcenters finanziert werden – sie übernehmen alle Kosten, und du musst später nichts zurückzahlen. Dafür müssen bestimmte Voraussetzungen erfüllt sein, die wir vorab mit dir prüfen."}
            </p>
          </div>
          <ol className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {(isEn
              ? [
                  { t: "Free consultation", d: "We clarify your background, goal and the right programme.", m: "Up to 1 hour via Zoom" },
                  { t: "Apply for funding", d: "We prepare your official AZAV course offer for your advisor.", m: "Offer within 24 hours" },
                  { t: "Course start", d: "With an approved voucher, 100 % of the fees are covered.", m: "Live classes with instructors" },
                ]
              : [
                  { t: "Kostenlose Beratung", d: "Wir klären Vorwissen, Berufsziel und das passende Programm.", m: "Bis zu 1 Std. via Zoom" },
                  { t: "Förderung beantragen", d: "Wir erstellen dein offizielles AZAV-Maßnahmeangebot für deinen Termin.", m: "Angebot in 24 Stunden" },
                  { t: "Kursstart", d: "Mit bewilligtem Gutschein werden 100 % der Gebühren übernommen.", m: "Live-Unterricht mit Dozenten" },
                ]
            ).map((s, i) => (
              <li key={s.t} className="relative rounded-2xl border border-gray-200/80 bg-white p-5">
                <span className="inline-flex w-9 h-9 rounded-full bg-[#e51a59] text-white text-sm font-semibold items-center justify-center mb-4">{i + 1}</span>
                <p className="font-semibold text-[#1a1d2e] mb-1.5">{s.t}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{s.d}</p>
                <p className="text-xs font-medium text-[#e51a59]">{s.m}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Why Clarusway" : "Warum Clarusway"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "Your benefits" : "Deine Vorteile"}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl bg-white border border-gray-200/80 p-6">
                <span className="w-11 h-11 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mb-4">
                  <LineIcon d={b.icon} />
                </span>
                <p className="font-semibold text-[#1a1d2e] mb-1.5">{b.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Reviews" : "Bewertungen"}</div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "What our learners say" : "Das sagen unsere Teilnehmenden"}</h2>
            </div>
            <Link to={isEn ? "/success-stories/" : "/erfolgsgeschichten/"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59] hover:underline">
              {isEn ? "All success stories" : "Alle Erfolgsgeschichten"}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-2xl border border-gray-200/80 bg-white p-6">
                <div className="flex text-[#e51a59] mb-4">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="w-4 h-4" />
                  ))}
                </div>
                <blockquote className="text-[15px] text-gray-700 leading-relaxed mb-5">„{r.quote}“</blockquote>
                <figcaption className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                  <span className="font-semibold text-sm text-[#1a1d2e]">{r.name}</span>
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#e51a59]">
                      {r.platform}
                      <ExternalLinkIcon className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-gray-500">{r.platform}</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS + 1:1 */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-5">
          <div className="relative overflow-hidden rounded-3xl bg-[#1a1d2e] text-white p-8 sm:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 w-64 h-64 rounded-full" style={{ background: "radial-gradient(circle, rgba(229,26,89,0.45) 0%, rgba(229,26,89,0) 70%)" }} />
            <CalendarIcon className="relative w-8 h-8 text-[#f472b6] mb-5" />
            <p className="relative text-2xl font-medium tracking-[-0.02em] mb-2">{isEn ? "Meet the experts" : "Triff die Experten"}</p>
            <p className="relative text-white/70 leading-relaxed mb-6 max-w-md">
              {isEn ? "Join an info session with our instructors and alumni and ask everything you want to know." : "Nimm an einer Informationsveranstaltung mit unseren Dozenten und Alumni teil und stell alle deine Fragen."}
            </p>
            <Link to="/events/" className="relative inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white text-[#1a1d2e] text-sm font-semibold hover:bg-[#fde8ef] transition-colors">
              {isEn ? "See upcoming events" : "Termine ansehen"}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-[#fde8ef] p-8 sm:p-10">
            <VideoCameraIcon className="w-8 h-8 text-[#e51a59] mb-5" />
            <p className="text-2xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">{isEn ? "Your personal path" : "Dein persönlicher Weg"}</p>
            <p className="text-gray-700 leading-relaxed mb-6 max-w-md">
              {isEn
                ? "Find the best career path for your interests in a 1-on-1 Zoom consultation. Take the first step today."
                : "Finde in einer 1:1-Zoom-Beratung den besten Karriereweg für deine Interessen. Mach heute den ersten Schritt."}
            </p>
            <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
              {isEn ? "Check for free now" : "Jetzt kostenlos checken"}
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Programmes" : "Programme"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-3">{isEn ? "Our courses" : "Unsere Kurse"}</h2>
            <p className="text-gray-600 leading-relaxed">
              {isEn
                ? "Whether you're taking your first steps or want to take your IT career further – every programme is live, AZAV-certified and fully fundable."
                : "Egal, ob du deine ersten Schritte machst oder deine IT-Karriere auf das nächste Level bringen willst – alle Programme sind live, AZAV-zertifiziert und voll förderfähig."}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {programmes.map((p) => (
              <Link key={p.to} to={p.to} className="group flex flex-col rounded-2xl bg-white border border-gray-200/80 p-6 hover:border-[#e51a59]/40 hover:shadow-[0_18px_40px_rgba(26,29,46,0.08)] transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-11 h-11 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center group-hover:bg-[#e51a59] group-hover:text-white transition-colors">
                    <LineIcon d={p.icon} />
                  </span>
                  <span className="text-xs font-medium text-gray-500 inline-flex items-center gap-1.5">
                    <ClockIcon className="w-3.5 h-3.5" />
                    {p.meta}
                  </span>
                </div>
                <p className="text-lg font-semibold text-[#1a1d2e] mb-1.5 group-hover:text-[#e51a59] transition-colors">{p.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{p.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59]">
                  {isEn ? "View course" : "Kurs ansehen"}
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        title={isEn ? "Frequently asked questions" : "Häufige Fragen"}
        items={faqs}
        consultPath={path}
        consultText={isEn ? "Free consultation" : "Kostenlose Beratung"}
        trackingSource="consultation_faq"
      />

      {/* FINAL CTA */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#1a1d2e] text-white px-6 py-12 sm:px-12 sm:py-14 grid lg:grid-cols-12 gap-8 items-center">
            <div aria-hidden="true" className="absolute -left-20 -bottom-24 w-80 h-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(229,26,89,0.40) 0%, rgba(229,26,89,0) 70%)" }} />
            <div className="relative lg:col-span-7">
              <p className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] mb-3">
                {isEn ? "Sign up today and start your new career." : "Melde dich noch heute an und starte deine neue Karriere."}
              </p>
              <p className="text-white/70">{isEn ? "We look forward to supporting you on your way." : "Wir freuen uns darauf, dich auf deinem Weg zu begleiten."}</p>
            </div>
            <div className="relative lg:col-span-5 flex flex-col gap-3 lg:items-end">
              <button type="button" onClick={scrollToForm} className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
                {isEn ? "Check for free" : "Kostenlos überprüfen"}
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70 lg:justify-end">
                <a href={CONTACT.phoneHref} className="hover:text-white">{CONTACT.phone}</a>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="w-3.5 h-3.5" />
                  {CONTACT.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===========================================================================
   2. SMART MATCHING TOOL
   ======================================================================== */

const SMT_IMG = "/images/smart-matching-tool/";

export function SmartMatchingToolPage() {
  const isEn = useLocation().pathname.startsWith("/en/");
  const path = isEn ? "/en/smart-matching-tool/" : "/smart-matching-tool/";
  const formRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const [form, setForm] = useState({ first: "", last: "", phone: "", email: "", message: isEn ? 'I am interested in the "Smart Matching Tool".' : "Ich interessiere mich für das „Smart Matching Tool“." });
  const [langs, setLangs] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const shots = useMemo(
    () => [
      { src: `${SMT_IMG}smt-dashboard-karte-statistik.webp`, alt: isEn ? "Smart Matching Tool dashboard with map and statistics" : "Smart Matching Tool Dashboard mit Karte und Statistiken", cap: "Dashboard" },
      { src: `${SMT_IMG}smt-mentee-liste.webp`, alt: isEn ? "Mentee list in the Smart Matching Tool" : "Mentee-Liste im Smart Matching Tool", cap: "Mentees" },
      { src: `${SMT_IMG}smt-mentor-liste.webp`, alt: isEn ? "Mentor list in the Smart Matching Tool" : "Mentor-Liste im Smart Matching Tool", cap: isEn ? "Mentors" : "Mentoren" },
    ],
    [isEn]
  );
  const [shot, setShot] = useState(0);
  const goShot = (i: number) => {
    const n = (i + shots.length) % shots.length;
    setShot(n);
    const el = galleryRef.current?.children[n] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  const pipeline = isEn ? ["Data analysis", "ML prediction", "ML ranking", "Perfect match"] : ["Datenanalyse", "ML-Vorhersage", "ML-Ranking", "Perfekte Übereinstimmung"];
  const lifecycle = isEn
    ? [
        { t: "Collect data", d: "All available and relevant data" },
        { t: "Prepare data", d: "Transferring raw data for the AI model" },
        { t: "Model implementation", d: "Choosing the most suitable model" },
        { t: "Model training", d: "Machine learning algorithms" },
        { t: "Evaluation", d: "Testing under real conditions" },
        { t: "Model deployment", d: "Via an MLOps pipeline in the cloud" },
      ]
    : [
        { t: "Daten sammeln", d: "Alle verfügbaren und relevanten Daten" },
        { t: "Daten vorbereiten", d: "Übertragung der Rohdaten für das KI-Modell" },
        { t: "Modellimplementierung", d: "Auswahl des geeignetsten Modells" },
        { t: "Modelltraining", d: "ML-Algorithmen" },
        { t: "Evaluation", d: "Testen unter realen Bedingungen" },
        { t: "Modellbereitstellung", d: "Über eine MLOps-Pipeline in der Cloud" },
      ];
  const security = isEn
    ? ["Full GDPR compliance", "AES-256 encryption", "Separate encryption for every data record"]
    : ["Vollständige Einhaltung der DSGVO-Vorgaben", "Verwendung von AES-256-Verschlüsselung", "Verschiedene Verschlüsselungen für jeden Datensatz"];
  const success = isEn
    ? [
        { icon: ICON.cyber, t: "Reduce risk", d: "Find details about activities in the city." },
        { icon: ICON.lang, t: "Improve efficiency", d: "Use the app in several different languages." },
        { icon: ICON.lms, t: "Use data", d: "From local authorities." },
      ]
    : [
        { icon: ICON.cyber, t: "Risiko reduzieren", d: "Finde Details zu Aktivitäten in der Stadt." },
        { icon: ICON.lang, t: "Effizienz verbessern", d: "Nutze die App in mehreren verschiedenen Sprachen." },
        { icon: ICON.lms, t: "Daten nutzen", d: "Von den lokalen Behörden." },
      ];

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first.trim() || !form.last.trim() || !form.email.trim() || !form.phone.trim() || langs.length === 0 || !privacy) return;
    trackClaruswayEvent("smt_demo_angefragt", { langs: langs.join(","), lang: isEn ? "en" : "de" });
    setSubmitted(true);
  };
  const breadcrumbs = [{ label: "Smart Matching Tool" }];
  const amif = isEn
    ? "This project was supported with funds from the European Union's Asylum, Migration and Integration Fund (AMIF) under grant agreement no. 957978."
    : "Dieses Projekt wurde mit Mitteln des Asyl-, Migrations- und Integrationsfonds (AMIF) der Europäischen Union im Rahmen des Fördervertrags Nr. 957978 unterstützt.";

  return (
    <div style={FONT} className="bg-white">
      <SeoHead
        title={isEn ? "Smart Matching Tool: AI Mentor Matching for Newcomers | Clarusway" : "Smart Matching Tool: KI-Matching von Mentoren und Neuankömmlingen | Clarusway"}
        description={
          isEn
            ? "The Smart Matching Tool is an AI-based application that matches volunteer mentors with newcomers using academically developed criteria. Request a demo."
            : "Das Smart Matching Tool ist eine KI-basierte Anwendung, die freiwillige Mentoren und Neuankömmlinge anhand akademisch entwickelter Kriterien zusammenbringt. Jetzt Demo anfordern."
        }
        path={path}
        ogImage={`${SMT_IMG}smt-dashboard-karte-statistik.webp`}
        breadcrumbs={breadcrumbs}
        noindex={submitted}
      />
      <Breadcrumb items={breadcrumbs} />

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #fff8f9 0%, #fff 60%)" }} className="relative overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#fde8ef] text-[#e51a59] text-xs font-medium px-3.5 py-1.5 rounded-full mb-4">
              <LineIcon d={ICON.ai} className="w-4 h-4" />
              <span>{isEn ? "Clarusway product · AI-based" : "Clarusway Produkt · KI-basiert"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.05] mb-3">Smart Matching Tool</h1>
            <p className="text-xl sm:text-2xl text-[#e51a59] font-medium tracking-[-0.01em] mb-5">{isEn ? "The best guidance for newcomers" : "Die beste Anleitung für Neuankömmlinge"}</p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              {isEn
                ? "The Smart Matching Tool is an AI-based application that brings volunteer mentors and newcomers together through matching based on academically developed criteria – providing guidance and coaching for settling into a new social environment."
                : "Das Smart Matching Tool ist eine auf künstlicher Intelligenz (KI) basierende Anwendung, die freiwillige Mentoren mit Neuankömmlingen durch ein auf akademisch entwickelten Kriterien basierendes Matching zusammenbringt – für Anleitung und Coaching bei der Anpassung an die neue soziale Umgebung."}
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
                {isEn ? "Request a demo" : "Demo anfordern"}
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <a href="#funktionen" className="inline-flex items-center h-12 px-6 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-[#1a1d2e] hover:border-[#e51a59] hover:text-[#e51a59] transition-colors">
                {isEn ? "How it works" : "So funktioniert's"}
              </a>
            </div>
          </div>

          {/* browser-framed screenshot + match card */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-[0_30px_70px_rgba(26,29,46,0.16)]">
              <div className="flex items-center gap-1.5 px-4 h-9 bg-[#f6f7fb] border-b border-gray-200">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-[11px] text-gray-400">Smart Matching Tool · Dashboard</span>
              </div>
              <img src={shots[0].src} alt={shots[0].alt} loading="eager" fetchPriority="high" decoding="async" className="w-full h-auto block" />
            </div>
            <div className="hidden sm:block absolute -left-8 -bottom-8 w-[250px] rounded-2xl bg-white border border-gray-200 shadow-[0_18px_44px_rgba(26,29,46,0.16)] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e51a59] mb-3">{isEn ? "Perfect match" : "Perfekte Übereinstimmung"}</p>
              <div className="flex items-center gap-2">
                <span className="w-10 h-10 rounded-full bg-[#1a1d2e] text-white flex items-center justify-center">
                  <LineIcon d={ICON.mentor} className="w-5 h-5" />
                </span>
                <span className="flex-1 h-[2px] bg-gradient-to-r from-[#1a1d2e] via-[#e51a59] to-[#e51a59] relative">
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-[#e51a59] flex items-center justify-center">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-[#e51a59]" />
                  </span>
                </span>
                <span className="w-10 h-10 rounded-full bg-[#e51a59] text-white flex items-center justify-center">
                  <LineIcon d={ICON.users} className="w-5 h-5" />
                </span>
              </div>
              <div className="flex justify-between mt-2 text-[11px] font-medium text-gray-500">
                <span>Mentor</span>
                <span>Mentee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE: benefits + pipeline */}
      <section className="pt-20 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Simple" : "Einfach"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "Making the right choice with SMT is very easy" : "Mit SMT ist die richtige Wahl ganz einfach"}</h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {[
                { icon: ICON.clock, t: isEn ? "Save hours" : "Stunden sparen" },
                { icon: ICON.briefcase, t: isEn ? "Save resources" : "Ressourcen sparen" },
              ].map((b) => (
                <div key={b.t} className="rounded-2xl bg-[#fde8ef] p-6 flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-white text-[#e51a59] flex items-center justify-center shrink-0">
                    <LineIcon d={b.icon} />
                  </span>
                  <p className="text-lg font-semibold text-[#1a1d2e]">{b.t}</p>
                </div>
              ))}
            </div>
            <ol className="lg:col-span-8 rounded-2xl border border-gray-200/80 bg-white p-6 sm:p-8 grid sm:grid-cols-4 gap-6 sm:gap-3 items-start">
              {pipeline.map((p, i) => (
                <li key={p} className="relative flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3">
                  {i < pipeline.length - 1 && <span aria-hidden="true" className="hidden sm:block absolute top-6 left-[calc(50%+28px)] right-[calc(-50%+28px)] h-[2px] bg-gradient-to-r from-[#e51a59]/50 to-[#e51a59]/10" />}
                  <span className={`relative w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${i === pipeline.length - 1 ? "bg-[#e51a59] text-white" : "bg-[#f6f7fb] border border-gray-200 text-[#1a1d2e]"}`}>
                    {i === pipeline.length - 1 ? <CheckCircleIcon className="w-5 h-5" /> : i + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#1a1d2e]">{p}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* APP FEATURES — ML lifecycle */}
      <section id="funktionen" className="py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "App features" : "App-Funktionen"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "From raw data to the perfect match" : "Von Rohdaten zum perfekten Match"}</h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {lifecycle.map((s, i) => (
              <li key={s.t} className="rounded-2xl bg-white border border-gray-200/80 p-6 flex gap-4">
                <span className="text-3xl font-medium tracking-[-0.03em] text-[#e51a59]/30 tabular-nums leading-none">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-semibold text-[#1a1d2e] mb-1">{s.t}</span>
                  <span className="block text-sm text-gray-600">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECURITY */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#1a1d2e] text-white grid lg:grid-cols-2">
            <div className="relative p-8 sm:p-12">
              <div aria-hidden="true" className="absolute -left-20 -top-20 w-72 h-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(229,26,89,0.35) 0%, rgba(229,26,89,0) 70%)" }} />
              <ShieldCheckIcon className="relative w-9 h-9 text-[#f472b6] mb-5" />
              <h2 className="relative text-2xl sm:text-3xl font-medium tracking-[-0.02em] mb-6">{isEn ? "Safe and secure" : "Sicher und geschützt"}</h2>
              <ul className="relative space-y-4">
                {security.map((s) => (
                  <li key={s} className="flex gap-3 text-white/85">
                    <LockClosedIcon className="w-5 h-5 text-[#f472b6] shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[260px]">
              <img src={`${SMT_IMG}smt-dsgvo-datenschutz-laptop.webp`} alt={isEn ? "Laptop showing the EU General Data Protection Regulation" : "Laptop mit der EU-Datenschutz-Grundverordnung"} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">{isEn ? "Impact" : "Wirkung"}</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "Success with SMT" : "Erfolg mit SMT"}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {success.map((s) => (
              <div key={s.t} className="rounded-2xl border border-gray-200/80 p-6">
                <span className="w-11 h-11 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mb-4">
                  <LineIcon d={s.icon} />
                </span>
                <p className="font-semibold text-[#1a1d2e] mb-1">{s.t}</p>
                <p className="text-sm text-gray-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section className="py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">Screenshots</div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "A look inside the app" : "Ein Blick in die App"}</h2>
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label={isEn ? "Previous" : "Zurück"} onClick={() => goShot(shot - 1)} className="w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:border-[#e51a59] hover:text-[#e51a59]">
                <ArrowRightIcon className="w-4 h-4 rotate-180" />
              </button>
              <button type="button" aria-label={isEn ? "Next" : "Weiter"} onClick={() => goShot(shot + 1)} className="w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:border-[#e51a59] hover:text-[#e51a59]">
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div
            ref={galleryRef}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") goShot(shot + 1);
              if (e.key === "ArrowLeft") goShot(shot - 1);
            }}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 focus:outline-none [scrollbar-width:none]"
          >
            {shots.map((s) => (
              <figure key={s.src} className="snap-start shrink-0 w-[88%] md:w-[70%] min-w-0">
                <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                  <img src={s.src} alt={s.alt} loading="lazy" decoding="async" className="w-full h-auto block" />
                </div>
                <figcaption className="mt-3 text-sm font-medium text-gray-600">{s.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-400">{isEn ? "Screenshots show demo data." : "Die Screenshots zeigen Demodaten."}</p>
        </div>
      </section>

      {/* DEMO FORM */}
      <section className="py-16 sm:py-20">
        <div ref={formRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start scroll-mt-24">
          <div className="lg:col-span-5">
            <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">Demo</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-4">{isEn ? "Request a demo" : "Demo anfordern"}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {isEn
                ? "Would you like to see how the Smart Matching Tool can support your organisation? Send us a short message and we'll get back to you."
                : "Möchtest du sehen, wie das Smart Matching Tool deine Organisation unterstützen kann? Schreib uns kurz, wir melden uns bei dir."}
            </p>
            <div className="space-y-2.5 text-sm text-gray-600">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-[#e51a59]">
                <PhoneIcon className="w-4 h-4 text-[#e51a59]" />
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-[#e51a59]">
                <MailIcon className="w-4 h-4 text-[#e51a59]" />
                {CONTACT.email}
              </a>
            </div>
            <div className="mt-8 rounded-2xl border border-gray-200/80 bg-[#f6f7fb] p-5 flex gap-4">
              <span className="w-11 h-11 shrink-0 rounded-lg bg-[#003399] flex items-center justify-center" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="w-7 h-7">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const a = (i / 12) * Math.PI * 2;
                    return <circle key={i} cx={12 + Math.cos(a) * 7} cy={12 + Math.sin(a) * 7} r="1.1" fill="#ffcc00" />;
                  })}
                </svg>
              </span>
              <p className="text-xs text-gray-600 leading-relaxed">{amif}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_24px_60px_rgba(26,29,46,0.08)] p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-7 h-7" />
                  </div>
                  <p className="text-2xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">{isEn ? "Thank you!" : "Vielen Dank!"}</p>
                  <p className="text-sm text-gray-600">{isEn ? `We'll get back to you at ${form.email} shortly.` : `Wir melden uns in Kürze unter ${form.email} bei dir.`}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-lg font-semibold text-[#1a1d2e]">{isEn ? "Start your request" : "Starte deine Anfrage"}</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="s-first" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "First name *" : "Vorname *"}</label>
                      <input id="s-first" required autoComplete="given-name" value={form.first} onChange={set("first")} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="s-last" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Last name *" : "Nachname *"}</label>
                      <input id="s-last" required autoComplete="family-name" value={form.last} onChange={set("last")} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="s-tel" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Phone *" : "Telefon *"}</label>
                      <input id="s-tel" type="tel" inputMode="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="s-mail" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Email *" : "E-Mail *"}</label>
                      <input id="s-mail" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={inputCls} />
                    </div>
                  </div>
                  <fieldset>
                    <legend className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Preferred language *" : "Bevorzugte Sprache *"}</legend>
                    <div className="flex flex-wrap gap-2">
                      {(isEn ? ["English", "Turkish", "German"] : ["Englisch", "Türkisch", "Deutsch"]).map((l) => {
                        const on = langs.includes(l);
                        return (
                          <label
                            key={l}
                            className={`h-11 px-4 rounded-xl border flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors ${on ? "border-[#e51a59] bg-[#fff5f8] text-[#e51a59]" : "border-gray-200 text-[#1a1d2e]"}`}
                          >
                            <input type="checkbox" className="w-4 h-4 accent-[#e51a59]" checked={on} onChange={() => setLangs(on ? langs.filter((x) => x !== l) : [...langs, l])} />
                            {l}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  <div>
                    <label htmlFor="s-msg" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Message *" : "Nachricht *"}</label>
                    <textarea id="s-msg" required rows={4} value={form.message} onChange={set("message")} className={`${inputCls} h-auto py-3`} />
                  </div>
                  <label className="flex gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
                    <input type="checkbox" required checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#e51a59] shrink-0" />
                    <span>
                      {isEn ? "By submitting this form you confirm the processing of your data and agree to the " : "Mit dem Absenden des Kontaktformulars bestätigen Sie die Verarbeitung Ihrer Daten und stimmen der "}
                      <Link to={isEn ? "/privacy-policy/" : "/datenschutz/"} className="text-[#e51a59] underline">
                        {isEn ? "privacy policy" : "Datenschutzerklärung"}
                      </Link>
                      {isEn ? ". *" : " zu. *"}
                    </span>
                  </label>
                  <button type="submit" className="w-full h-12 rounded-xl bg-[#e51a59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#c7154d] transition-colors">
                    {isEn ? "Send" : "Absenden"}
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ConsultationPage;
