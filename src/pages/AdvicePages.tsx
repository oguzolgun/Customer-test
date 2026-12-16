import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SeoHead, trackClaruswayEvent } from "../components/SeoHead";
import { Breadcrumb } from "../components/Breadcrumb";
import { FaqSection } from "../components/FaqSection";
import { ArrowRightIcon, CheckCircleIcon, ExternalLinkIcon, LockClosedIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon, StarIcon } from "../components/Icons";

// ============================================================================
// 1. KOSTENLOSE BERATUNG / ANMELDEFORMULAR  (DE /beratung/ · EN /application-form/)
// 2. SMART MATCHING TOOL  (DE /smart-matching-tool/ · EN /en/smart-matching-tool/)
//
// Page skeleton modelled on wrike.com/enterprise, in the Clarusway design system:
//   dark hero + image collage → sticky in-page nav → problem statement →
//   three pillars → tabbed feature switcher → stories/proof → trust cards →
//   interactive block (form) → stats → final CTA → FAQ
// ============================================================================

const FONT = { fontFamily: "'Inter', -apple-system, sans-serif", color: "#1a1d2e" };

const CONTACT = {
  email: "info@clarusway.de",
  phone: "+49 2131 7762749",
  phoneHref: "tel:+4921317762749",
  address: "Bataverstraße 84, 41462 Neuss",
};

const inputCls =
  "w-full bg-[#f6f7fb] border border-gray-200 rounded-xl px-4 h-12 text-base sm:text-sm text-[#1a1d2e] placeholder:text-gray-400 focus:outline-none focus:border-[#e51a59] focus:ring-4 focus:ring-[#e51a59]/10 transition";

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
  euro: ["M17 6.5A6.5 6.5 0 1 0 17 17.5", "M4 10h9", "M4 14h9"],
  video: ["M3 7h12v10H3z", "m15 11 6-4v10l-6-4"],
  chart: ["M4 20V10", "M10 20V4", "M16 20v-7", "M22 20H2"],
  list: ["M8 6h13", "M8 12h13", "M8 18h13", "M3 6h.01", "M3 12h.01", "M3 18h.01"],
  globe: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M3 12h18", "M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"],
  star: ["m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"],
};

