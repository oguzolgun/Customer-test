import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppointmentBooking, BookingThankYou, THANK_YOU_PATH } from "../components/Booking";
import { SeoHead, trackClaruswayEvent } from "../components/SeoHead";
import { Breadcrumb } from "../components/Breadcrumb";
import { FaqSection } from "../components/FaqSection";
import { ArrowRightIcon, CheckCircleIcon, ExternalLinkIcon, LockClosedIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon, StarIcon } from "../components/Icons";

// Kostenlose Beratung (DE /beratung/ · EN /application-form/)
// Smart Matching Tool (DE /smart-matching-tool/ · EN /en/smart-matching-tool/)
// Flow after wrike.com/enterprise: hero card → statement → pillars → tabs → proof → form → CTA.

/* ---------------------------------------------------------------- tokens */

const CONTACT = { email: "info@clarusway.de", phone: "+49 2131 7762749", tel: "tel:+4921317762749", address: "Bataverstraße 84, 41462 Neuss" };

const btnPrimary = "inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#e51a59] text-white text-sm font-medium shadow-sm hover:bg-[#c7154d] transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
const btnLink = "inline-flex items-center gap-1 text-sm font-medium text-[#e51a59] hover:underline";
const input = "w-full h-12 px-4 rounded-xl bg-[#f6f7fb] border border-gray-200 text-base sm:text-sm text-[#1a1d2e] placeholder:text-gray-400 focus:outline-none focus:border-[#e51a59] focus:ring-4 focus:ring-[#e51a59]/10";
const card = "rounded-3xl border border-gray-200/80 bg-white p-7";
const iconBox = "w-12 h-12 shrink-0 rounded-2xl bg-[#fde8ef] text-[#e51a59] flex items-center justify-center";