function LineIcon({ d, className = "w-5 h-5" }: { d: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {d.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   Shared building blocks
   ------------------------------------------------------------------------ */

// Headline with one highlighted phrase in the brand accent
function Hl({ before, hl, after = "", dark = false }: { before: string; hl: string; after?: string; dark?: boolean }) {
  return (
    <>
      {before}
      <span className={dark ? "text-[#f472b6]" : "text-[#e51a59]"}>{hl}</span>
      {after}
    </>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <div className={`text-xs font-medium uppercase tracking-widest mb-3 ${dark ? "text-[#f472b6]" : "text-[#e51a59]"}`}>{children}</div>;
}

// Sticky in-page navigation under the main navbar (Wrike-style)
function SubNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const barRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onScroll = () => {
      let cur = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 170) cur = it.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);
  useEffect(() => {
    const bar = barRef.current;
    const el = bar?.querySelector(`[data-id="${active}"]`) as HTMLElement | null;
    if (bar && el) bar.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);
  return (
    <nav className="sticky top-[68px] sm:top-[74px] z-40 bg-white/95 backdrop-blur-md border-b border-gray-200" aria-label="Seitennavigation">
      <div ref={barRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {items.map((it) => (
          <a
            key={it.id}
            data-id={it.id}
            href={`#${it.id}`}
            className={`relative shrink-0 px-3 h-12 inline-flex items-center text-sm font-medium transition-colors ${active === it.id ? "text-[#e51a59]" : "text-gray-600 hover:text-[#1a1d2e]"}`}
          >
            {it.label}
            {active === it.id && <span className="absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-[#e51a59]" />}
          </a>
        ))}
      </div>
    </nav>
  );
}

type Tab = { key: string; icon: string[]; label: string; title: string; text: string; points?: string[]; link?: { to: string; label: string }; visual: React.ReactNode };

// Tabbed feature switcher: tabs on top, text left, visual right
function TabSwitcher({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center gap-2 mb-10">
        {tabs.map((tb, k) => (
          <button
            key={tb.key}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`inline-flex items-center gap-2 h-11 px-4 rounded-full border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2 ${
              k === i ? "bg-[#1a1d2e] border-[#1a1d2e] text-white" : "bg-white border-gray-200 text-[#1a1d2e] hover:border-[#e51a59]/50"
            }`}
          >
            <LineIcon d={tb.icon} className={`w-4 h-4 ${k === i ? "text-[#f472b6]" : "text-[#e51a59]"}`} />
            {tb.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={t.key} className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center" style={{ animation: "advFade .4s ease" }}>
        <div className="lg:col-span-5">
          <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] text-[#1a1d2e] leading-tight mb-4">{t.title}</h3>
          <p className="text-gray-600 leading-relaxed mb-5">{t.text}</p>
          {t.points && (
            <ul className="space-y-2.5 mb-6">
              {t.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] text-gray-700">
                  <CheckCircleIcon className="w-5 h-5 text-[#e51a59] shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          {t.link && (
            <Link to={t.link.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59] hover:underline">
              {t.link.label}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          )}
        </div>
        <div className="lg:col-span-7">{t.visual}</div>
      </div>
      <style>{`@keyframes advFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function BrowserFrame({ src, alt, label, eager = false }: { src: string; alt: string; label: string; eager?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-[0_24px_60px_rgba(26,29,46,0.14)]">
      <div className="flex items-center gap-1.5 px-4 h-9 bg-[#f6f7fb] border-b border-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-gray-400 truncate">{label}</span>
      </div>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="w-full h-auto block" />
    </div>
  );
}

function PhotoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_24px_60px_rgba(26,29,46,0.12)] bg-[#f6f7fb]">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
    </div>
  );
}

function FinalCta({ title, text, primary, secondary }: { title: React.ReactNode; text: string; primary: { label: string; onClick: () => void }; secondary?: { label: string; to: string } }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.1] mb-4">{title}</h2>
        <p className="text-gray-600 text-lg mb-8">{text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={primary.onClick} className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
            {primary.label}
            <ArrowRightIcon className="w-4 h-4" />
          </button>
          {secondary && (
            <Link to={secondary.to} className="inline-flex items-center h-12 px-6 rounded-xl border border-gray-300 text-sm font-semibold text-[#1a1d2e] hover:border-[#e51a59] hover:text-[#e51a59] transition-colors">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

const heroBg = { background: "radial-gradient(1100px 520px at 85% 10%, rgba(229,26,89,0.28) 0%, rgba(229,26,89,0) 60%), #1a1d2e" };

function Pillars({ items }: { items: { icon: string[]; t: string; d: string }[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((p) => (
        <div key={p.t} className="rounded-3xl bg-[#f6f7fb] p-7 sm:p-8">
          <span className="w-12 h-12 rounded-2xl bg-[#e51a59] text-white flex items-center justify-center mb-6">
            <LineIcon d={p.icon} />
          </span>
          <p className="text-xl font-semibold text-[#1a1d2e] mb-2">{p.t}</p>
          <p className="text-gray-600 leading-relaxed">{p.d}</p>
        </div>
      ))}
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-10`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#1a1d2e]">{title}</h2>
      {sub && <p className="text-gray-600 mt-3">{sub}</p>}
    </div>
  );
}

function TrustStrip({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-white/55">
        {items.map((it, i) => (
          <span key={i} className="inline-flex items-center gap-2">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContactLines({ dark = false }: { dark?: boolean }) {
  const ic = dark ? "text-[#f472b6]" : "text-[#e51a59]";
  return (
    <div className={`flex flex-col gap-2 text-sm ${dark ? "text-white/80" : "text-gray-600"}`}>
      <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:underline">
        <PhoneIcon className={`w-4 h-4 ${ic}`} />
        {CONTACT.phone}
      </a>
      <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:underline">
        <MailIcon className={`w-4 h-4 ${ic}`} />
        {CONTACT.email}
      </a>
      <span className="inline-flex items-center gap-2">
        <MapPinIcon className={`w-4 h-4 ${ic}`} />
        {CONTACT.address}
      </span>
    </div>
  );
}

/* ===========================================================================
   1. CONSULTATION / APPLICATION
   ======================================================================== */

type Situation = "arbeitsuchend" | "bedroht" | "beschaeftigt" | "gutschein" | "selbstzahler";

export function ConsultationPage() {
  const isEn = useLocation().pathname.startsWith("/application-form");
  const path = isEn ? "/application-form/" : "/beratung/";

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
  const [story, setStory] = useState(0);

  const scrollToForm = () => document.getElementById("foerder-check")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const nav = isEn
    ? [
        { id: "ueberblick", label: "Overview" },
        { id: "foerderwege", label: "Funding routes" },
        { id: "vorteile", label: "Benefits" },
        { id: "kurse", label: "Courses" },
        { id: "stimmen", label: "Reviews" },
        { id: "foerder-check", label: "Funding check" },
        { id: "faq", label: "FAQ" },
      ]
    : [
        { id: "ueberblick", label: "Überblick" },
        { id: "foerderwege", label: "Förderwege" },
        { id: "vorteile", label: "Vorteile" },
        { id: "kurse", label: "Kurse" },
        { id: "stimmen", label: "Bewertungen" },
        { id: "foerder-check", label: "Förder-Check" },
        { id: "faq", label: "FAQ" },
      ];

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !privacy) return;
    trackClaruswayEvent("beratung_angefragt", { course, funding: situation, consult_lang: consultLang, lang: isEn ? "en" : "de" });
    setSubmitted(true);
  };

  const breadcrumbs = [{ label: isEn ? "Free consultation" : "Kostenlose Beratung" }];

  const pillars = isEn
    ? [
        { icon: ICON.euro, t: "Free for you", d: "AZAV-certified courses, 100 % funded via Bildungsgutschein, AVGS or QCG – nothing to pay back." },
        { icon: ICON.users, t: "Live & personal", d: "Live classes Monday to Friday in small groups of max. 15, with daily 1-on-1 mentoring." },
        { icon: ICON.briefcase, t: "Until you're hired", d: "CV, LinkedIn and interview training – our career management stays with you." },
      ]
    : [
        { icon: ICON.euro, t: "Kostenlos für dich", d: "AZAV-zertifizierte Kurse, 100 % gefördert über Bildungsgutschein, AVGS oder QCG – ohne Rückzahlung." },
        { icon: ICON.users, t: "Live & persönlich", d: "Live-Unterricht Montag bis Freitag in kleinen Gruppen mit max. 15 Teilnehmenden und täglichem 1-zu-1-Mentoring." },
        { icon: ICON.briefcase, t: "Bis zur Anstellung", d: "Lebenslauf, LinkedIn und Interviewtraining – unser Karriere-Management bleibt an deiner Seite." },
      ];

  const fundingTabs: Tab[] = [
    {
      key: "bgs",
      icon: ICON.euro,
      label: "Bildungsgutschein",
      title: isEn ? "Bildungsgutschein: the full training, 100 % funded" : "Bildungsgutschein: die komplette Weiterbildung, 100 % gefördert",
      text: isEn
        ? "For job seekers, unemployed people and anyone at risk of unemployment. The Agentur für Arbeit or Jobcenter covers the full course fees (§ 81 SGB III)."
        : "Für Arbeitsuchende, Arbeitslose und von Arbeitslosigkeit Bedrohte. Agentur für Arbeit oder Jobcenter übernehmen die kompletten Lehrgangskosten (§ 81 SGB III).",
      points: isEn ? ["Personal contribution: €0", "Official course offer within 24 hours", "Support with your application"] : ["Eigenanteil: 0 €", "Offizielles Maßnahmeangebot in 24 Stunden", "Begleitung bei der Antragstellung"],
      link: { to: "/bildungsgutschein/", label: isEn ? "More about the Bildungsgutschein" : "Mehr zum Bildungsgutschein" },
      visual: <PhotoCard src="/images/bildungsgutschein/bildungsgutschein-bewilligung-erleichterung.webp" alt={isEn ? "Relief after the education voucher is approved" : "Erleichterung nach Bewilligung des Bildungsgutscheins"} />,
    },
    {
      key: "avgs",
      icon: ICON.compass,
      label: "AVGS",
      title: isEn ? "AVGS: orientation and coaching first" : "AVGS: erst Orientierung und Coaching",
      text: isEn
        ? "The activation and placement voucher (§ 45 SGB III) covers our 5-week IT Orientation Course and individual coaching – without using up your later Bildungsgutschein."
        : "Der Aktivierungs- und Vermittlungsgutschein (§ 45 SGB III) ermöglicht den 5-wöchigen IT-Orientierungskurs und individuelles Coaching – ohne deinen späteren Bildungsgutschein zu verbrauchen.",
      points: isEn ? ["5 weeks · 100 % live", "Try all five IT fields", "Personal recommendation for your advisor"] : ["5 Wochen · 100 % live", "Alle fünf IT-Bereiche ausprobieren", "Persönliche Empfehlung für deinen Termin"],
      link: { to: "/avgs/", label: isEn ? "More about the AVGS" : "Mehr zum AVGS" },
      visual: <PhotoCard src="/images/avgs/karriere-coaching-videocall-avgs-gutschein.webp" alt={isEn ? "Career coaching video call with an AVGS voucher" : "Karriere-Coaching per Videocall mit AVGS-Gutschein"} />,
    },
    {
      key: "qcg",
      icon: ICON.briefcase,
      label: "QCG",
      title: isEn ? "QCG: training while you're employed" : "QCG: Weiterbildung im Job",
      text: isEn
        ? "With the Qualifizierungschancengesetz (§ 82 SGB III), employers receive up to 100 % of course costs and up to 75 % wage subsidy for employees facing digital change."
        : "Mit dem Qualifizierungschancengesetz (§ 82 SGB III) erhalten Arbeitgeber bis zu 100 % Zuschuss zu den Lehrgangskosten und bis zu 75 % Arbeitsentgeltzuschuss für Mitarbeitende im digitalen Wandel.",
      points: isEn ? ["Keep your job while training", "Funding goes via your employer", "We advise your company"] : ["Job behalten, während du lernst", "Förderung läuft über den Arbeitgeber", "Wir beraten auch dein Unternehmen"],
      link: { to: "/qualifizierungschancengesetz/", label: isEn ? "More about the QCG" : "Mehr zum QCG" },
      visual: <PhotoCard src="/images/qualifizierungschancengesetz/teamleiter-praesentiert-qualifizierungsprogramm.webp" alt={isEn ? "Team lead presenting an employee training programme" : "Teamleiter präsentiert ein Qualifizierungsprogramm"} />,
    },
    {
      key: "self",
      icon: ICON.chart,
      label: isEn ? "Self-payer" : "Selbstzahler",
      title: isEn ? "Paying yourself? We'll find a plan" : "Selbst zahlen? Wir finden einen Plan",
      text: isEn
        ? "If public funding isn't an option, we'll explain the fees and instalment options in your consultation."
        : "Wenn eine staatliche Förderung nicht infrage kommt, erklären wir dir Kursgebühren und Ratenzahlung im Beratungsgespräch.",
      link: { to: isEn ? "/financing-and-tuition/" : "/finanzierung/", label: isEn ? "All financing options" : "Alle Finanzierungswege" },
      visual: <PhotoCard src="/images/it-kurse/teilnehmer-lernen-gemeinsam-projektteam.webp" alt={isEn ? "Learners working together in a project team" : "Teilnehmende lernen gemeinsam im Projektteam"} />,
    },
  ];

  const benefits = isEn
    ? [
        { icon: ICON.clock, t: "Full-time live classes", d: "Monday to Friday, 09:00–16:45 CET – real instructors, no pre-recorded videos." },
        { icon: ICON.users, t: "Max. 15 per class", d: "Better learning in small groups, with daily 1-on-1 mentoring." },
        { icon: ICON.mentor, t: "Unique mentoring system", d: "Fixed mentors and teaching assistants for exercises, code reviews and questions." },
        { icon: ICON.briefcase, t: "Career Management Service", d: "CV, LinkedIn, interview training and support until you're hired." },
        { icon: ICON.lms, t: "Learning Management System", d: "All lessons, materials and projects in one place." },
        { icon: ICON.lang, t: "German & English", d: "Choose the language you learn best in." },
      ]
    : [
        { icon: ICON.clock, t: "Live-Unterricht in Vollzeit", d: "Montag bis Freitag, 09:00–16:45 Uhr – echte Dozenten, keine vorproduzierten Videos." },
        { icon: ICON.users, t: "Max. 15 pro Klasse", d: "Besseres Lernen in kleinen Gruppen, mit täglichem 1-zu-1-Mentoring." },
        { icon: ICON.mentor, t: "Einzigartiges Mentoring-System", d: "Feste Mentoren und Teaching Assistants für Übungen, Code Reviews und Fragen." },
        { icon: ICON.briefcase, t: "Karriere-Management-Service", d: "Lebenslauf, LinkedIn, Interviewtraining und Begleitung bis zur Anstellung." },
        { icon: ICON.lms, t: "Lernmanagementsystem (LMS)", d: "Alle Lektionen, Materialien und Projekte an einem Ort." },
        { icon: ICON.lang, t: "Deutsch & Englisch", d: "Lerne in der Sprache, in der du dich am wohlsten fühlst." },
      ];

  const programmes = isEn
    ? [
        { icon: ICON.ai, t: "AI Engineering", m: "33 weeks · or 7–20 weeks modular", to: "/it-courses/ai-engineering/" },
        { icon: ICON.cloud, t: "Cloud & DevOps", m: "3–10 months · 5 combinations", to: "/it-courses/devops-aws/" },
        { icon: ICON.cyber, t: "Cyber Security", m: "4 modules · direct entry possible", to: "/it-courses/cyber-security/" },
        { icon: ICON.code, t: "Full Stack Development", m: "3–11 months · 4 modules", to: "/it-courses/full-stack-developer/" },
        { icon: ICON.test, t: "Software Testing (SDET)", m: "Full-time programme", to: "/it-courses/software-development-engineer-in-test/" },
        { icon: ICON.compass, t: "IT Orientation Course", m: "5 weeks · AVGS", to: "/it-orientation-course/" },
      ]
    : [
        { icon: ICON.ai, t: "AI Engineering", m: "33 Wochen · oder 7–20 Wo. modular", to: "/it-kurse/ai-engineer-weiterbildung/" },
        { icon: ICON.cloud, t: "Cloud & DevOps", m: "3–10 Monate · 5 Kombinationen", to: "/it-kurse/aws-devops-weiterbildung/" },
        { icon: ICON.cyber, t: "Cyber Security", m: "4 Module · Direkteinstieg möglich", to: "/it-kurse/cyber-security-weiterbildung/" },
        { icon: ICON.code, t: "Full Stack Entwicklung", m: "3–11 Monate · 4 Module", to: "/it-kurse/full-stack-entwickler-weiterbildung/" },
        { icon: ICON.test, t: "Software Testing (SDET)", m: "Vollzeit-Programm", to: "/it-kurse/sdet-weiterbildung/" },
        { icon: ICON.compass, t: "IT-Orientierungskurs", m: "5 Wochen · AVGS", to: "/it-orientierungskurs/" },
      ];

  // Quotes from the former clarusway.de application page
  const reviews = [
    {
      name: "Iden W.",
      platform: "Google",
      url: "",
      hl: isEn ? "innovative teaching model" : "innovatives Lehrmodell",
      quote: isEn
        ? "Clarusway has an innovative teaching model. The phases before, during and after class make sure you learn. There's no way to miss the curriculum."
        : "Clarusway hat ein innovatives Lehrmodell. Die Phasen vor, während und nach dem Unterricht sorgen dafür, dass du lernst. Es gibt keinen Weg, das Curriculum zu verpassen.",
    },
    {
      name: "Jason Rain",
      platform: "Course Report",
      url: "https://www.coursereport.com/schools/clarusway",
      hl: isEn ? "teaches with passion" : "mit Begeisterung lehrt",
      quote: isEn
        ? "It makes me very happy to be at such a great institution at a turning point in my life. A team that teaches with passion – thank you to everyone!"
        : "Es macht mich sehr glücklich, an einem Wendepunkt meines Lebens in einer so großartigen Institution zu sein. Ein Team, das mit Begeisterung lehrt – vielen Dank an alle!",
    },
    {
      name: "David Moses",
      platform: "SwitchUp",
      url: "https://www.switchup.org/bootcamps/clarusway",
      hl: isEn ? "the mentoring is an excellent process" : "das Mentoring ist ein hervorragender Prozess",
      quote: isEn
        ? "I started learning software development at Clarusway about two months ago. It's a lot of fun, and the mentoring is an excellent process."
        : "Ich habe vor etwa 2 Monaten mit der Softwareentwicklung bei Clarusway begonnen. Es macht sehr viel Spaß, und das Mentoring ist ein hervorragender Prozess.",
    },
    {
      name: "Betul Kucuk",
      platform: "Trustpilot",
      url: "",
      hl: isEn ? "changed my whole perspective" : "gesamte Perspektive",
      quote: isEn
        ? "Clarusway is the bootcamp that changed my whole perspective on IT. I had no prior IT knowledge, and the whole team did everything for us."
        : "Clarusway ist das Bootcamp, das meine gesamte Perspektive auf den IT-Bereich verändert hat. Ich hatte keine Vorkenntnisse, und das ganze Team hat alles für uns getan.",
    },
  ];
  const rv = reviews[story];
  const hlAt = rv.quote.indexOf(rv.hl);
  const qa = hlAt >= 0 ? rv.quote.slice(0, hlAt) : rv.quote;
  const qb = hlAt >= 0 ? rv.quote.slice(hlAt + rv.hl.length) : "";

  const trust = isEn
    ? [
        { icon: ICON.mentor, t: "Personal advice", d: "Up to one hour 1-on-1 via Zoom – in German or English, with a follow-up within 24 hours." },
        { icon: ICON.cyber, t: "Certified & secure", d: "AZAV-certified provider, listed on KURSNET. Your data is processed in line with the GDPR." },
        { icon: ICON.star, t: "Recommended by learners", d: "Rated 4.9/5 on Google & Career Karma by our graduates." },
      ]
    : [
        { icon: ICON.mentor, t: "Persönliche Beratung", d: "Bis zu einer Stunde 1:1 via Zoom – auf Deutsch oder Englisch, mit Rückmeldung innerhalb von 24 Stunden." },
        { icon: ICON.cyber, t: "Zertifiziert & sicher", d: "AZAV-zertifizierter Bildungsträger, gelistet bei KURSNET. Deine Daten werden DSGVO-konform verarbeitet." },
        { icon: ICON.star, t: "Von Teilnehmenden empfohlen", d: "Mit 4,9/5 auf Google & Career Karma von unseren Absolventen bewertet." },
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

      {/* HERO (dark, image collage) */}
      <section style={heroBg} className="text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#f9c4d6] text-xs font-medium px-3.5 py-1.5 rounded-full mb-5 border border-white/10">
              <ShieldCheckIcon className="w-4 h-4" />
              {isEn ? "Free with an education voucher" : "Kostenlos mit dem Bildungsgutschein"}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.02] mb-5">
              {isEn ? <Hl before="Your IT career. " hl="Started for free." dark /> : <Hl before="Deine IT-Karriere. " hl="Kostenlos gestartet." dark />}
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
              {isEn
                ? "Join the Clarusway family through the Agentur für Arbeit or the Jobcenter. Check in three steps whether you qualify – we'll do the rest with you."
                : "Tritt der Clarusway-Familie über die Agentur für Arbeit oder das Jobcenter bei. Prüfe in drei Schritten, ob du dich qualifizierst – den Rest erledigen wir mit dir."}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
                {isEn ? "Start funding check" : "Förder-Check starten"}
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <a href="#foerderwege" className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
                <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center">
                  <LineIcon d={ICON.compass} className="w-4 h-4" />
                </span>
                {isEn ? "Funding routes at a glance" : "Förderwege im Überblick"}
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 relative h-[340px] sm:h-[420px]">
            <div className="absolute left-0 top-6 w-[58%] h-[72%] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={isEn ? "/images/bildungsgutschein/job-seeker-counselling-appointment-education-voucher.webp" : "/images/bildungsgutschein/beratungsgespraech-agentur-fuer-arbeit-bildungsgutschein.webp"}
                alt={isEn ? "Counselling appointment about the education voucher" : "Beratungsgespräch zum Bildungsgutschein"}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-0 top-0 w-[40%] h-[46%] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img src="/images/home/it-training-learning-with-mentors.webp" alt={isEn ? "Learning with mentors" : "Lernen mit Mentoren"} loading="eager" className="w-full h-full object-cover" />
            </div>
            <div className="absolute right-0 bottom-0 w-[40%] h-[46%] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img src="/images/home/live-online-it-training-hands-on.webp" alt={isEn ? "Hands-on live online training" : "Praxisnaher Live-Online-Unterricht"} loading="eager" className="w-full h-full object-cover" />
            </div>
            <div className="absolute left-[6%] bottom-0 rounded-2xl bg-white text-[#1a1d2e] px-4 py-3 shadow-xl flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center">
                <CheckCircleIcon className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] text-gray-500">{isEn ? "Personal contribution" : "Eigenanteil"}</span>
                <span className="block text-sm font-semibold">{isEn ? "€0 · 100 % funded" : "0 € · 100 % gefördert"}</span>
              </span>
            </div>
          </div>
        </div>
        <TrustStrip
          items={[
            <>
              <StarIcon className="w-3.5 h-3.5 text-[#f472b6]" />
              {isEn ? "4.9/5 Google & Career Karma" : "4,9/5 Google & Career Karma"}
            </>,
            isEn ? "AZAV-certified" : "AZAV-zertifiziert",
            "KURSNET",
            isEn ? "Max. 15 per class" : "Max. 15 pro Klasse",
          ]}
        />
      </section>

      <SubNav items={nav} />

      {/* PROBLEM STATEMENT + PILLARS */}
      <section id="ueberblick" className="scroll-mt-32 pt-16 sm:pt-24 pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.1] mb-5">
            {isEn ? <Hl before="IT needs people. " hl="Funding makes it possible." /> : <Hl before="Die IT sucht Fachkräfte. " hl="Die Förderung macht's möglich." />}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {isEn
              ? "Our courses are officially certified (AZAV) and can be funded by the Agentur für Arbeit or the Jobcenter – they cover all costs and you don't pay anything back. Certain requirements apply; we check them with you in advance."
              : "Unsere Kurse sind offiziell zertifiziert (AZAV) und können über die Agentur für Arbeit oder das Jobcenter finanziert werden – sie übernehmen alle Kosten, und du musst nichts zurückzahlen. Dafür gelten bestimmte Voraussetzungen, die wir vorab mit dir prüfen."}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Pillars items={pillars} />
        </div>
      </section>

      {/* FUNDING ROUTES — tabbed switcher */}
      <section id="foerderwege" className="scroll-mt-32 py-16 sm:py-20 bg-[#fff8f9] border-y border-[#fde8ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={isEn ? "Funding routes" : "Förderwege"} title={isEn ? <Hl before="Four routes. " hl="One goal." /> : <Hl before="Vier Wege. " hl="Ein Ziel." />} />
          <TabSwitcher tabs={fundingTabs} />
        </div>
      </section>

      {/* BENEFITS */}
      <section id="vorteile" className="scroll-mt-32 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>{isEn ? "Why Clarusway" : "Warum Clarusway"}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#1a1d2e] mb-4">{isEn ? <Hl before="Learn better – " hl="together." /> : <Hl before="Besser lernen – " hl="gemeinsam." />}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{isEn ? "Everything you need to switch to IT successfully – from the first lesson to your new job." : "Alles, was du für einen erfolgreichen Wechsel in die IT brauchst – von der ersten Lektion bis zum neuen Job."}</p>
            <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#1a1d2e] text-white text-sm font-semibold hover:bg-black transition-colors">
              {isEn ? "Check for free" : "Kostenlos überprüfen"}
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {benefits.map((b) => (
              <div key={b.t} className="flex gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center">
                  <LineIcon d={b.icon} />
                </span>
                <div>
                  <p className="font-semibold text-[#1a1d2e] mb-1">{b.t}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{b.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="kurse" className="scroll-mt-32 py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={isEn ? "Programmes" : "Programme"} title={isEn ? <Hl before="Our " hl="courses" /> : <Hl before="Unsere " hl="Kurse" />} sub={isEn ? "All live, AZAV-certified and fully fundable." : "Alle live, AZAV-zertifiziert und voll förderfähig."} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {programmes.map((p) => (
              <Link key={p.to} to={p.to} className="group flex items-center gap-4 rounded-2xl bg-white border border-gray-200/80 p-5 hover:border-[#e51a59]/40 hover:shadow-[0_14px_34px_rgba(26,29,46,0.08)] transition-all">
                <span className="w-12 h-12 shrink-0 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center group-hover:bg-[#e51a59] group-hover:text-white transition-colors">
                  <LineIcon d={p.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[#1a1d2e] group-hover:text-[#e51a59] transition-colors">{p.t}</span>
                  <span className="block text-xs text-gray-500">{p.m}</span>
                </span>
                <ArrowRightIcon className="w-4 h-4 text-gray-300 group-hover:text-[#e51a59] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS — story switcher */}
      <section id="stimmen" className="scroll-mt-32 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={isEn ? "Reviews" : "Bewertungen"} title={isEn ? <Hl before="See how our learners " hl="restart" /> : <Hl before="So starten unsere Teilnehmenden " hl="neu durch" />} />
          <div className="rounded-3xl bg-[#1a1d2e] text-white overflow-hidden">
            <div role="tablist" className="grid grid-cols-2 md:grid-cols-4 border-b border-white/10">
              {reviews.map((r, k) => (
                <button
                  key={r.name}
                  role="tab"
                  aria-selected={k === story}
                  onClick={() => setStory(k)}
                  className={`h-16 px-4 text-sm font-semibold transition-colors border-b-2 ${k === story ? "border-[#e51a59] text-white bg-white/5" : "border-transparent text-white/50 hover:text-white/80"}`}
                >
                  {r.platform}
                </button>
              ))}
            </div>
            <div key={story} className="grid lg:grid-cols-12 gap-8 p-7 sm:p-12" style={{ animation: "advFade .4s ease" }}>
              <div className="lg:col-span-4 flex lg:flex-col gap-8">
                <div>
                  <p className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f472b6] leading-none mb-2">{isEn ? "4.9/5" : "4,9/5"}</p>
                  <p className="text-sm text-white/60">Google & Career Karma</p>
                </div>
                <div>
                  <p className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f472b6] leading-none mb-2">max. 15</p>
                  <p className="text-sm text-white/60">{isEn ? "learners per class" : "Teilnehmende pro Klasse"}</p>
                </div>
              </div>
              <figure className="lg:col-span-8">
                <div className="flex text-[#f472b6] mb-5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="w-5 h-5" />
                  ))}
                </div>
                <blockquote className="text-xl sm:text-2xl leading-relaxed font-medium tracking-[-0.01em] mb-6">
                  „{qa}
                  {hlAt >= 0 && <span className="text-[#f472b6]">{rv.hl}</span>}
                  {qb}“
                </blockquote>
                <figcaption className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                  <span className="font-semibold text-white">{rv.name}</span>
                  {rv.url ? (
                    <a href={rv.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#f472b6] hover:underline">
                      {isEn ? `Read on ${rv.platform}` : `Auf ${rv.platform} lesen`}
                      <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span>{rv.platform}</span>
                  )}
                  <Link to={isEn ? "/success-stories/" : "/erfolgsgeschichten/"} className="inline-flex items-center gap-1 hover:text-white">
                    {isEn ? "All success stories" : "Alle Erfolgsgeschichten"}
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST CARDS */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={isEn ? <Hl before="Your partner for " hl="advice, funding" after=" and career" /> : <Hl before="Dein Partner für " hl="Beratung, Förderung" after=" und Karriere" />} />
          <div className="grid md:grid-cols-3 gap-6">
            {trust.map((t) => (
              <div key={t.t} className="rounded-3xl border border-gray-200/80 p-7">
                <span className="w-12 h-12 rounded-2xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mb-5">
                  <LineIcon d={t.icon} />
                </span>
                <p className="text-lg font-semibold text-[#1a1d2e] mb-2">{t.t}</p>
                <p className="text-gray-600 leading-relaxed text-[15px]">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE: FUNDING CHECK */}
      <section id="foerder-check" className="scroll-mt-32 py-16 sm:py-24" style={heroBg}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 text-white">
            <Eyebrow dark>{isEn ? "Funding check" : "Förder-Check"}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.08] mb-5">
              {isEn ? <Hl before="Check your funding " hl="in one minute" dark /> : <Hl before="Prüfe deine Förderung " hl="in einer Minute" dark />}
            </h2>
            <p className="text-white/70 leading-relaxed mb-8">
              {isEn
                ? "Answer three short questions. You'll see your likely funding route right away, and an advisor will contact you within 24 hours."
                : "Beantworte drei kurze Fragen. Du siehst sofort deinen voraussichtlichen Förderweg, und unsere Studienberatung meldet sich innerhalb von 24 Stunden."}
            </p>
            <ul className="space-y-3 mb-10">
              {(isEn ? ["100 % free & non-binding", "Official course offer within 24 hours", "Advice in German or English"] : ["100 % kostenlos & unverbindlich", "Maßnahmeangebot innerhalb von 24 Stunden", "Beratung auf Deutsch oder Englisch"]).map((t) => (
                <li key={t} className="flex gap-3 text-white/85">
                  <CheckCircleIcon className="w-5 h-5 text-[#f472b6] shrink-0 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/40 mb-3">{isEn ? "Prefer to talk directly?" : "Lieber direkt sprechen?"}</p>
              <ContactLines dark />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.35)] overflow-hidden">
              {submitted ? (
                <div className="p-7 sm:p-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#fde8ef] text-[#e51a59] flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-7 h-7" />
                  </div>
                  <p className="text-2xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">{isEn ? `Thank you, ${firstName}!` : `Danke, ${firstName}!`}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {isEn ? `A Clarusway advisor will contact you at ${email} within 24 hours to book your consultation.` : `Unsere Studienberatung meldet sich innerhalb von 24 Stunden unter ${email} bei dir, um deinen Termin zu vereinbaren.`}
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
                  <div className="px-6 sm:px-9 pt-7 sm:pt-9">
                    <ol className="grid grid-cols-3 gap-2 mb-7" aria-label={isEn ? "Progress" : "Fortschritt"}>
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
                  <form onSubmit={handleSubmit} className="px-6 sm:px-9 pb-7 sm:pb-9">
                    {step === 0 && (
                      <fieldset>
                        <legend className="text-base font-semibold text-[#1a1d2e] mb-4">{isEn ? "What describes your situation best?" : "Was beschreibt deine Situation am besten?"}</legend>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {situations.map((s) => {
                            const on = situation === s.key;
                            return (
                              <label key={s.key} className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${s.key === "selbstzahler" ? "sm:col-span-2" : ""} ${on ? "border-[#e51a59] bg-[#fff5f8]" : "border-gray-200 hover:border-[#e51a59]/40"}`}>
                                <input type="radio" name="situation" value={s.key} checked={on} onChange={() => setSituation(s.key)} className="sr-only" />
                                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${on ? "border-[#e51a59]" : "border-gray-300"}`}>{on && <span className="w-2.5 h-2.5 rounded-full bg-[#e51a59]" />}</span>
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
                        <legend className="text-base font-semibold text-[#1a1d2e] mb-4">{isEn ? "Which field interests you?" : "Welcher Bereich interessiert dich?"}</legend>
                        <div className="grid grid-cols-2 gap-2.5">
                          {courses.map((c) => {
                            const on = course === c.key;
                            return (
                              <label key={c.key} className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 cursor-pointer transition-colors ${c.key === "it-orientation" ? "col-span-2" : ""} ${on ? "border-[#e51a59] bg-[#fff5f8]" : "border-gray-200 hover:border-[#e51a59]/40"}`}>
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
                              <label key={o.k} className={`flex-1 h-11 rounded-xl border flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${consultLang === o.k ? "border-[#e51a59] bg-[#fff5f8] text-[#e51a59]" : "border-gray-200 text-[#1a1d2e]"}`}>
                                <input type="radio" name="consultLang" className="sr-only" checked={consultLang === o.k} onChange={() => setConsultLang(o.k)} />
                                {o.l}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                        <div>
                          <label htmlFor="b-msg" className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{isEn ? "Message (optional)" : "Nachricht (optional)"}</label>
                          <textarea id="b-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={isEn ? "E.g. your appointment date at the Agentur für Arbeit" : "Z. B. dein Termin bei der Agentur für Arbeit"} className={`${inputCls} h-auto py-3`} />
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
                    <div className="flex items-center gap-3 mt-7">
                      {step > 0 && (
                        <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-5 rounded-xl border border-gray-200 text-sm font-semibold text-[#1a1d2e] hover:border-gray-300">
                          {isEn ? "Back" : "Zurück"}
                        </button>
                      )}
                      {step < 2 ? (
                        <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className="flex-1 h-12 rounded-xl bg-[#e51a59] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#c7154d] transition-colors">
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

      {/* STATS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={isEn ? <Hl before="Clarusway " hl="in numbers" /> : <Hl before="Clarusway " hl="in Zahlen" />} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {(isEn
              ? [
                  { v: "100 %", l: "funding with a Bildungsgutschein" },
                  { v: "24 h", l: "until your official course offer" },
                  { v: "max. 15", l: "learners per class" },
                  { v: "4.9/5", l: "on Google & Career Karma" },
                ]
              : [
                  { v: "100 %", l: "Förderung mit Bildungsgutschein" },
                  { v: "24 Std.", l: "bis zum offiziellen Maßnahmeangebot" },
                  { v: "max. 15", l: "Teilnehmende pro Klasse" },
                  { v: "4,9/5", l: "auf Google & Career Karma" },
                ]
            ).map((s) => (
              <div key={s.l} className="rounded-3xl bg-[#f6f7fb] p-6 sm:p-8 text-center">
                <p className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#e51a59] leading-none mb-3">{s.v}</p>
                <p className="text-sm text-gray-600">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title={isEn ? <Hl before="Ready for your " hl="new career?" /> : <Hl before="Bereit für deine " hl="neue Karriere?" />}
        text={isEn ? "Sign up today – we look forward to supporting you on your way." : "Melde dich noch heute an – wir freuen uns darauf, dich auf deinem Weg zu begleiten."}
        primary={{ label: isEn ? "Start funding check" : "Förder-Check starten", onClick: scrollToForm }}
        secondary={{ label: isEn ? "Upcoming info events" : "Info-Veranstaltungen", to: "/events/" }}
      />

      <div id="faq" className="scroll-mt-32">
        <FaqSection title={isEn ? "Frequently asked questions" : "Häufige Fragen"} items={faqs} consultPath={path} consultText={isEn ? "Free consultation" : "Kostenlose Beratung"} trackingSource="consultation_faq" />
      </div>
    </div>
  );
}

/* ===========================================================================
   2. SMART MATCHING TOOL
   ======================================================================== */

const SMT_IMG = "/images/smart-matching-tool/";

function EuFlag() {
  return (
    <span className="w-11 h-8 shrink-0 rounded bg-[#003399] flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="w-6 h-6">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <circle key={i} cx={12 + Math.cos(a) * 7} cy={12 + Math.sin(a) * 7} r="1.1" fill="#ffcc00" />;
        })}
      </svg>
    </span>
  );
}

export function SmartMatchingToolPage() {
  const isEn = useLocation().pathname.startsWith("/en/");
  const path = isEn ? "/en/smart-matching-tool/" : "/smart-matching-tool/";

  const [form, setForm] = useState({ first: "", last: "", phone: "", email: "", message: isEn ? 'I am interested in the "Smart Matching Tool".' : "Ich interessiere mich für das „Smart Matching Tool“." });
  const [langs, setLangs] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const scrollToForm = () => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const shot = useMemo(
    () => ({
      dash: { src: `${SMT_IMG}smt-dashboard-karte-statistik.webp`, alt: isEn ? "Smart Matching Tool dashboard with map and statistics" : "Smart Matching Tool Dashboard mit Karte und Statistiken" },
      mentee: { src: `${SMT_IMG}smt-mentee-liste.webp`, alt: isEn ? "Mentee list in the Smart Matching Tool" : "Mentee-Liste im Smart Matching Tool" },
      mentor: { src: `${SMT_IMG}smt-mentor-liste.webp`, alt: isEn ? "Mentor list in the Smart Matching Tool" : "Mentor-Liste im Smart Matching Tool" },
    }),
    [isEn]
  );

  const nav = isEn
    ? [
        { id: "ueberblick", label: "Overview" },
        { id: "loesung", label: "Solution" },
        { id: "funktionen", label: "Features" },
        { id: "ki", label: "AI lifecycle" },
        { id: "sicherheit", label: "Security" },
        { id: "wirkung", label: "Impact" },
        { id: "demo", label: "Demo" },
      ]
    : [
        { id: "ueberblick", label: "Überblick" },
        { id: "loesung", label: "Lösung" },
        { id: "funktionen", label: "Funktionen" },
        { id: "ki", label: "KI-Lebenszyklus" },
        { id: "sicherheit", label: "Sicherheit" },
        { id: "wirkung", label: "Wirkung" },
        { id: "demo", label: "Demo" },
      ];

  const pipeline = isEn ? ["Data analysis", "ML prediction", "ML ranking", "Perfect match"] : ["Datenanalyse", "ML-Vorhersage", "ML-Ranking", "Perfekte Übereinstimmung"];

  const pillars = isEn
    ? [
        { icon: ICON.clock, t: "Save hours", d: "Matching suggestions instead of manually comparing lists." },
        { icon: ICON.briefcase, t: "Save resources", d: "Coordinators focus on people, not on spreadsheets." },
        { icon: ICON.users, t: "Perfect match", d: "Mentors and newcomers brought together on academically developed criteria." },
      ]
    : [
        { icon: ICON.clock, t: "Stunden sparen", d: "Matching-Vorschläge statt Listen manuell abzugleichen." },
        { icon: ICON.briefcase, t: "Ressourcen sparen", d: "Koordinatorinnen und Koordinatoren kümmern sich um Menschen, nicht um Tabellen." },
        { icon: ICON.users, t: "Perfekte Übereinstimmung", d: "Mentoren und Neuankömmlinge nach akademisch entwickelten Kriterien zusammengebracht." },
      ];

  const featureTabs: Tab[] = [
    {
      key: "dash",
      icon: ICON.chart,
      label: "Dashboard",
      title: isEn ? "Everything at a glance" : "Alles auf einen Blick",
      text: isEn ? "The dashboard shows mentors and mentees on a map together with key statistics – so coordinators always know where support is needed." : "Das Dashboard zeigt Mentoren und Mentees auf einer Karte zusammen mit den wichtigsten Statistiken – so wissen Koordinatoren immer, wo Unterstützung gebraucht wird.",
      visual: <BrowserFrame src={shot.dash.src} alt={shot.dash.alt} label="Smart Matching Tool · Dashboard" />,
    },
    {
      key: "mentee",
      icon: ICON.list,
      label: "Mentees",
      title: isEn ? "Manage newcomers" : "Neuankömmlinge verwalten",
      text: isEn ? "All mentees in one searchable list – with the information the matching needs." : "Alle Mentees in einer durchsuchbaren Liste – mit den Informationen, die das Matching braucht.",
      visual: <BrowserFrame src={shot.mentee.src} alt={shot.mentee.alt} label="Smart Matching Tool · Mentees" />,
    },
    {
      key: "mentor",
      icon: ICON.mentor,
      label: isEn ? "Mentors" : "Mentoren",
      title: isEn ? "Organise volunteer mentors" : "Freiwillige Mentoren organisieren",
      text: isEn ? "Keep track of every volunteer mentor and see who is available for a new match." : "Behalte alle freiwilligen Mentoren im Blick und sieh, wer für ein neues Matching verfügbar ist.",
      visual: <BrowserFrame src={shot.mentor.src} alt={shot.mentor.alt} label={isEn ? "Smart Matching Tool · Mentors" : "Smart Matching Tool · Mentoren"} />,
    },
    {
      key: "match",
      icon: ICON.ai,
      label: isEn ? "AI matching" : "KI-Matching",
      title: isEn ? "From data to the perfect match" : "Von Daten zum perfekten Match",
      text: isEn ? "Machine learning analyses the data, predicts suitable pairs and ranks them – the result is a match suggestion for coordinators." : "Machine Learning analysiert die Daten, sagt passende Paare voraus und bringt sie in eine Rangfolge – das Ergebnis ist ein Matching-Vorschlag für die Koordination.",
      visual: (
        <div className="rounded-3xl bg-[#1a1d2e] p-7 sm:p-10">
          <ol className="grid sm:grid-cols-4 gap-6 sm:gap-3">
            {pipeline.map((p, i) => (
              <li key={p} className="relative flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3">
                {i < pipeline.length - 1 && <span aria-hidden="true" className="hidden sm:block absolute top-7 left-[calc(50%+32px)] right-[calc(-50%+32px)] h-[2px] bg-gradient-to-r from-[#f472b6] to-[#f472b6]/20" />}
                <span className={`relative w-14 h-14 rounded-full flex items-center justify-center text-base font-semibold shrink-0 ${i === pipeline.length - 1 ? "bg-[#e51a59] text-white" : "bg-white/10 text-white border border-white/15"}`}>
                  {i === pipeline.length - 1 ? <CheckCircleIcon className="w-6 h-6" /> : i + 1}
                </span>
                <span className="text-sm font-semibold text-white">{p}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-2xl bg-white p-5 flex items-center gap-3">
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#1a1d2e] text-white flex items-center justify-center">
              <LineIcon d={ICON.mentor} />
            </span>
            <span className="flex-1 h-[2px] bg-gradient-to-r from-[#1a1d2e] via-[#e51a59] to-[#e51a59] relative">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 h-7 rounded-full bg-white border-2 border-[#e51a59] text-[11px] font-semibold text-[#e51a59] inline-flex items-center whitespace-nowrap">
                {isEn ? "Perfect match" : "Perfekte Übereinstimmung"}
              </span>
            </span>
            <span className="w-11 h-11 shrink-0 rounded-full bg-[#e51a59] text-white flex items-center justify-center">
              <LineIcon d={ICON.users} />
            </span>
          </div>
        </div>
      ),
    },
  ];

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

  const trust = isEn
    ? [
        { icon: ICON.cyber, t: "Safe and secure", d: "Full GDPR compliance, AES-256 encryption and separate encryption for every data record." },
        { icon: ICON.globe, t: "Multilingual", d: "Use the app in several different languages." },
        { icon: ICON.star, t: "EU-funded", d: "Supported with funds from the EU Asylum, Migration and Integration Fund (AMIF)." },
      ]
    : [
        { icon: ICON.cyber, t: "Sicher und geschützt", d: "Vollständige Einhaltung der DSGVO, AES-256-Verschlüsselung und eigene Verschlüsselung für jeden Datensatz." },
        { icon: ICON.globe, t: "Mehrsprachig", d: "Nutze die App in mehreren verschiedenen Sprachen." },
        { icon: ICON.star, t: "EU-gefördert", d: "Unterstützt mit Mitteln des Asyl-, Migrations- und Integrationsfonds (AMIF) der EU." },
      ];

  const success = isEn
    ? [
        { icon: ICON.cyber, t: "Reduce risk", d: "Find details about activities in the city." },
        { icon: ICON.lang, t: "Improve efficiency", d: "Use the app in several different languages." },
        { icon: ICON.chart, t: "Use data", d: "From local authorities." },
      ]
    : [
        { icon: ICON.cyber, t: "Risiko reduzieren", d: "Finde Details zu Aktivitäten in der Stadt." },
        { icon: ICON.lang, t: "Effizienz verbessern", d: "Nutze die App in mehreren verschiedenen Sprachen." },
        { icon: ICON.chart, t: "Daten nutzen", d: "Von den lokalen Behörden." },
      ];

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
        ogImage={shot.dash.src}
        breadcrumbs={breadcrumbs}
        noindex={submitted}
      />
      <Breadcrumb items={breadcrumbs} />

      {/* HERO (dark, screenshot collage) */}
      <section style={heroBg} className="text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#f9c4d6] text-xs font-medium px-3.5 py-1.5 rounded-full mb-5 border border-white/10">
              <LineIcon d={ICON.ai} className="w-4 h-4" />
              {isEn ? "Clarusway product · AI-based" : "Clarusway Produkt · KI-basiert"}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.03] mb-5">
              Smart Matching Tool.
              <br />
              <span className="text-[#f472b6]">{isEn ? "The best guidance for newcomers." : "Die beste Anleitung für Neuankömmlinge."}</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8">
              {isEn
                ? "An AI-based application that brings volunteer mentors and newcomers together – for guidance and coaching when settling into a new social environment."
                : "Eine KI-basierte Anwendung, die freiwillige Mentoren und Neuankömmlinge zusammenbringt – für Anleitung und Coaching bei der Anpassung an die neue soziale Umgebung."}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={scrollToForm} className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#e51a59] text-white text-sm font-semibold hover:bg-[#c7154d] transition-colors">
                {isEn ? "Request a demo" : "Demo anfordern"}
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <a href="#funktionen" className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
                <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center">
                  <LineIcon d={ICON.video} className="w-4 h-4" />
                </span>
                {isEn ? "See the app" : "Die App ansehen"}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 relative pb-10 sm:pb-14">
            <BrowserFrame src={shot.dash.src} alt={shot.dash.alt} label="Smart Matching Tool · Dashboard" eager />
            <div className="hidden sm:block absolute -right-2 -bottom-2 w-[46%] rounded-xl overflow-hidden border-4 border-[#1a1d2e] shadow-2xl">
              <img src={shot.mentor.src} alt={shot.mentor.alt} loading="eager" className="w-full h-auto block" />
            </div>
            <div className="absolute left-4 -bottom-2 rounded-2xl bg-white text-[#1a1d2e] px-4 py-3 shadow-xl flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center">
                <LineIcon d={ICON.users} />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] text-gray-500">Mentor ↔ Mentee</span>
                <span className="block text-sm font-semibold">{isEn ? "Perfect match" : "Perfekte Übereinstimmung"}</span>
              </span>
            </div>
          </div>
        </div>
        <TrustStrip
          items={[
            <>
              <EuFlag />
              {isEn ? "Funded by the EU (AMIF)" : "EU-gefördert (AMIF)"}
            </>,
            isEn ? "GDPR-compliant" : "DSGVO-konform",
            "AES-256",
            isEn ? "Multilingual" : "Mehrsprachig",
          ]}
        />
      </section>

      <SubNav items={nav} />

      {/* PROBLEM STATEMENT */}
      <section id="ueberblick" className="scroll-mt-32 pt-16 sm:pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.1] mb-5">
            {isEn ? <Hl before="The right mentor makes " hl="arriving easier." /> : <Hl before="Der richtige Mentor macht " hl="das Ankommen leichter." />}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {isEn
              ? "Newcomers need guidance in a new social environment, and volunteer mentors want to help. The Smart Matching Tool brings both together through matching based on academically developed criteria."
              : "Neuankömmlinge brauchen Orientierung in einer neuen sozialen Umgebung, und freiwillige Mentoren wollen helfen. Das Smart Matching Tool bringt beide durch ein Matching auf Basis akademisch entwickelter Kriterien zusammen."}
          </p>
        </div>
      </section>

      {/* PILLARS */}
      <section id="loesung" className="scroll-mt-32 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-500 mb-8">{isEn ? "Making the right choice with SMT is very easy" : "Mit SMT ist die richtige Wahl ganz einfach"}</p>
          <Pillars items={pillars} />
        </div>
      </section>

      {/* FEATURES — tabbed switcher with screenshots */}
      <section id="funktionen" className="scroll-mt-32 py-16 sm:py-20 bg-[#fff8f9] border-y border-[#fde8ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={isEn ? "App features" : "App-Funktionen"} title={isEn ? <Hl before="One app. " hl="Every match." /> : <Hl before="Eine App. " hl="Jedes Matching." />} />
          <TabSwitcher tabs={featureTabs} />
          <p className="mt-6 text-center text-xs text-gray-400">{isEn ? "Screenshots show demo data." : "Die Screenshots zeigen Demodaten."}</p>
        </div>
      </section>

      {/* AI LIFECYCLE — dark */}
      <section id="ki" className="scroll-mt-32 py-16 sm:py-24 bg-[#1a1d2e] text-white relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-40 -top-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(circle, rgba(229,26,89,0.25) 0%, rgba(229,26,89,0) 65%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <Eyebrow dark>{isEn ? "AI lifecycle" : "KI-Lebenszyklus"}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em]">{isEn ? <Hl before="Six steps from " hl="raw data to deployment" dark /> : <Hl before="Sechs Schritte von " hl="Rohdaten bis zur Bereitstellung" dark />}</h2>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden">
            {lifecycle.map((s, i) => (
              <li key={s.t} className="bg-[#1a1d2e] p-7">
                <span className="block text-4xl font-medium tracking-[-0.03em] text-[#f472b6]/70 tabular-nums mb-5">{String(i + 1).padStart(2, "0")}</span>
                <span className="block text-lg font-semibold mb-1">{s.t}</span>
                <span className="block text-sm text-white/60">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TRUST */}
      <section id="sicherheit" className="scroll-mt-32 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title={isEn ? <Hl before="Safe, " hl="secure" after=" and EU-funded" /> : <Hl before="Sicher, " hl="geschützt" after=" und EU-gefördert" />} />
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden min-h-[280px]">
              <img src={`${SMT_IMG}smt-dsgvo-datenschutz-laptop.webp`} alt={isEn ? "Laptop showing the EU General Data Protection Regulation" : "Laptop mit der EU-Datenschutz-Grundverordnung"} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-7 grid gap-6">
              {trust.map((t) => (
                <div key={t.t} className="rounded-3xl border border-gray-200/80 p-6 flex gap-5">
                  <span className="w-12 h-12 shrink-0 rounded-2xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center">
                    <LineIcon d={t.icon} />
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-[#1a1d2e] mb-1">{t.t}</p>
                    <p className="text-gray-600 leading-relaxed text-[15px]">{t.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="wirkung" className="scroll-mt-32 py-16 sm:py-20 bg-[#f6f7fb] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow={isEn ? "Impact" : "Wirkung"} title={isEn ? <Hl before="Success with " hl="SMT" /> : <Hl before="Erfolg mit " hl="SMT" />} />
          <div className="grid md:grid-cols-3 gap-6">
            {success.map((s) => (
              <div key={s.t} className="rounded-3xl bg-white border border-gray-200/80 p-7 text-center">
                <span className="w-14 h-14 rounded-2xl bg-[#e51a59] text-white flex items-center justify-center mx-auto mb-5">
                  <LineIcon d={s.icon} className="w-6 h-6" />
                </span>
                <p className="text-xl font-semibold text-[#1a1d2e] mb-1.5">{s.t}</p>
                <p className="text-gray-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO FORM (dark) */}
      <section id="demo" className="scroll-mt-32 py-16 sm:py-24" style={heroBg}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 text-white">
            <Eyebrow dark>Demo</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.08] mb-5">{isEn ? <Hl before="See SMT " hl="in action" dark /> : <Hl before="SMT " hl="live erleben" dark />}</h2>
            <p className="text-white/70 leading-relaxed mb-8">
              {isEn ? "Would you like to see how the Smart Matching Tool can support your organisation? Send us a short message and we'll get back to you." : "Möchtest du sehen, wie das Smart Matching Tool deine Organisation unterstützen kann? Schreib uns kurz, wir melden uns bei dir."}
            </p>
            <div className="mb-8">
              <ContactLines dark />
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex gap-4">
              <EuFlag />
              <p className="text-xs text-white/60 leading-relaxed">{amif}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.35)] p-6 sm:p-9">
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
                          <label key={l} className={`h-11 px-4 rounded-xl border flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors ${on ? "border-[#e51a59] bg-[#fff5f8] text-[#e51a59]" : "border-gray-200 text-[#1a1d2e]"}`}>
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

      <FinalCta
        title={isEn ? <Hl before="Ready to bring mentors and newcomers " hl="together?" /> : <Hl before="Bereit, Mentoren und Neuankömmlinge " hl="zusammenzubringen?" />}
        text={isEn ? "We'll show you the Smart Matching Tool in a short demo." : "Wir zeigen dir das Smart Matching Tool in einer kurzen Demo."}
        primary={{ label: isEn ? "Request a demo" : "Demo anfordern", onClick: scrollToForm }}
        secondary={{ label: isEn ? "Contact" : "Kontakt", to: isEn ? "/contact/" : "/kontakt/" }}
      />
    </div>
  );
}

export default ConsultationPage;