const ICON = {
  ai: ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"],
  cloud: ["M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4.2 4.2 0 0 0 6.5 19Z"],
  shield: ["M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z", "M9.5 12l1.8 1.8 3.4-3.6"],
  code: ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 6-3 12"],
  test: ["M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z", "m8.5 12.2 2.3 2.3 4.7-4.8"],
  k8s: ["M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z", "M12 8v8", "m8.5 10 7 4", "m15.5 10-7 4"],
  compass: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m15.5 8.5-2 5-5 2 2-5 5-2Z"],
  person: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M4 21a8 8 0 0 1 16 0"],
  screen: ["M3 5h18v11H3z", "M8 20h8", "M12 16v4"],
  briefcase: ["M4 8h16v11H4z", "M9 8V5h6v3", "M4 13h16"],
  lang: ["M4 5h8", "M8 3v2", "M6 5c0 4 2 7 5 8", "M11 5c-1 4-3 7-6 8", "m13 21 4-9 4 9", "M14.5 18h5"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l3 2"],
  users: ["M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M2 21a7 7 0 0 1 14 0", "M16 3.5a4 4 0 0 1 0 7.5", "M22 21a7 7 0 0 0-4-6.3"],
  euro: ["M17 6.5A6.5 6.5 0 1 0 17 17.5", "M4 10h9", "M4 14h9"],
  chart: ["M4 20V10", "M10 20V4", "M16 20v-7", "M22 20H2"],
  list: ["M8 6h13", "M8 12h13", "M8 18h13", "M3 6h.01", "M3 12h.01", "M3 18h.01"],
  globe: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M3 12h18", "M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"],
  star: ["m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"],
};

/* ------------------------------------------------------- building blocks */

function Icon({ d, className = "w-5 h-5" }: { d: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {d.map((p) => <path key={p} d={p} />)}
    </svg>
  );
}

type SectionProps = { id?: string; tone?: "white" | "soft" | "rose"; eyebrow?: string; title?: string; sub?: string; children: React.ReactNode };
const TONE = { white: "bg-white", soft: "bg-[#f6f7fb]", rose: "bg-[#fff8f9] border-y border-[#fde8ef]" };

function Section({ id, tone = "white", eyebrow, title, sub, children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${TONE[tone]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <header className="max-w-2xl mx-auto text-center mb-10">
            {eyebrow && <p className="text-xs font-medium uppercase tracking-widest text-[#e51a59] mb-3">{eyebrow}</p>}
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#1a1d2e]">{title}</h2>
            {sub && <p className="text-gray-600 mt-3 leading-relaxed">{sub}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

// Apple-style hero: one big rounded card, centered copy, visual anchored to the bottom
function HeroCard({ chip, title, sub, primary, more, visual, trust }: { chip: string; title: string; sub: string; primary: { label: string; href: string }; more: { label: string; href: string }; visual: React.ReactNode; trust: React.ReactNode[] }) {
  return (
    <section className="px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6">
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] overflow-hidden text-center" style={{ background: "linear-gradient(180deg, #fff8f9 0%, #fde8ef 100%)" }}>
        <div className="px-5 pt-12 sm:pt-16 pb-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-white text-[#e51a59] text-xs font-medium px-3.5 py-1.5 rounded-full mb-5 shadow-sm">
            <ShieldCheckIcon className="w-4 h-4" />
            {chip}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-medium tracking-[-0.035em] leading-[1.04] text-[#1a1d2e] mb-4">{title}</h1>
          <p className="text-gray-600 text-lg sm:text-xl leading-relaxed mb-8">{sub}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a href={primary.href} className={btnPrimary}>{primary.label}</a>
            <a href={more.href} className={btnLink}>{more.label} <ArrowRightIcon className="w-4 h-4" /></a>
          </div>
        </div>
        <div className="px-3 pb-3 sm:px-10 sm:pb-10">{visual}</div>
      </div>
      <ul className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-2 py-6 text-sm text-gray-500">
        {trust.map((t, i) => <li key={i} className="inline-flex items-center gap-2">{t}</li>)}
      </ul>
    </section>
  );
}

function Statement({ title, text }: { title: string; text: string }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.1] text-[#1a1d2e] mb-5">{title}</h2>
      <p className="text-gray-600 text-lg leading-relaxed">{text}</p>
    </div>
  );
}

type Item = { icon: string[]; t: string; d: string };

function CardGrid({ items, soft = false }: { items: Item[]; soft?: boolean }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((it) => (
        <article key={it.t} className={soft ? "rounded-3xl bg-[#f6f7fb] p-7" : card}>
          <span className={`${iconBox} mb-5`}><Icon d={it.icon} /></span>
          <h3 className="text-lg font-semibold text-[#1a1d2e] mb-2">{it.t}</h3>
          <p className="text-gray-600 leading-relaxed text-[15px]">{it.d}</p>
        </article>
      ))}
    </div>
  );
}

type Tab = { key: string; icon: string[]; label: string; title: string; text: string; points?: string[]; link?: { to: string; label: string }; visual: React.ReactNode };

function Tabs({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <>
      <div role="tablist" className="flex flex-wrap justify-center gap-2 mb-10">
        {tabs.map((tb, k) => (
          <button
            key={tb.key}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`inline-flex items-center gap-2 h-11 px-5 rounded-full border text-sm font-medium transition-colors ${k === i ? "bg-[#e51a59] border-[#e51a59] text-white" : "bg-white border-gray-200 text-[#1a1d2e] hover:border-[#e51a59]/50"}`}
          >
            <Icon d={tb.icon} className="w-4 h-4" />
            {tb.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={t.key} className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-[advFade_.4s_ease]">
        <div className="lg:col-span-5">
          <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] leading-tight text-[#1a1d2e] mb-4">{t.title}</h3>
          <p className="text-gray-600 leading-relaxed mb-5">{t.text}</p>
          {t.points && <Checks items={t.points} />}
          {t.link && <Link to={t.link.to} className={`${btnLink} mt-6`}>{t.link.label} <ArrowRightIcon className="w-4 h-4" /></Link>}
        </div>
        <div className="lg:col-span-7">{t.visual}</div>
      </div>
      <style>{"@keyframes advFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"}</style>
    </>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((p) => (
        <li key={p} className="flex gap-3 text-[15px] text-gray-700">
          <CheckCircleIcon className="w-5 h-5 text-[#e51a59] shrink-0 mt-0.5" />
          {p}
        </li>
      ))}
    </ul>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-3xl shadow-[0_24px_60px_rgba(26,29,46,0.12)]" />;
}

function Browser({ src, alt, label, eager = false }: { src: string; alt: string; label: string; eager?: boolean }) {
  return (
    <figure className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-[0_24px_60px_rgba(26,29,46,0.14)]">
      <figcaption className="flex items-center gap-1.5 px-4 h-9 bg-[#f6f7fb] border-b border-gray-200 text-[11px] text-gray-400">
        <i className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <i className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <i className="w-2.5 h-2.5 rounded-full bg-[#28c840] mr-2" />
        {label}
      </figcaption>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="w-full h-auto block" />
    </figure>
  );
}

function ContactLines() {
  return (
    <address className="not-italic flex flex-col gap-2 text-sm text-gray-600">
      <a href={CONTACT.tel} className="inline-flex items-center gap-2 hover:text-[#e51a59]"><PhoneIcon className="w-4 h-4 text-[#e51a59]" />{CONTACT.phone}</a>
      <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-[#e51a59]"><MailIcon className="w-4 h-4 text-[#e51a59]" />{CONTACT.email}</a>
      <span className="inline-flex items-center gap-2"><MapPinIcon className="w-4 h-4 text-[#e51a59]" />{CONTACT.address}</span>
    </address>
  );
}

// Two-column block for the interactive form: intro left, white card right
function FormBlock({ id, eyebrow, title, text, aside, children }: { id: string; eyebrow: string; title: string; text: string; aside: React.ReactNode; children: React.ReactNode }) {
  return (
    <Section id={id} tone="soft">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#e51a59] mb-3">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.1] text-[#1a1d2e] mb-5">{title}</h2>
          <p className="text-gray-600 leading-relaxed mb-8">{text}</p>
          {aside}
        </div>
        <div className="lg:col-span-7 rounded-3xl bg-white border border-gray-200/80 shadow-[0_24px_60px_rgba(26,29,46,0.08)] p-6 sm:p-9">{children}</div>
      </div>
    </Section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#1a1d2e] mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Privacy({ isEn, checked, onChange, smt = false }: { isEn: boolean; checked: boolean; onChange: (v: boolean) => void; smt?: boolean }) {
  const lead = smt
    ? isEn ? "By submitting this form you confirm the processing of your data and agree to the " : "Mit dem Absenden bestätigst du die Verarbeitung deiner Daten und stimmst der "
    : isEn ? "I agree to the processing of my data according to the " : "Ich stimme der Verarbeitung meiner Daten gemäß der ";
  return (
    <label className="flex gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
      <input type="checkbox" required checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#e51a59] shrink-0" />
      <span>
        {lead}
        <Link to={isEn ? "/privacy-policy/" : "/datenschutz/"} className="text-[#e51a59] underline">{isEn ? "privacy policy" : "Datenschutzerklärung"}</Link>
        {isEn ? ". *" : " zu. *"}
      </span>
    </label>
  );
}

function Thanks({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="text-center py-6">
      <span className={`${iconBox} rounded-full mx-auto mb-4`}><CheckCircleIcon className="w-7 h-7" /></span>
      <p className="text-2xl font-medium tracking-[-0.02em] text-[#1a1d2e] mb-2">{title}</p>
      <p className="text-sm text-gray-600 leading-relaxed mb-6">{text}</p>
      {children}
    </div>
  );
}

function FinalCta({ title, text, cta, href, secondary }: { title: string; text: string; cta: string; href: string; secondary: { label: string; to: string } }) {
  return (
    <Section>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.1] text-[#1a1d2e] mb-4">{title}</h2>
        <p className="text-gray-600 text-lg mb-8">{text}</p>
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
          <a href={href} className={btnPrimary}>{cta} <ArrowRightIcon className="w-4 h-4" /></a>
          <Link to={secondary.to} className={btnLink}>{secondary.label} <ArrowRightIcon className="w-4 h-4" /></Link>
        </div>
      </div>
    </Section>
  );
}

const stars = (
  <span className="inline-flex text-[#e51a59]">
    {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} className="w-3.5 h-3.5" />)}
  </span>
);

/* ------------------------------------------------------------- reviews */

// Official platform marks (Google "G" and Trustpilot star as SVG, the others from the former clarusway.de badges)
const PLATFORM_LOGO: Record<string, React.ReactNode> = {
  Google: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.5 5.5 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z" />
    </svg>
  ),
  "Course Report": <img src="/images/bewertungen/course-report.webp" alt="" className="w-5 h-5 object-contain" />,
  SwitchUp: <img src="/images/bewertungen/switchup.webp" alt="" className="w-5 h-5 rounded-full" />,
  Trustpilot: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <path fill="#00B67A" d="m12 1.5 2.7 8.2h8.6l-7 5.1 2.7 8.2-7-5.1-7 5.1 2.7-8.2-7-5.1h8.6L12 1.5Z" />
    </svg>
  ),
};

type Review = { name: string; de: string; en: string };

// Reviews as published on the former clarusway.de application page
const REVIEWS: { platform: string; url: string; items: Review[] }[] = [
  {
    platform: "Google",
    url: "",
    items: [
      { name: "Iden W.", de: "Clarusway hat ein innovatives Lehrmodell. Die Phasen vor, während und nach dem Unterricht sorgen dafür, dass du lernst. Es gibt keinen Weg, das Curriculum zu verpassen.", en: "Clarusway has an innovative teaching model. The phases before, during and after class make sure you learn. There's no way to miss the curriculum." },
      { name: "Cagri C.", de: "Der Besuch des Data Science Bootcamps bei Clarusway ist eine meiner besten Entscheidungen. Sie lassen dich nicht aufgeben und helfen dir die ganze Zeit, bis du einen Job bekommst.", en: "Attending the Data Science Bootcamp at Clarusway is one of my best decisions. They don't let you give up and help you all the way until you get a job." },
    ],
  },
  {
    platform: "Course Report",
    url: "https://www.coursereport.com/schools/clarusway",
    items: [
      { name: "Jason Rain", de: "Es macht mich sehr glücklich, an einem Wendepunkt meines Lebens in einer so großartigen Institution zu sein. Ein Team, das mit Begeisterung lehrt – vielen Dank an alle!", en: "It makes me very happy to be at such a great institution at a turning point in my life. A team that teaches with passion – thank you all!" },
      { name: "Huseyin Mert", de: "Ich bin nun seit 5 Monaten dabei und kann sagen, dass dies eine der besten Entscheidungen meines Lebens war. Die Dozenten sind immer freundlich und engagiert.", en: "I've been here for 5 months and can say this was one of the best decisions of my life. The instructors are always friendly and committed." },
    ],
  },
  {
    platform: "SwitchUp",
    url: "https://www.switchup.org/bootcamps/clarusway",
    items: [
      { name: "David Moses", de: "Ich habe vor etwa 2 Monaten mit der Softwareentwicklung bei Clarusway begonnen. Es macht sehr viel Spaß, und das Mentoring ist ein hervorragender Prozess.", en: "I started learning software development at Clarusway about two months ago. It's a lot of fun, and the mentoring is an excellent process." },
      { name: "Leo", de: "Seit meinem ersten 'Hello World' sind mehr als vier Monate vergangen, und der Fortschritt überrascht mich selbst. Das verdanke ich vor allem den Dozenten und Mentoren.", en: "More than four months have passed since my first 'Hello World', and my progress surprises even me. I owe it mainly to the instructors and mentors." },
    ],
  },
  {
    platform: "Trustpilot",
    url: "",
    items: [
      { name: "Betul Kucuk", de: "Clarusway ist das Bootcamp, das meine gesamte Perspektive auf den IT-Bereich verändert hat. Ich hatte keine Vorkenntnisse, und das ganze Team hat alles für uns getan.", en: "Clarusway is the bootcamp that changed my whole perspective on IT. I had no prior IT knowledge, and the whole team did everything for us." },
    ],
  },
];

const Chevron = ({ up = false }: { up?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
    <path d={up ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
  </svg>
);

function Reviews({ isEn }: { isEn: boolean }) {
  const [tab, setTab] = useState(0);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const group = REVIEWS[tab];
  const r = group.items[idx];
  const count = group.items.length;
  const step = (d: 1 | -1) => {
    setDir(d);
    setIdx((idx + d + count) % count);
  };
  const arrow = "w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1a1d2e] flex items-center justify-center hover:border-[#e51a59] hover:text-[#e51a59] transition-colors disabled:opacity-30 disabled:pointer-events-none";

  return (
    <figure>
      <div role="tablist" className="flex flex-wrap gap-2 mb-8">
        {REVIEWS.map((g, k) => (
          <button
            key={g.platform}
            role="tab"
            aria-selected={k === tab}
            onClick={() => { setTab(k); setIdx(0); setDir(1); }}
            className={`inline-flex items-center gap-2 h-10 pl-3 pr-4 rounded-full text-sm font-medium border transition-colors ${k === tab ? "bg-white border-[#1a1d2e] text-[#1a1d2e] shadow-sm" : "bg-white border-transparent text-gray-500 hover:text-[#1a1d2e]"}`}
          >
            {PLATFORM_LOGO[g.platform]}
            {g.platform}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        <div className="flex-1 min-w-0 overflow-hidden">
          <div key={`${tab}-${idx}`} className={dir === 1 ? "animate-[revUp_.45s_ease]" : "animate-[revDown_.45s_ease]"}>
            <blockquote className="text-xl sm:text-2xl leading-relaxed font-medium tracking-[-0.01em] mb-6">„{isEn ? r.en : r.de}“</blockquote>
            <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
              <strong className="font-semibold text-[#1a1d2e]">{r.name}</strong>
              {stars}
              {group.url && (
                <a href={group.url} target="_blank" rel="noopener noreferrer" className={btnLink}>
                  {isEn ? `Read on ${group.platform}` : `Auf ${group.platform} lesen`} <ExternalLinkIcon />
                </a>
              )}
            </figcaption>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 shrink-0">
          <button type="button" onClick={() => step(-1)} disabled={count < 2} aria-label={isEn ? "Previous review" : "Vorherige Bewertung"} className={arrow}><Chevron up /></button>
          <span className="text-xs tabular-nums text-gray-400">{idx + 1}/{count}</span>
          <button type="button" onClick={() => step(1)} disabled={count < 2} aria-label={isEn ? "Next review" : "Nächste Bewertung"} className={arrow}><Chevron /></button>
        </div>
      </div>

      <Link to={isEn ? "/success-stories/" : "/erfolgsgeschichten/"} className={`${btnLink} mt-8`}>
        {isEn ? "All success stories" : "Alle Erfolgsgeschichten"} <ArrowRightIcon className="w-4 h-4" />
      </Link>
      <style>{"@keyframes revUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}@keyframes revDown{from{opacity:0;transform:translateY(-24px)}to{opacity:1;transform:none}}"}</style>
    </figure>
  );
}

/* ===================================================================== */
/* 1. CONSULTATION                                                        */
/* ===================================================================== */

type Situation = "arbeitsuchend" | "bedroht" | "beschaeftigt" | "gutschein" | "selbstzahler";

// /beratung/danke/ and /application-form/thank-you/ render the thank-you page
export function ConsultationPage() {
  const { pathname } = useLocation();
  const isEn = pathname.startsWith("/application-form");
  return /\/(danke|thank-you)\/?$/.test(pathname) ? <BookingThankYou isEn={isEn} /> : <ConsultationForm />;
}

function ConsultationForm() {
  const navigate = useNavigate();
  const isEn = useLocation().pathname.startsWith("/application-form");
  const L = <T,>(de: T, en: T) => (isEn ? en : de);
  const path = L("/beratung/", "/application-form/");

  const [step, setStep] = useState(0);
  const [situation, setSituation] = useState<Situation | "">("");
  const [course, setCourse] = useState("");
  const [person, setPerson] = useState({ first: "", last: "", email: "", phone: "", message: "" });
  const [consultLang, setConsultLang] = useState(L("de", "en"));
  const [privacy, setPrivacy] = useState(false);
  const setP = (k: keyof typeof person) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setPerson({ ...person, [k]: e.target.value });

  const situations: { key: Situation; title: string; sub: string }[] = L(
    [
      { key: "arbeitsuchend", title: "Arbeitsuchend / arbeitslos gemeldet", sub: "Bei der Agentur für Arbeit oder beim Jobcenter" },
      { key: "bedroht", title: "Von Arbeitslosigkeit bedroht", sub: "Z. B. Kündigung erhalten oder Vertrag läuft aus" },
      { key: "beschaeftigt", title: "Aktuell beschäftigt", sub: "Weiterbildung über den Arbeitgeber (QCG)" },
      { key: "gutschein", title: "Ich habe schon einen Gutschein", sub: "Bildungsgutschein oder AVGS" },
      { key: "selbstzahler", title: "Selbstzahler", sub: "Privat oder in Raten" },
    ],
    [
      { key: "arbeitsuchend", title: "Registered as job seeker / unemployed", sub: "With the Agentur für Arbeit or Jobcenter" },
      { key: "bedroht", title: "At risk of unemployment", sub: "E.g. notice received or contract ending" },
      { key: "beschaeftigt", title: "Currently employed", sub: "Training via your employer (QCG)" },
      { key: "gutschein", title: "I already have a voucher", sub: "Bildungsgutschein or AVGS" },
      { key: "selbstzahler", title: "Self-payer", sub: "Paying privately or in instalments" },
    ]
  );

  const courses = [
    { key: "ai-engineering", icon: ICON.ai, label: "AI Engineering" },
    { key: "aws-devops", icon: ICON.cloud, label: "Cloud & DevOps" },
    { key: "cyber-security", icon: ICON.shield, label: "Cyber Security" },
    { key: "full-stack", icon: ICON.code, label: "Full Stack" },
    { key: "sdet", icon: ICON.test, label: "Software Testing (SDET)" },
    { key: "kubernetes-ckad", icon: ICON.k8s, label: "Kubernetes CKAD" },
    { key: "it-orientation", icon: ICON.compass, label: L("Noch unsicher – Orientierung", "Not sure yet – orientation") },
  ];

  const fundingHint: Record<Situation, [string, string]> = L(
    {
      arbeitsuchend: ["Voraussichtlicher Weg: Bildungsgutschein (§ 81 SGB III)", "Wir erstellen dein offizielles Maßnahmeangebot für dein Gespräch bei der Agentur für Arbeit oder beim Jobcenter."],
      bedroht: ["Voraussichtlicher Weg: Bildungsgutschein (§ 81 SGB III)", "Melde dich frühzeitig arbeitsuchend – eine Förderung ist auch schon vor der Arbeitslosigkeit möglich."],
      beschaeftigt: ["Voraussichtlicher Weg: Qualifizierungschancengesetz (§ 82 SGB III)", "Bis zu 100 % der Lehrgangskosten und bis zu 75 % Arbeitsentgeltzuschuss für deinen Arbeitgeber."],
      gutschein: ["Super – du bist schon fast am Ziel", "Wir prüfen deinen Gutschein und bereiten deinen Kursstart vor."],
      selbstzahler: ["Selbstzahlung", "Im Gespräch erklären wir dir Kursgebühren und Möglichkeiten der Ratenzahlung."],
    },
    {
      arbeitsuchend: ["Likely route: Bildungsgutschein (§ 81 SGB III)", "We prepare your official course offer for your appointment at the Agentur für Arbeit or Jobcenter."],
      bedroht: ["Likely route: Bildungsgutschein (§ 81 SGB III)", "Register as a job seeker early – funding is possible before unemployment starts."],
      beschaeftigt: ["Likely route: Qualifizierungschancengesetz (§ 82 SGB III)", "Up to 100 % of course costs and up to 75 % wage subsidy for your employer."],
      gutschein: ["Great – you're almost there", "We'll check your voucher and get your course start ready."],
      selbstzahler: ["Self-payment", "We'll explain the course fees and instalment options in the consultation."],
    }
  );

  const pillars: Item[] = L(
    [
      { icon: ICON.euro, t: "Kostenlos für dich", d: "AZAV-zertifizierte Kurse, 100 % gefördert über Bildungsgutschein, AVGS oder QCG – ohne Rückzahlung." },
      { icon: ICON.users, t: "Live & persönlich", d: "Live-Unterricht Montag bis Freitag in Gruppen mit max. 15 Teilnehmenden und täglichem 1-zu-1-Mentoring." },
      { icon: ICON.briefcase, t: "Bis zur Anstellung", d: "Lebenslauf, LinkedIn und Interviewtraining – unser Karriere-Management bleibt an deiner Seite." },
    ],
    [
      { icon: ICON.euro, t: "Free for you", d: "AZAV-certified courses, 100 % funded via Bildungsgutschein, AVGS or QCG – nothing to pay back." },
      { icon: ICON.users, t: "Live & personal", d: "Live classes Monday to Friday in groups of max. 15, with daily 1-on-1 mentoring." },
      { icon: ICON.briefcase, t: "Until you're hired", d: "CV, LinkedIn and interview training – our career management stays with you." },
    ]
  );

  const fundingTabs: Tab[] = [
    {
      key: "bgs",
      icon: ICON.euro,
      label: "Bildungsgutschein",
      title: L("Die komplette Weiterbildung, 100 % gefördert", "The full training, 100 % funded"),
      text: L(
        "Für Arbeitsuchende, Arbeitslose und von Arbeitslosigkeit Bedrohte. Agentur für Arbeit oder Jobcenter übernehmen die kompletten Lehrgangskosten (§ 81 SGB III).",
        "For job seekers, unemployed people and anyone at risk of unemployment. The Agentur für Arbeit or Jobcenter covers the full course fees (§ 81 SGB III)."
      ),
      points: L(["Eigenanteil: 0 €", "Offizielles Maßnahmeangebot in 24 Stunden", "Begleitung bei der Antragstellung"], ["Personal contribution: €0", "Official course offer within 24 hours", "Support with your application"]),
      link: { to: "/bildungsgutschein/", label: L("Mehr zum Bildungsgutschein", "More about the Bildungsgutschein") },
      visual: <Photo src="/images/bildungsgutschein/bildungsgutschein-bewilligung-erleichterung.webp" alt={L("Erleichterung nach Bewilligung des Bildungsgutscheins", "Relief after the education voucher is approved")} />,
    },
    {
      key: "avgs",
      icon: ICON.compass,
      label: "AVGS",
      title: L("Erst Orientierung und Coaching", "Orientation and coaching first"),
      text: L(
        "Der Aktivierungs- und Vermittlungsgutschein (§ 45 SGB III) ermöglicht den 5-wöchigen IT-Orientierungskurs – ohne deinen späteren Bildungsgutschein zu verbrauchen.",
        "The activation and placement voucher (§ 45 SGB III) covers our 5-week IT Orientation Course – without using up your later Bildungsgutschein."
      ),
      points: L(["5 Wochen · 100 % live", "Alle fünf IT-Bereiche ausprobieren", "Persönliche Empfehlung für deinen Termin"], ["5 weeks · 100 % live", "Try all five IT fields", "Personal recommendation for your advisor"]),
      link: { to: "/avgs/", label: L("Mehr zum AVGS", "More about the AVGS") },
      visual: <Photo src="/images/avgs/karriere-coaching-videocall-avgs-gutschein.webp" alt={L("Karriere-Coaching per Videocall mit AVGS-Gutschein", "Career coaching video call with an AVGS voucher")} />,
    },
    {
      key: "qcg",
      icon: ICON.briefcase,
      label: "QCG",
      title: L("Weiterbildung im Job", "Training while you're employed"),
      text: L(
        "Mit dem Qualifizierungschancengesetz (§ 82 SGB III) erhalten Arbeitgeber bis zu 100 % Zuschuss zu den Lehrgangskosten und bis zu 75 % Arbeitsentgeltzuschuss.",
        "With the Qualifizierungschancengesetz (§ 82 SGB III), employers receive up to 100 % of course costs and up to 75 % wage subsidy."
      ),
      points: L(["Job behalten, während du lernst", "Förderung läuft über den Arbeitgeber", "Wir beraten auch dein Unternehmen"], ["Keep your job while training", "Funding goes via your employer", "We advise your company"]),
      link: { to: "/qualifizierungschancengesetz/", label: L("Mehr zum QCG", "More about the QCG") },
      visual: <Photo src="/images/qualifizierungschancengesetz/teamleiter-praesentiert-qualifizierungsprogramm.webp" alt={L("Teamleiter präsentiert ein Qualifizierungsprogramm", "Team lead presenting a training programme")} />,
    },
    {
      key: "self",
      icon: ICON.chart,
      label: L("Selbstzahler", "Self-payer"),
      title: L("Selbst zahlen? Wir finden einen Plan", "Paying yourself? We'll find a plan"),
      text: L("Wenn eine staatliche Förderung nicht infrage kommt, erklären wir dir Kursgebühren und Ratenzahlung im Beratungsgespräch.", "If public funding isn't an option, we'll explain the fees and instalment options in your consultation."),
      link: { to: L("/finanzierung/", "/financing-and-tuition/"), label: L("Alle Finanzierungswege", "All financing options") },
      visual: <Photo src="/images/it-kurse/teilnehmer-lernen-gemeinsam-projektteam.webp" alt={L("Teilnehmende lernen gemeinsam im Projektteam", "Learners working together in a project team")} />,
    },
  ];

  const benefits: Item[] = L(
    [
      { icon: ICON.clock, t: "Live-Unterricht in Vollzeit", d: "Montag bis Freitag, 09:00–16:45 Uhr – echte Dozenten, keine vorproduzierten Videos." },
      { icon: ICON.users, t: "Max. 15 pro Klasse", d: "Besseres Lernen in kleinen Gruppen, mit täglichem 1-zu-1-Mentoring." },
      { icon: ICON.person, t: "Mentoring-System", d: "Feste Mentoren und Teaching Assistants für Übungen, Code Reviews und Fragen." },
      { icon: ICON.briefcase, t: "Karriere-Management", d: "Lebenslauf, LinkedIn, Interviewtraining und Begleitung bis zur Anstellung." },
      { icon: ICON.screen, t: "Lernmanagementsystem", d: "Alle Lektionen, Materialien und Projekte an einem Ort." },
      { icon: ICON.lang, t: "Deutsch & Englisch", d: "Lerne in der Sprache, in der du dich am wohlsten fühlst." },
    ],
    [
      { icon: ICON.clock, t: "Full-time live classes", d: "Monday to Friday, 09:00–16:45 CET – real instructors, no pre-recorded videos." },
      { icon: ICON.users, t: "Max. 15 per class", d: "Better learning in small groups, with daily 1-on-1 mentoring." },
      { icon: ICON.person, t: "Mentoring system", d: "Fixed mentors and teaching assistants for exercises, code reviews and questions." },
      { icon: ICON.briefcase, t: "Career management", d: "CV, LinkedIn, interview training and support until you're hired." },
      { icon: ICON.screen, t: "Learning management system", d: "All lessons, materials and projects in one place." },
      { icon: ICON.lang, t: "German & English", d: "Choose the language you learn best in." },
    ]
  );

  const programmes = L(
    [
      { icon: ICON.ai, t: "AI Engineering", m: "33 Wochen · oder 7–20 Wo. modular", to: "/it-kurse/ai-engineer-weiterbildung/" },
      { icon: ICON.cloud, t: "Cloud & DevOps", m: "3–10 Monate · 5 Kombinationen", to: "/it-kurse/aws-devops-weiterbildung/" },
      { icon: ICON.shield, t: "Cyber Security", m: "4 Module · Direkteinstieg möglich", to: "/it-kurse/cyber-security-weiterbildung/" },
      { icon: ICON.code, t: "Full Stack Entwicklung", m: "3–11 Monate · 4 Module", to: "/it-kurse/full-stack-entwickler-weiterbildung/" },
      { icon: ICON.test, t: "Software Testing (SDET)", m: "Vollzeit-Programm", to: "/it-kurse/sdet-weiterbildung/" },
      { icon: ICON.compass, t: "IT-Orientierungskurs", m: "5 Wochen · AVGS", to: "/it-orientierungskurs/" },
    ],
    [
      { icon: ICON.ai, t: "AI Engineering", m: "33 weeks · or 7–20 weeks modular", to: "/it-courses/ai-engineering/" },
      { icon: ICON.cloud, t: "Cloud & DevOps", m: "3–10 months · 5 combinations", to: "/it-courses/devops-aws/" },
      { icon: ICON.shield, t: "Cyber Security", m: "4 modules · direct entry possible", to: "/it-courses/cyber-security/" },
      { icon: ICON.code, t: "Full Stack Development", m: "3–11 months · 4 modules", to: "/it-courses/full-stack-developer/" },
      { icon: ICON.test, t: "Software Testing (SDET)", m: "Full-time programme", to: "/it-courses/software-development-engineer-in-test/" },
      { icon: ICON.compass, t: "IT Orientation Course", m: "5 weeks · AVGS", to: "/it-orientation-course/" },
    ]
  );


  const trust: Item[] = L(
    [
      { icon: ICON.person, t: "Persönliche Beratung", d: "Bis zu einer Stunde 1:1 via Zoom – auf Deutsch oder Englisch, mit Rückmeldung innerhalb von 24 Stunden." },
      { icon: ICON.shield, t: "Zertifiziert & sicher", d: "AZAV-zertifizierter Bildungsträger, gelistet bei KURSNET. Deine Daten werden DSGVO-konform verarbeitet." },
      { icon: ICON.star, t: "Empfohlen", d: "Mit 4,9/5 auf Google & Career Karma von unseren Absolventen bewertet." },
    ],
    [
      { icon: ICON.person, t: "Personal advice", d: "Up to one hour 1-on-1 via Zoom – in German or English, with a follow-up within 24 hours." },
      { icon: ICON.shield, t: "Certified & secure", d: "AZAV-certified provider, listed on KURSNET. Your data is processed in line with the GDPR." },
      { icon: ICON.star, t: "Recommended", d: "Rated 4.9/5 on Google & Career Karma by our graduates." },
    ]
  );

  const stats = L(
    [["100 %", "Förderung mit Bildungsgutschein"], ["24 Std.", "bis zum Maßnahmeangebot"], ["max. 15", "Teilnehmende pro Klasse"], ["4,9/5", "auf Google & Career Karma"]],
    [["100 %", "funding with a Bildungsgutschein"], ["24 h", "until your course offer"], ["max. 15", "learners per class"], ["4.9/5", "on Google & Career Karma"]]
  );

  const faqs = L(
    [
      { q: "Ist die Beratung wirklich kostenlos und unverbindlich?", a: "Ja. Wir besprechen deinen Hintergrund und deine Ziele und prüfen, ob du für eine 100 % Förderung über Bildungsgutschein, AVGS oder QCG infrage kommst – ganz ohne Verpflichtung." },
      { q: "Brauche ich Programmier- oder IT-Vorkenntnisse?", a: "Nein. Unsere Programme holen dich auf Anfängerniveau ab. Mit Vorkenntnissen prüfen wir im Gespräch einen Direkteinstieg in ein späteres Modul." },
      { q: "Gibt es einen Auswahlprozess?", a: "Es gibt keinen technischen Eliminierungstest, nur eine kurze Einschätzung deiner Kommunikationsfähigkeiten. Alle Niveaus sind willkommen." },
      { q: "Wie schnell erhalte ich mein Maßnahmeangebot?", a: "Innerhalb von 24 Stunden nach dem Gespräch, mit offizieller AZAV-Maßnahmenummer." },
      { q: "Welche Ausstattung brauche ich?", a: "Einen Laptop mit mindestens 8 GB RAM und i5-Prozessor (Windows, Mac oder Ubuntu) sowie ein Smartphone. Ein zusätzlicher Monitor ist hilfreich." },
      { q: "In welcher Sprache findet die Beratung statt?", a: "Unsere Berater sprechen Deutsch und Englisch – du entscheidest." },
    ],
    [
      { q: "Is the consultation really free and non-binding?", a: "Yes. We discuss your background and goals and check whether you're eligible for 100 % funding via Bildungsgutschein, AVGS or QCG – with no obligation." },
      { q: "Do I need prior programming or IT experience?", a: "No. Our programmes start at beginner level. With prior experience we check a direct entry into a later module." },
      { q: "Is there a selection process?", a: "There is no technical elimination test, only a short assessment of your communication skills. All levels are welcome." },
      { q: "How fast do I receive my course offer?", a: "Within 24 hours of your consultation, with the official AZAV course number." },
      { q: "What equipment do I need?", a: "A laptop with at least 8 GB RAM and an i5 processor (Windows, Mac or Ubuntu) and a smartphone. A second monitor is helpful." },
      { q: "In which language can the consultation be held?", a: "Our advisors speak German and English – you choose." },
    ]
  );

  const steps = L(["Deine Situation", "Dein Interesse", "Kontakt"], ["Your situation", "Your interest", "Contact"]);
  const canNext = (step === 0 && situation) || (step === 1 && course);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!person.first.trim() || !person.last.trim() || !person.email.trim() || !person.phone.trim() || !privacy) return;
    trackClaruswayEvent("beratung_angefragt", { course, funding: situation, consult_lang: consultLang, lang: L("de", "en") });
    navigate(L(THANK_YOU_PATH.de, THANK_YOU_PATH.en), { state: { name: person.first.trim(), hint: situation ? fundingHint[situation] : undefined } });
  };

  const option = (on: boolean) => `flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${on ? "border-[#e51a59] bg-[#fff8f9]" : "border-gray-200 hover:border-[#e51a59]/40"}`;
  const breadcrumbs = [{ label: L("Kostenlose Beratung", "Free consultation") }];

  return (
    <div className="bg-white text-[#1a1d2e]">
      <SeoHead
        title={L("Kostenlose Beratung & Förder-Check | Clarusway", "Free Consultation & Funding Check | Clarusway")}
        description={L(
          "Prüfe in 3 Schritten, ob deine IT-Weiterbildung zu 100 % über Bildungsgutschein, AVGS oder QCG gefördert werden kann. Kostenlose 1:1-Beratung und Maßnahmeangebot in 24 Stunden.",
          "Check in 3 steps whether your IT training can be 100 % funded with a Bildungsgutschein, AVGS or QCG. Free 1-on-1 consultation and official course offer in 24 hours."
        )}
        path={path}
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumb items={breadcrumbs} />

      <HeroCard
        chip={L("Kostenlos mit dem Bildungsgutschein", "Free with an education voucher")}
        title={L("Deine IT-Karriere. Kostenlos gestartet.", "Your IT career. Started for free.")}
        sub={L("Tritt der Clarusway-Familie über die Agentur für Arbeit oder das Jobcenter bei. Prüfe in drei Schritten, ob du dich qualifizierst.", "Join the Clarusway family through the Agentur für Arbeit or the Jobcenter. Check in three steps whether you qualify.")}
        primary={{ label: L("Förder-Check starten", "Start funding check"), href: "#foerder-check" }}
        more={{ label: L("Förderwege ansehen", "See funding routes"), href: "#foerderwege" }}
        visual={
          <div className="relative max-w-4xl mx-auto">
            <img
              src={L("/images/bildungsgutschein/beratungsgespraech-agentur-fuer-arbeit-bildungsgutschein.webp", "/images/bildungsgutschein/job-seeker-counselling-appointment-education-voucher.webp")}
              alt={L("Beratungsgespräch zum Bildungsgutschein", "Counselling appointment about the education voucher")}
              loading="eager"
              fetchPriority="high"
              className="w-full aspect-[16/8] object-cover rounded-[20px] sm:rounded-3xl shadow-[0_24px_60px_rgba(229,26,89,0.14)]"
            />
            <p className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 rounded-2xl bg-white px-4 py-3 shadow-lg text-left text-sm leading-tight">
              <span className="block text-[11px] text-gray-500">{L("Eigenanteil", "Personal contribution")}</span>
              <strong className="font-semibold">{L("0 € · 100 % gefördert", "€0 · 100 % funded")}</strong>
            </p>
          </div>
        }
        trust={[<>{stars} {L("4,9/5 Google & Career Karma", "4.9/5 Google & Career Karma")}</>, L("AZAV-zertifiziert", "AZAV-certified"), "KURSNET", L("Max. 15 pro Klasse", "Max. 15 per class")]}
      />

      <Section>
        <Statement
          title={L("Die IT sucht Fachkräfte. Die Förderung macht's möglich.", "IT needs people. Funding makes it possible.")}
          text={L(
            "Unsere Kurse sind offiziell zertifiziert (AZAV) und können über die Agentur für Arbeit oder das Jobcenter finanziert werden – sie übernehmen alle Kosten, und du musst nichts zurückzahlen. Die Voraussetzungen prüfen wir vorab mit dir.",
            "Our courses are officially certified (AZAV) and can be funded by the Agentur für Arbeit or the Jobcenter – they cover all costs and you don't pay anything back. We check the requirements with you in advance."
          )}
        />
        <CardGrid items={pillars} soft />
      </Section>

      <Section id="foerderwege" tone="rose" eyebrow={L("Förderwege", "Funding routes")} title={L("Vier Wege. Ein Ziel.", "Four routes. One goal.")}>
        <Tabs tabs={fundingTabs} />
      </Section>

      <Section eyebrow={L("Warum Clarusway", "Why Clarusway")} title={L("Besser lernen – gemeinsam.", "Learn better – together.")}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {benefits.map((b) => (
            <div key={b.t} className="flex gap-4">
              <span className={iconBox}><Icon d={b.icon} /></span>
              <div>
                <h3 className="font-semibold mb-1">{b.t}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft" eyebrow={L("Programme", "Programmes")} title={L("Unsere Kurse", "Our courses")} sub={L("Alle live, AZAV-zertifiziert und voll förderfähig.", "All live, AZAV-certified and fully fundable.")}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {programmes.map((p) => (
            <Link key={p.to} to={p.to} className="group flex items-center gap-4 rounded-2xl bg-white border border-gray-200/80 p-5 hover:border-[#e51a59]/40 hover:shadow-[0_14px_34px_rgba(26,29,46,0.08)] transition-all">
              <span className={`${iconBox} group-hover:bg-[#e51a59] group-hover:text-white transition-colors`}><Icon d={p.icon} /></span>
              <span className="flex-1 min-w-0">
                <strong className="block font-semibold group-hover:text-[#e51a59]">{p.t}</strong>
                <small className="text-xs text-gray-500">{p.m}</small>
              </span>
              <ArrowRightIcon className="w-4 h-4 text-gray-300 group-hover:text-[#e51a59] group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow={L("Bewertungen", "Reviews")} title={L("So starten unsere Teilnehmenden neu durch", "See how our learners restart")}>
        <div className="relative overflow-hidden rounded-3xl bg-[#f6f7fb] p-6 sm:p-12 grid lg:grid-cols-12 gap-10">
          <span aria-hidden="true" className="absolute -left-24 -top-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(229,26,89,0.16),transparent_65%)]" />
          <div className="relative lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 content-start">
            {[["4,9/5", "4.9/5", "Google & Career Karma"], ["max. 15", "max. 15", L("Teilnehmende pro Klasse", "learners per class")]].map(([de, en, l]) => (
              <p key={l} className="rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgba(26,29,46,0.06)] p-5 sm:p-6">
                <span className="block text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#e51a59] mb-1.5">{L(de, en)}</span>
                <span className="text-sm text-gray-500">{l}</span>
              </p>
            ))}
          </div>
          <div className="relative lg:col-span-8"><Reviews isEn={isEn} /></div>
        </div>
      </Section>

      <Section tone="soft" title={L("Dein Partner für Beratung, Förderung und Karriere", "Your partner for advice, funding and career")}>
        <CardGrid items={trust} />
      </Section>

      <FormBlock
        id="foerder-check"
        eyebrow={L("Förder-Check", "Funding check")}
        title={L("Prüfe deine Förderung in einer Minute", "Check your funding in one minute")}
        text={L("Beantworte drei kurze Fragen. Du siehst sofort deinen voraussichtlichen Förderweg, und unsere Studienberatung meldet sich innerhalb von 24 Stunden.", "Answer three short questions. You'll see your likely funding route right away, and an advisor will contact you within 24 hours.")}
        aside={
          <>
            <Checks items={L(["100 % kostenlos & unverbindlich", "Maßnahmeangebot innerhalb von 24 Stunden", "Beratung auf Deutsch oder Englisch"], ["100 % free & non-binding", "Official course offer within 24 hours", "Advice in German or English"])} />
            <div className="mt-8 rounded-2xl bg-white border border-gray-200/80 p-5">
              <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-3">{L("Lieber direkt sprechen?", "Prefer to talk directly?")}</p>
              <ContactLines />
            </div>
          </>
        }
      >
          <form onSubmit={handleSubmit}>
            <ol className="grid grid-cols-3 gap-2 mb-7" aria-label={L("Fortschritt", "Progress")}>
              {steps.map((s, i) => (
                <li key={s} className={`text-[11px] font-medium ${i === step ? "text-[#1a1d2e]" : "text-gray-400"}`}>
                  <span className={`block h-1.5 rounded-full mb-2 ${i <= step ? "bg-[#e51a59]" : "bg-gray-200"}`} />
                  {i + 1}. {s}
                </li>
              ))}
            </ol>

            {step === 0 && (
              <fieldset>
                <legend className="font-semibold mb-4">{L("Was beschreibt deine Situation am besten?", "What describes your situation best?")}</legend>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {situations.map((s) => (
                    <label key={s.key} className={`${option(situation === s.key)} ${s.key === "selbstzahler" ? "sm:col-span-2" : ""}`}>
                      <input type="radio" name="situation" checked={situation === s.key} onChange={() => setSituation(s.key)} className="w-4 h-4 accent-[#e51a59] shrink-0" />
                      <span>
                        <strong className="block text-sm font-semibold">{s.title}</strong>
                        <small className="text-xs text-gray-500">{s.sub}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="font-semibold mb-4">{L("Welcher Bereich interessiert dich?", "Which field interests you?")}</legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {courses.map((c) => (
                    <label key={c.key} className={`${option(course === c.key)} ${c.key === "it-orientation" ? "col-span-2" : ""}`}>
                      <input type="radio" name="course" checked={course === c.key} onChange={() => setCourse(c.key)} className="sr-only" />
                      <span className={`w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center ${course === c.key ? "bg-[#e51a59] text-white" : "bg-[#fde8ef] text-[#e51a59]"}`}><Icon d={c.icon} className="w-[18px] h-[18px]" /></span>
                      <span className="text-sm font-semibold leading-tight">{c.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field id="b-first" label={L("Vorname *", "First name *")}><input id="b-first" required autoComplete="given-name" value={person.first} onChange={setP("first")} className={input} /></Field>
                  <Field id="b-last" label={L("Nachname *", "Last name *")}><input id="b-last" required autoComplete="family-name" value={person.last} onChange={setP("last")} className={input} /></Field>
                  <Field id="b-mail" label={L("E-Mail *", "Email *")}><input id="b-mail" type="email" required autoComplete="email" value={person.email} onChange={setP("email")} placeholder="name@example.com" className={input} /></Field>
                  <Field id="b-tel" label={L("Telefon *", "Phone *")}><input id="b-tel" type="tel" required autoComplete="tel" value={person.phone} onChange={setP("phone")} placeholder="+49 ..." className={input} /></Field>
                </div>
                <fieldset>
                  <legend className="text-xs font-medium mb-1.5">{L("Sprache der Beratung", "Consultation language")}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {[["de", "Deutsch"], ["en", "English"]].map(([k, l]) => (
                      <label key={k} className={`${option(consultLang === k)} justify-center h-11 py-0 text-sm font-medium`}>
                        <input type="radio" name="consultLang" className="sr-only" checked={consultLang === k} onChange={() => setConsultLang(k)} />
                        {l}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Field id="b-msg" label={L("Nachricht (optional)", "Message (optional)")}>
                  <textarea id="b-msg" rows={3} value={person.message} onChange={setP("message")} placeholder={L("Z. B. dein Termin bei der Agentur für Arbeit", "E.g. your appointment date at the Agentur für Arbeit")} className={`${input} h-auto py-3`} />
                </Field>
                <Privacy isEn={isEn} checked={privacy} onChange={setPrivacy} />
              </div>
            )}

            <div className="flex gap-3 mt-7">
              {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="h-12 px-6 rounded-full border border-gray-200 text-sm font-medium hover:border-gray-300">{L("Zurück", "Back")}</button>}
              {step < 2 ? (
                <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className={`${btnPrimary} flex-1`}>{L("Weiter", "Next")} <ArrowRightIcon className="w-4 h-4" /></button>
              ) : (
                <button type="submit" className={`${btnPrimary} flex-1`}>{L("Kostenlos überprüfen", "Check for free")} <ArrowRightIcon className="w-4 h-4" /></button>
              )}
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
              <LockClosedIcon />
              {L("100 % kostenlos & unverbindlich · DSGVO-konform", "100 % free & non-binding · GDPR-compliant")}
            </p>
          </form>
      </FormBlock>

      <Section id="termin" eyebrow={L("Termin buchen", "Book a slot")} title={L("Buche deinen Termin online", "Book your appointment online")} sub={L("Lieber gleich einen festen Termin? Wähle einen freien Slot für deine kostenlose Beratung mit unserer Studienberatung.", "Prefer a fixed time slot right away? Pick a free slot for your free consultation with our student advisory team.")}>
        <AppointmentBooking isEn={isEn} />
      </Section>

      <Section tone="soft" title={L("Clarusway in Zahlen", "Clarusway in numbers")}>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(([v, l]) => (
            <div key={l} className="rounded-3xl bg-white border border-gray-200/80 p-6 sm:p-8 text-center">
              <dt className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#e51a59] mb-3">{v}</dt>
              <dd className="text-sm text-gray-600">{l}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <FinalCta
        title={L("Bereit für deine neue Karriere?", "Ready for your new career?")}
        text={L("Melde dich noch heute an – wir freuen uns darauf, dich auf deinem Weg zu begleiten.", "Sign up today – we look forward to supporting you on your way.")}
        cta={L("Förder-Check starten", "Start funding check")}
        href="#foerder-check"
        secondary={{ label: L("Info-Veranstaltungen", "Upcoming info events"), to: "/events/" }}
      />

      <FaqSection title={L("Häufige Fragen", "Frequently asked questions")} items={faqs} consultPath={path} consultText={L("Kostenlose Beratung", "Free consultation")} trackingSource="consultation_faq" />
    </div>
  );
}

/* ===================================================================== */
/* 2. SMART MATCHING TOOL                                                 */
/* ===================================================================== */

const SMT = "/images/smart-matching-tool/";

function EuFlag() {
  return (
    <svg viewBox="0 0 30 20" className="w-8 h-[22px] shrink-0 rounded-[3px]" aria-hidden="true">
      <rect width="30" height="20" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={15 + Math.cos(a) * 6} cy={10 + Math.sin(a) * 6} r="0.9" fill="#ffcc00" />;
      })}
    </svg>
  );
}

export function SmartMatchingToolPage() {
  const isEn = useLocation().pathname.startsWith("/en/");
  const L = <T,>(de: T, en: T) => (isEn ? en : de);
  const path = L("/smart-matching-tool/", "/en/smart-matching-tool/");

  const [form, setForm] = useState({ first: "", last: "", phone: "", email: "", message: L("Ich interessiere mich für das „Smart Matching Tool“.", 'I am interested in the "Smart Matching Tool".') });
  const [langs, setLangs] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const shots = {
    dash: { src: `${SMT}smt-dashboard-karte-statistik.webp`, alt: L("Smart Matching Tool Dashboard mit Karte und Statistiken", "Smart Matching Tool dashboard with map and statistics"), label: "Dashboard" },
    mentee: { src: `${SMT}smt-mentee-liste.webp`, alt: L("Mentee-Liste im Smart Matching Tool", "Mentee list in the Smart Matching Tool"), label: "Mentees" },
    mentor: { src: `${SMT}smt-mentor-liste.webp`, alt: L("Mentor-Liste im Smart Matching Tool", "Mentor list in the Smart Matching Tool"), label: L("Mentoren", "Mentors") },
  };
  const shot = (s: typeof shots.dash, eager = false) => <Browser src={s.src} alt={s.alt} label={`Smart Matching Tool · ${s.label}`} eager={eager} />;

  const pipeline = L(["Datenanalyse", "ML-Vorhersage", "ML-Ranking", "Perfekte Übereinstimmung"], ["Data analysis", "ML prediction", "ML ranking", "Perfect match"]);

  const pillars: Item[] = L(
    [
      { icon: ICON.clock, t: "Stunden sparen", d: "Matching-Vorschläge statt Listen manuell abzugleichen." },
      { icon: ICON.briefcase, t: "Ressourcen sparen", d: "Koordinatoren kümmern sich um Menschen, nicht um Tabellen." },
      { icon: ICON.users, t: "Perfekte Übereinstimmung", d: "Mentoren und Neuankömmlinge nach akademisch entwickelten Kriterien zusammengebracht." },
    ],
    [
      { icon: ICON.clock, t: "Save hours", d: "Matching suggestions instead of manually comparing lists." },
      { icon: ICON.briefcase, t: "Save resources", d: "Coordinators focus on people, not on spreadsheets." },
      { icon: ICON.users, t: "Perfect match", d: "Mentors and newcomers brought together on academically developed criteria." },
    ]
  );

  const featureTabs: Tab[] = [
    { key: "dash", icon: ICON.chart, label: "Dashboard", title: L("Alles auf einen Blick", "Everything at a glance"), text: L("Das Dashboard zeigt Mentoren und Mentees auf einer Karte zusammen mit den wichtigsten Statistiken – so wissen Koordinatoren immer, wo Unterstützung gebraucht wird.", "The dashboard shows mentors and mentees on a map with key statistics – so coordinators always know where support is needed."), visual: shot(shots.dash) },
    { key: "mentee", icon: ICON.list, label: "Mentees", title: L("Neuankömmlinge verwalten", "Manage newcomers"), text: L("Alle Mentees in einer durchsuchbaren Liste – mit den Informationen, die das Matching braucht.", "All mentees in one searchable list – with the information the matching needs."), visual: shot(shots.mentee) },
    { key: "mentor", icon: ICON.person, label: L("Mentoren", "Mentors"), title: L("Freiwillige Mentoren organisieren", "Organise volunteer mentors"), text: L("Behalte alle freiwilligen Mentoren im Blick und sieh, wer für ein neues Matching verfügbar ist.", "Keep track of every volunteer mentor and see who is available for a new match."), visual: shot(shots.mentor) },
    {
      key: "match",
      icon: ICON.ai,
      label: L("KI-Matching", "AI matching"),
      title: L("Von Daten zum perfekten Match", "From data to the perfect match"),
      text: L("Machine Learning analysiert die Daten, sagt passende Paare voraus und bringt sie in eine Rangfolge – das Ergebnis ist ein Vorschlag für die Koordination.", "Machine learning analyses the data, predicts suitable pairs and ranks them – the result is a suggestion for coordinators."),
      visual: (
        <ol className="rounded-3xl bg-white border border-gray-200/80 p-7 sm:p-10 grid sm:grid-cols-4 gap-6 shadow-[0_24px_60px_rgba(26,29,46,0.08)]">
          {pipeline.map((p, i) => {
            const last = i === pipeline.length - 1;
            return (
              <li key={p} className="flex sm:flex-col items-center gap-4 sm:gap-3 sm:text-center">
                <span className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center font-semibold ${last ? "bg-[#e51a59] text-white" : "bg-[#fde8ef] text-[#e51a59]"}`}>
                  {last ? <CheckCircleIcon className="w-6 h-6" /> : i + 1}
                </span>
                <span className="text-sm font-semibold">{p}</span>
              </li>
            );
          })}
        </ol>
      ),
    },
  ];

  const lifecycle = L(
    [["Daten sammeln", "Alle verfügbaren und relevanten Daten"], ["Daten vorbereiten", "Übertragung der Rohdaten für das KI-Modell"], ["Modellimplementierung", "Auswahl des geeignetsten Modells"], ["Modelltraining", "ML-Algorithmen"], ["Evaluation", "Testen unter realen Bedingungen"], ["Modellbereitstellung", "Über eine MLOps-Pipeline in der Cloud"]],
    [["Collect data", "All available and relevant data"], ["Prepare data", "Transferring raw data for the AI model"], ["Model implementation", "Choosing the most suitable model"], ["Model training", "Machine learning algorithms"], ["Evaluation", "Testing under real conditions"], ["Model deployment", "Via an MLOps pipeline in the cloud"]]
  );

  const trust: Item[] = L(
    [
      { icon: ICON.shield, t: "Sicher und geschützt", d: "Vollständige Einhaltung der DSGVO, AES-256-Verschlüsselung und eigene Verschlüsselung für jeden Datensatz." },
      { icon: ICON.globe, t: "Mehrsprachig", d: "Nutze die App in mehreren verschiedenen Sprachen." },
      { icon: ICON.star, t: "EU-gefördert", d: "Unterstützt mit Mitteln des Asyl-, Migrations- und Integrationsfonds (AMIF) der EU." },
    ],
    [
      { icon: ICON.shield, t: "Safe and secure", d: "Full GDPR compliance, AES-256 encryption and separate encryption for every data record." },
      { icon: ICON.globe, t: "Multilingual", d: "Use the app in several different languages." },
      { icon: ICON.star, t: "EU-funded", d: "Supported by the EU Asylum, Migration and Integration Fund (AMIF)." },
    ]
  );

  const impact: Item[] = L(
    [
      { icon: ICON.shield, t: "Risiko reduzieren", d: "Finde Details zu Aktivitäten in der Stadt." },
      { icon: ICON.lang, t: "Effizienz verbessern", d: "Nutze die App in mehreren verschiedenen Sprachen." },
      { icon: ICON.chart, t: "Daten nutzen", d: "Von den lokalen Behörden." },
    ],
    [
      { icon: ICON.shield, t: "Reduce risk", d: "Find details about activities in the city." },
      { icon: ICON.lang, t: "Improve efficiency", d: "Use the app in several different languages." },
      { icon: ICON.chart, t: "Use data", d: "From local authorities." },
    ]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first.trim() || !form.last.trim() || !form.email.trim() || !form.phone.trim() || langs.length === 0 || !privacy) return;
    trackClaruswayEvent("smt_demo_angefragt", { langs: langs.join(","), lang: L("de", "en") });
    setSubmitted(true);
  };
  const breadcrumbs = [{ label: "Smart Matching Tool" }];

  return (
    <div className="bg-white text-[#1a1d2e]">
      <SeoHead
        title={L("Smart Matching Tool: KI-Matching von Mentoren und Neuankömmlingen | Clarusway", "Smart Matching Tool: AI Mentor Matching for Newcomers | Clarusway")}
        description={L(
          "Das Smart Matching Tool ist eine KI-basierte Anwendung, die freiwillige Mentoren und Neuankömmlinge anhand akademisch entwickelter Kriterien zusammenbringt. Jetzt Demo anfordern.",
          "The Smart Matching Tool is an AI-based application that matches volunteer mentors with newcomers using academically developed criteria. Request a demo."
        )}
        path={path}
        ogImage={shots.dash.src}
        breadcrumbs={breadcrumbs}
        noindex={submitted}
      />
      <Breadcrumb items={breadcrumbs} />

      <HeroCard
        chip={L("Clarusway Produkt · KI-basiert", "Clarusway product · AI-based")}
        title="Smart Matching Tool."
        sub={L("Die beste Anleitung für Neuankömmlinge – eine KI-basierte App, die freiwillige Mentoren und Neuankömmlinge zusammenbringt.", "The best guidance for newcomers – an AI-based app that brings volunteer mentors and newcomers together.")}
        primary={{ label: L("Demo anfordern", "Request a demo"), href: "#demo" }}
        more={{ label: L("Die App ansehen", "See the app"), href: "#funktionen" }}
        visual={<div className="max-w-4xl mx-auto">{shot(shots.dash, true)}</div>}
        trust={[<><EuFlag /> {L("EU-gefördert (AMIF)", "Funded by the EU (AMIF)")}</>, L("DSGVO-konform", "GDPR-compliant"), "AES-256", L("Mehrsprachig", "Multilingual")]}
      />

      <Section>
        <Statement
          title={L("Der richtige Mentor macht das Ankommen leichter.", "The right mentor makes arriving easier.")}
          text={L(
            "Neuankömmlinge brauchen Orientierung in einer neuen sozialen Umgebung, und freiwillige Mentoren wollen helfen. Das Smart Matching Tool bringt beide durch ein Matching auf Basis akademisch entwickelter Kriterien zusammen.",
            "Newcomers need guidance in a new social environment, and volunteer mentors want to help. The Smart Matching Tool brings both together through matching based on academically developed criteria."
          )}
        />
        <CardGrid items={pillars} soft />
      </Section>

      <Section id="funktionen" tone="rose" eyebrow={L("App-Funktionen", "App features")} title={L("Eine App. Jedes Matching.", "One app. Every match.")}>
        <Tabs tabs={featureTabs} />
        <p className="mt-6 text-center text-xs text-gray-400">{L("Die Screenshots zeigen Demodaten.", "Screenshots show demo data.")}</p>
      </Section>

      <Section eyebrow={L("KI-Lebenszyklus", "AI lifecycle")} title={L("Sechs Schritte von Rohdaten bis zur Bereitstellung", "Six steps from raw data to deployment")}>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {lifecycle.map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-[#f6f7fb] p-7">
              <span className="block text-4xl font-medium tracking-[-0.03em] text-[#e51a59] tabular-nums mb-5">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-semibold mb-1">{t}</h3>
              <p className="text-sm text-gray-600">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" title={L("Sicher, geschützt und EU-gefördert", "Safe, secure and EU-funded")}>
        <div className="grid lg:grid-cols-12 gap-6">
          <img src={`${SMT}smt-dsgvo-datenschutz-laptop.webp`} alt={L("Laptop mit der EU-Datenschutz-Grundverordnung", "Laptop showing the EU General Data Protection Regulation")} loading="lazy" decoding="async" className="lg:col-span-5 w-full h-full min-h-[280px] object-cover rounded-3xl" />
          <div className="lg:col-span-7 grid gap-6">
            {trust.map((t) => (
              <article key={t.t} className={`${card} flex gap-5 p-6`}>
                <span className={iconBox}><Icon d={t.icon} /></span>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{t.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-[15px]">{t.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow={L("Wirkung", "Impact")} title={L("Erfolg mit SMT", "Success with SMT")}>
        <CardGrid items={impact} />
      </Section>

      <FormBlock
        id="demo"
        eyebrow="Demo"
        title={L("SMT live erleben", "See SMT in action")}
        text={L("Möchtest du sehen, wie das Smart Matching Tool deine Organisation unterstützen kann? Schreib uns kurz, wir melden uns bei dir.", "Would you like to see how the Smart Matching Tool can support your organisation? Send us a short message and we'll get back to you.")}
        aside={
          <>
            <ContactLines />
            <p className="mt-8 rounded-2xl bg-white border border-gray-200/80 p-5 flex gap-4 text-xs text-gray-500 leading-relaxed">
              <EuFlag />
              {L(
                "Dieses Projekt wurde mit Mitteln des Asyl-, Migrations- und Integrationsfonds (AMIF) der Europäischen Union im Rahmen des Fördervertrags Nr. 957978 unterstützt.",
                "This project was supported with funds from the European Union's Asylum, Migration and Integration Fund (AMIF) under grant agreement no. 957978."
              )}
            </p>
          </>
        }
      >
        {submitted ? (
          <Thanks title={L("Vielen Dank!", "Thank you!")} text={L(`Wir melden uns in Kürze unter ${form.email} bei dir.`, `We'll get back to you at ${form.email} shortly.`)} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-lg font-semibold">{L("Starte deine Anfrage", "Start your request")}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field id="s-first" label={L("Vorname *", "First name *")}><input id="s-first" required autoComplete="given-name" value={form.first} onChange={set("first")} className={input} /></Field>
              <Field id="s-last" label={L("Nachname *", "Last name *")}><input id="s-last" required autoComplete="family-name" value={form.last} onChange={set("last")} className={input} /></Field>
              <Field id="s-tel" label={L("Telefon *", "Phone *")}><input id="s-tel" type="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} className={input} /></Field>
              <Field id="s-mail" label={L("E-Mail *", "Email *")}><input id="s-mail" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={input} /></Field>
            </div>
            <fieldset>
              <legend className="text-xs font-medium mb-1.5">{L("Bevorzugte Sprache *", "Preferred language *")}</legend>
              <div className="flex flex-wrap gap-2">
                {L(["Englisch", "Türkisch", "Deutsch"], ["English", "Turkish", "German"]).map((l) => {
                  const on = langs.includes(l);
                  return (
                    <label key={l} className={`h-11 px-4 rounded-xl border flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors ${on ? "border-[#e51a59] bg-[#fff8f9] text-[#e51a59]" : "border-gray-200"}`}>
                      <input type="checkbox" className="w-4 h-4 accent-[#e51a59]" checked={on} onChange={() => setLangs(on ? langs.filter((x) => x !== l) : [...langs, l])} />
                      {l}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <Field id="s-msg" label={L("Nachricht *", "Message *")}><textarea id="s-msg" required rows={4} value={form.message} onChange={set("message")} className={`${input} h-auto py-3`} /></Field>
            <Privacy isEn={isEn} checked={privacy} onChange={setPrivacy} smt />
            <button type="submit" className={`${btnPrimary} w-full`}>{L("Absenden", "Send")} <ArrowRightIcon className="w-4 h-4" /></button>
          </form>
        )}
      </FormBlock>

      <FinalCta
        title={L("Bereit, Mentoren und Neuankömmlinge zusammenzubringen?", "Ready to bring mentors and newcomers together?")}
        text={L("Wir zeigen dir das Smart Matching Tool in einer kurzen Demo.", "We'll show you the Smart Matching Tool in a short demo.")}
        cta={L("Demo anfordern", "Request a demo")}
        href="#demo"
        secondary={{ label: L("Kontakt", "Contact"), to: L("/kontakt/", "/contact/") }}
      />
    </div>
  );
}

export default ConsultationPage;
