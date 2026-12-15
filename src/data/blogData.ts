// ============================================================================
// CLARUSWAY BLOG — separate from Ratgeber/Guides
// DE: /blog/<slug>/   ·   EN: /en/blog/<slug>/
// Each post exists in both languages; `pair` links the two versions.
// ============================================================================

export type BlogLang = "de" | "en";
export type BlogCategoryKey = "foerderung" | "karriere" | "lernen" | "it-wissen";

export const BLOG_BASE: Record<BlogLang, string> = { de: "/blog/", en: "/en/blog/" };

export const BLOG_CATEGORIES: { key: BlogCategoryKey; de: string; en: string }[] = [
  { key: "foerderung", de: "Förderung", en: "Funding" },
  { key: "karriere", de: "Karriere", en: "Career" },
  { key: "lernen", de: "Lernen", en: "Learning" },
  { key: "it-wissen", de: "IT-Wissen", en: "Tech know-how" },
];

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  lang: BlogLang;
  pair: string; // slug of the same post in the other language
  category: BlogCategoryKey;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  date: string; // ISO yyyy-mm-dd
  takeaways: string[];
  sections: BlogSection[];
  cta: { title: string; text: string; label: string; to: string };
}

export const BLOG_AUTHOR: Record<BlogLang, { name: string; role: string; bio: string; to: string; linkLabel: string }> = {
  de: {
    name: "Clarusway Redaktion",
    role: "Karriere- & Förderberatung",
    bio: "Die Clarusway Redaktion schreibt gemeinsam mit unseren Dozenten, Mentoren und Förderberatern. Wir erklären, wie der Einstieg in die IT gelingt, wie die staatliche Förderung funktioniert und was dich im Live-Online-Unterricht erwartet.",
    to: "/ueber-uns/",
    linkLabel: "Mehr über Clarusway",
  },
  en: {
    name: "Clarusway Editorial Team",
    role: "Career & funding advisory",
    bio: "The Clarusway editorial team writes together with our instructors, mentors and funding advisors. We explain how to break into IT, how state funding in Germany works and what to expect from live online classes.",
    to: "/about/",
    linkLabel: "More about Clarusway",
  },
};

const D = "2026-12-16";

export const BLOG_POSTS: BlogPost[] = [
  // ------------------------------------------------------------------ 1 DE
  {
    slug: "bildungsgutschein-beantragen-schritt-fuer-schritt",
    lang: "de",
    pair: "how-to-apply-for-a-bildungsgutschein",
    category: "foerderung",
    title: "Bildungsgutschein beantragen: So läuft es Schritt für Schritt",
    excerpt: "Vom ersten Termin bei der Agentur für Arbeit bis zum Kursstart: Welche Schritte nötig sind und wie du dich gut vorbereitest.",
    metaTitle: "Bildungsgutschein beantragen: Schritt-für-Schritt-Anleitung | Clarusway Blog",
    metaDescription: "So beantragst du einen Bildungsgutschein bei Agentur für Arbeit oder Jobcenter: Vorbereitung, Beratungsgespräch, Maßnahmeangebot und Kursstart.",
    image: "/images/bildungsgutschein/beratungsgespraech-agentur-fuer-arbeit-bildungsgutschein.webp",
    imageAlt: "Beratungsgespräch bei der Agentur für Arbeit zum Bildungsgutschein",
    date: D,
    takeaways: [
      "Der Bildungsgutschein wird von der Agentur für Arbeit oder vom Jobcenter ausgestellt (§ 81 SGB III).",
      "Gefördert werden nur AZAV-zertifizierte Weiterbildungen – deshalb brauchst du ein offizielles Maßnahmeangebot.",
      "Ein klares Berufsziel und gute Argumente erhöhen deine Chancen im Beratungsgespräch.",
    ],
    sections: [
      {
        id: "was-ist-der-bildungsgutschein",
        title: "Was ist der Bildungsgutschein?",
        paragraphs: [
          "Mit dem Bildungsgutschein übernimmt die Agentur für Arbeit oder das Jobcenter die Kosten einer beruflichen Weiterbildung – bei Clarusway bis zu 100 % der Lehrgangsgebühren. Er richtet sich an Arbeitsuchende, Arbeitslose und Menschen, denen Arbeitslosigkeit droht.",
          "Wichtig zu wissen: Es handelt sich um eine Ermessensleistung. Deine Beraterin oder dein Berater entscheidet, ob die Weiterbildung für deine Integration in den Arbeitsmarkt notwendig ist. Eine gute Vorbereitung lohnt sich also.",
        ],
      },
      {
        id: "vorbereitung",
        title: "Schritt 1: Ziel klären und vorbereiten",
        paragraphs: [
          "Bevor du den Termin vereinbarst, solltest du wissen, welcher IT-Beruf zu dir passt und warum. Notiere dir, welche Stellen in deiner Region gesucht werden und welche Fähigkeiten dort verlangt werden.",
        ],
        bullets: [
          "Melde dich arbeitsuchend, falls noch nicht geschehen.",
          "Wähle ein konkretes Berufsziel, z. B. Cloud Engineer oder SOC Analyst.",
          "Sammle zwei bis drei passende Stellenanzeigen als Beleg für den Bedarf.",
          "Lass dich kostenlos beraten, wenn du noch unsicher bist, welcher Bereich passt.",
        ],
      },
      {
        id: "massnahmeangebot",
        title: "Schritt 2: Offizielles Maßnahmeangebot einholen",
        paragraphs: [
          "Die Agentur für Arbeit fördert nur Kurse mit AZAV-Zulassung. Für dein Gespräch brauchst du deshalb ein Maßnahmeangebot mit Kursnummer, Dauer und Kosten. Nach deiner Beratung erstellt Clarusway dieses Angebot innerhalb von 24 Stunden.",
          "Mit dem Angebot in der Hand kann deine Beraterin direkt prüfen, ob der Kurs zu deinem Ziel passt – das spart Zeit und Rückfragen.",
        ],
      },
      {
        id: "beratungsgespraech",
        title: "Schritt 3: Das Beratungsgespräch",
        paragraphs: [
          "Im Gespräch geht es darum, ob die Weiterbildung deine Chancen auf eine neue Stelle wirklich verbessert. Erkläre deine Motivation, zeige die Stellenanzeigen und lege das Maßnahmeangebot vor.",
          "Bleib sachlich und konkret: Warum gerade dieser Beruf, warum jetzt, und was bringst du schon mit? Wenn noch Unklarheiten bestehen, kann ein Orientierungskurs über einen AVGS ein sinnvoller Zwischenschritt sein.",
        ],
      },
      {
        id: "kursstart",
        title: "Schritt 4: Gutschein einlösen und starten",
        paragraphs: [
          "Wird der Bildungsgutschein bewilligt, ist er zeitlich befristet. Reiche ihn deshalb zügig beim Bildungsträger ein. Danach steht deinem Start in den Live-Online-Unterricht nichts mehr im Weg – ohne private Kursgebühren.",
        ],
      },
    ],
    cta: {
      title: "Hilfe beim Antrag?",
      text: "Wir begleiten dich vom ersten Gespräch bis zum Maßnahmeangebot – kostenlos und unverbindlich.",
      label: "Kostenlose Beratung",
      to: "/beratung/",
    },
  },
  // ------------------------------------------------------------------ 1 EN
  {
    slug: "how-to-apply-for-a-bildungsgutschein",
    lang: "en",
    pair: "bildungsgutschein-beantragen-schritt-fuer-schritt",
    category: "foerderung",
    title: "How to apply for a Bildungsgutschein, step by step",
    excerpt: "From your first appointment at the Agentur für Arbeit to your first day of class: the steps involved and how to prepare.",
    metaTitle: "How to Apply for a Bildungsgutschein: Step-by-Step | Clarusway Blog",
    metaDescription: "How to get a Bildungsgutschein (education voucher) from the Agentur für Arbeit or Jobcenter: preparation, advisor meeting, course offer and start.",
    image: "/images/bildungsgutschein/job-seeker-counselling-appointment-education-voucher.webp",
    imageAlt: "Job seeker at a counselling appointment about the education voucher",
    date: D,
    takeaways: [
      "The Bildungsgutschein is issued by the Agentur für Arbeit or the Jobcenter (§ 81 SGB III).",
      "Only AZAV-certified training is funded, so you need an official course offer (Maßnahmeangebot).",
      "A clear career goal and solid arguments make your advisor meeting much easier.",
    ],
    sections: [
      {
        id: "what-is-it",
        title: "What is a Bildungsgutschein?",
        paragraphs: [
          "With a Bildungsgutschein (education voucher), the Agentur für Arbeit or the Jobcenter covers the cost of professional training – at Clarusway up to 100 % of the course fees. It is meant for job seekers, unemployed people and anyone at risk of unemployment.",
          "Good to know: it is a discretionary benefit. Your advisor decides whether the training is necessary for your return to the job market, so preparation pays off.",
        ],
      },
      {
        id: "prepare",
        title: "Step 1: Define your goal and prepare",
        paragraphs: [
          "Before you book the appointment, know which IT role fits you and why. Look at which roles are in demand in your region and which skills employers ask for.",
        ],
        bullets: [
          "Register as a job seeker if you haven't already.",
          "Pick a concrete target role, e.g. Cloud Engineer or SOC Analyst.",
          "Collect two or three matching job ads as proof of demand.",
          "Book a free consultation if you are still unsure which field suits you.",
        ],
      },
      {
        id: "course-offer",
        title: "Step 2: Get an official course offer",
        paragraphs: [
          "The Agentur für Arbeit only funds AZAV-certified courses. For your meeting you need a Maßnahmeangebot with the course number, duration and cost. After your consultation, Clarusway prepares this offer within 24 hours.",
          "With the offer in hand, your advisor can check right away whether the course matches your goal – saving time and follow-up questions.",
        ],
      },
      {
        id: "advisor-meeting",
        title: "Step 3: The advisor meeting",
        paragraphs: [
          "The meeting is about whether the training genuinely improves your chances of finding a new job. Explain your motivation, show the job ads and hand over the course offer.",
          "Stay factual and specific: why this role, why now, and what do you already bring? If things are still unclear, an orientation course funded with an AVGS can be a useful first step.",
        ],
      },
      {
        id: "start",
        title: "Step 4: Redeem the voucher and start",
        paragraphs: [
          "Once approved, the Bildungsgutschein is only valid for a limited time, so hand it to the training provider promptly. After that, you can start live online classes – with no private course fees.",
        ],
      },
    ],
    cta: {
      title: "Need help with your application?",
      text: "We support you from the first conversation to your official course offer – free and without obligation.",
      label: "Free consultation",
      to: "/application-form/",
    },
  },

  // ------------------------------------------------------------------ 2 DE
  {
    slug: "avgs-oder-bildungsgutschein-unterschied",
    lang: "de",
    pair: "avgs-vs-bildungsgutschein",
    category: "foerderung",
    title: "AVGS oder Bildungsgutschein? Der Unterschied einfach erklärt",
    excerpt: "Zwei Gutscheine, zwei Ziele: Wann der AVGS passt, wann der Bildungsgutschein – und wie beide zusammenspielen.",
    metaTitle: "AVGS oder Bildungsgutschein? Unterschiede erklärt | Clarusway Blog",
    metaDescription: "AVGS (§ 45 SGB III) und Bildungsgutschein (§ 81 SGB III) im Vergleich: Zweck, Dauer, typische Einsätze und wie du beide nacheinander nutzt.",
    image: "/images/avgs/karriere-coaching-videocall-avgs-gutschein.webp",
    imageAlt: "Karriere-Coaching per Videocall mit AVGS-Gutschein",
    date: D,
    takeaways: [
      "Der AVGS fördert Orientierung und Coaching, der Bildungsgutschein eine ganze Weiterbildung.",
      "Beide werden von Agentur für Arbeit oder Jobcenter ausgestellt.",
      "Ein AVGS-Orientierungskurs verbraucht deinen späteren Bildungsgutschein nicht.",
    ],
    sections: [
      {
        id: "avgs",
        title: "Der AVGS: Orientierung und Coaching",
        paragraphs: [
          "Der Aktivierungs- und Vermittlungsgutschein (AVGS, § 45 SGB III) unterstützt dich dabei, beruflich wieder Fuß zu fassen. Typische Einsätze sind Bewerbungscoaching, Karriereberatung oder ein kurzer Orientierungskurs.",
          "Bei Clarusway ermöglicht der AVGS den 5-wöchigen IT-Orientierungskurs: Du testest Data & KI, Webentwicklung, Cyber Security, Cloud und Software Testing live und erhältst eine persönliche Empfehlung.",
        ],
      },
      {
        id: "bildungsgutschein",
        title: "Der Bildungsgutschein: die komplette Weiterbildung",
        paragraphs: [
          "Der Bildungsgutschein (§ 81 SGB III) finanziert eine vollständige berufliche Weiterbildung mit anerkanntem Abschluss oder Zertifikatsvorbereitung – zum Beispiel AI Engineering, Cloud & DevOps oder Cyber Security über mehrere Monate.",
        ],
      },
      {
        id: "vergleich",
        title: "Die Unterschiede auf einen Blick",
        paragraphs: ["Beide Gutscheine ergänzen sich, decken aber unterschiedliche Phasen ab:"],
        bullets: [
          "Ziel: AVGS = Orientierung und Aktivierung · Bildungsgutschein = berufliche Qualifizierung.",
          "Umfang: AVGS = kurze Maßnahme, z. B. 5 Wochen · Bildungsgutschein = mehrere Monate.",
          "Ergebnis: AVGS = Klarheit und Empfehlung · Bildungsgutschein = neue Fachkompetenz.",
        ],
      },
      {
        id: "kombinieren",
        title: "Beide nacheinander nutzen",
        paragraphs: [
          "Viele Teilnehmende starten mit dem AVGS-Orientierungskurs und beantragen danach mit einer klaren Empfehlung den Bildungsgutschein. Das stärkt dein Gespräch bei der Agentur für Arbeit, weil du nachweisen kannst, dass du den Bereich bereits praktisch ausprobiert hast.",
        ],
      },
    ],
    cta: {
      title: "Welcher Gutschein passt zu dir?",
      text: "Wir prüfen gemeinsam deine Situation und zeigen dir den passenden Förderweg.",
      label: "Kostenlose Beratung",
      to: "/beratung/",
    },
  },
  // ------------------------------------------------------------------ 2 EN
  {
    slug: "avgs-vs-bildungsgutschein",
    lang: "en",
    pair: "avgs-oder-bildungsgutschein-unterschied",
    category: "foerderung",
    title: "AVGS vs. Bildungsgutschein: what's the difference?",
    excerpt: "Two vouchers, two goals: when the AVGS fits, when the Bildungsgutschein does – and how they work together.",
    metaTitle: "AVGS vs. Bildungsgutschein Explained | Clarusway Blog",
    metaDescription: "AVGS (§ 45 SGB III) and Bildungsgutschein (§ 81 SGB III) compared: purpose, length, typical uses and how to use both one after the other.",
    image: "/images/avgs/career-coaching-video-call-avgs-voucher.webp",
    imageAlt: "Career coaching video call funded with an AVGS voucher",
    date: D,
    takeaways: [
      "The AVGS funds orientation and coaching; the Bildungsgutschein funds a full training programme.",
      "Both are issued by the Agentur für Arbeit or the Jobcenter.",
      "An AVGS orientation course does not use up your later Bildungsgutschein.",
    ],
    sections: [
      {
        id: "avgs",
        title: "The AVGS: orientation and coaching",
        paragraphs: [
          "The Aktivierungs- und Vermittlungsgutschein (AVGS, § 45 SGB III) helps you get back on your feet professionally. Typical uses are application coaching, career advice or a short orientation course.",
          "At Clarusway, the AVGS covers the 5-week IT Orientation Course: you try Data & AI, web development, cyber security, cloud and software testing live and receive a personal recommendation.",
        ],
      },
      {
        id: "bildungsgutschein",
        title: "The Bildungsgutschein: the full training",
        paragraphs: [
          "The Bildungsgutschein (§ 81 SGB III) funds a complete professional training programme with certification preparation – for example AI Engineering, Cloud & DevOps or Cyber Security over several months.",
        ],
      },
      {
        id: "comparison",
        title: "The differences at a glance",
        paragraphs: ["Both vouchers complement each other but cover different stages:"],
        bullets: [
          "Goal: AVGS = orientation and activation · Bildungsgutschein = professional qualification.",
          "Scope: AVGS = short programme, e.g. 5 weeks · Bildungsgutschein = several months.",
          "Outcome: AVGS = clarity and a recommendation · Bildungsgutschein = new professional skills.",
        ],
      },
      {
        id: "combine",
        title: "Using both, one after the other",
        paragraphs: [
          "Many learners start with the AVGS orientation course and then apply for the Bildungsgutschein with a clear recommendation. This strengthens your advisor meeting because you can show that you have already tried the field hands-on.",
        ],
      },
    ],
    cta: {
      title: "Which voucher fits you?",
      text: "We look at your situation together and show you the right funding route.",
      label: "Free consultation",
      to: "/application-form/",
    },
  },

  // ------------------------------------------------------------------ 3 DE
  {
    slug: "quereinstieg-it-mit-35",
    lang: "de",
    pair: "switching-to-it-after-35",
    category: "karriere",
    title: "Quereinstieg in die IT mit 35+: realistische Wege",
    excerpt: "Berufserfahrung ist kein Nachteil, sondern ein Vorsprung. So nutzt du sie für deinen Wechsel in die IT.",
    metaTitle: "Quereinstieg in die IT mit 35+: So gelingt der Wechsel | Clarusway Blog",
    metaDescription: "Mit 35 oder 45 in die IT wechseln? Wie du Berufserfahrung nutzt, den passenden Bereich findest und den Quereinstieg mit Förderung planst.",
    image: "/images/it-kurse/quereinsteigerin-live-online-unterricht.webp",
    imageAlt: "Quereinsteigerin im Live-Online-Unterricht",
    date: D,
    takeaways: [
      "Deine bisherige Branche ist ein Plus – viele IT-Rollen brauchen Fachwissen aus der Praxis.",
      "Wähle einen Bereich, der zu deinen Stärken passt, nicht nur zum Trend.",
      "Praxisprojekte und ein GitHub-Portfolio zählen bei Arbeitgebern mehr als das Alter.",
    ],
    sections: [
      {
        id: "erfahrung-als-vorteil",
        title: "Erfahrung als Vorteil",
        paragraphs: [
          "Wer aus Logistik, Handel, Verwaltung oder dem Handwerk kommt, kennt Prozesse und Kundenbedürfnisse. Genau das fehlt vielen reinen Technikprofilen. Eine Data Analystin mit Logistikerfahrung versteht die Zahlen, die sie auswertet; ein Tester aus dem Kundenservice weiß, wo Nutzer stolpern.",
        ],
      },
      {
        id: "bereich-finden",
        title: "Den passenden Bereich finden",
        paragraphs: ["Statt dem lautesten Trend zu folgen, frag dich, was dir liegt:"],
        bullets: [
          "Analytisch und zahlenaffin → AI Engineering / Data Analytics",
          "Kreativ und produktorientiert → Full Stack Entwicklung",
          "Untersuchend und schützend → Cyber Security (SOC)",
          "Systematisch und automatisierend → Cloud & DevOps",
          "Genau und qualitätsbewusst → Software Testing (SDET)",
        ],
      },
      {
        id: "lernen-neben-dem-leben",
        title: "Lernen mit Familie und Verpflichtungen",
        paragraphs: [
          "Ein Vollzeitkurs ist eine echte Umstellung. Hilfreich sind feste Unterrichtszeiten, kleine Gruppen und Mentoren, die bei Fragen sofort helfen. Bei Clarusway findet der Unterricht live von Montag bis Freitag zwischen 09:00 und 16:45 Uhr statt – planbar wie ein Arbeitstag.",
        ],
      },
      {
        id: "bewerbung",
        title: "Bewerben mit Profil",
        paragraphs: [
          "Arbeitgeber wollen sehen, was du kannst. Zeige Abschlussprojekte, beschreibe deinen Wechsel als bewusste Entscheidung und verknüpfe ihn mit deiner bisherigen Erfahrung. So wird aus dem Quereinstieg eine Geschichte, die überzeugt.",
        ],
      },
    ],
    cta: {
      title: "Noch unsicher, welcher Bereich passt?",
      text: "Im 5-wöchigen IT-Orientierungskurs probierst du alle fünf Bereiche live aus – gefördert mit AVGS.",
      label: "Zum Orientierungskurs",
      to: "/it-orientierungskurs/",
    },
  },
  // ------------------------------------------------------------------ 3 EN
  {
    slug: "switching-to-it-after-35",
    lang: "en",
    pair: "quereinstieg-it-mit-35",
    category: "karriere",
    title: "Switching to IT after 35: realistic paths",
    excerpt: "Work experience isn't a disadvantage – it's a head start. Here's how to use it for your move into IT.",
    metaTitle: "Switching to IT After 35: How to Make the Move | Clarusway Blog",
    metaDescription: "Changing careers into IT at 35 or 45? How to use your experience, find the right field and plan a funded career change in Germany.",
    image: "/images/it-courses/it-courses-career-changer-joining-live-online-class.webp",
    imageAlt: "Career changer joining a live online IT class",
    date: D,
    takeaways: [
      "Your previous industry is an asset – many IT roles need hands-on domain knowledge.",
      "Choose a field that fits your strengths, not just the latest trend.",
      "Practical projects and a GitHub portfolio matter more to employers than your age.",
    ],
    sections: [
      {
        id: "experience",
        title: "Experience as an advantage",
        paragraphs: [
          "If you come from logistics, retail, administration or a trade, you understand processes and customer needs – exactly what many purely technical profiles lack. A data analyst with a logistics background understands the numbers she analyses; a tester from customer service knows where users get stuck.",
        ],
      },
      {
        id: "find-your-field",
        title: "Finding the right field",
        paragraphs: ["Instead of following the loudest trend, ask yourself what suits you:"],
        bullets: [
          "Analytical and data-driven → AI Engineering / Data Analytics",
          "Creative and product-focused → Full Stack Development",
          "Investigative and protective → Cyber Security (SOC)",
          "Systematic and automation-minded → Cloud & DevOps",
          "Precise and quality-focused → Software Testing (SDET)",
        ],
      },
      {
        id: "learning-with-life",
        title: "Learning alongside family and commitments",
        paragraphs: [
          "A full-time course is a real change. Fixed class times, small groups and mentors who help right away make it manageable. At Clarusway, classes run live Monday to Friday from 09:00 to 16:45 CET – as predictable as a working day.",
        ],
      },
      {
        id: "applying",
        title: "Applying with a clear profile",
        paragraphs: [
          "Employers want to see what you can do. Show your capstone projects, describe your switch as a deliberate decision and connect it to your previous experience. That turns a career change into a convincing story.",
        ],
      },
    ],
    cta: {
      title: "Not sure which field fits?",
      text: "In the 5-week IT Orientation Course you try all five fields live – funded with an AVGS.",
      label: "IT Orientation Course",
      to: "/it-orientation-course/",
    },
  },

  // ------------------------------------------------------------------ 4 DE
  {
    slug: "it-lebenslauf-tipps",
    lang: "de",
    pair: "it-cv-tips-germany",
    category: "karriere",
    title: "Der IT-Lebenslauf für den deutschen Arbeitsmarkt: 7 Tipps",
    excerpt: "Tabellarisch, projektorientiert, auf den Punkt: Worauf Recruiter bei IT-Bewerbungen in Deutschland achten.",
    metaTitle: "IT-Lebenslauf: 7 Tipps für Bewerbungen in Deutschland | Clarusway Blog",
    metaDescription: "So schreibst du einen IT-Lebenslauf für den deutschen Arbeitsmarkt: Aufbau, Projekte, Skills, GitHub und typische Fehler beim Quereinstieg.",
    image: "/images/avgs/lebenslauf-optimieren-karriereberatung.webp",
    imageAlt: "Karriereberaterin optimiert einen Lebenslauf mit einer Bewerberin",
    date: D,
    takeaways: [
      "Ein bis zwei Seiten, tabellarisch und rückwärts chronologisch.",
      "Projekte mit Ergebnis zeigen mehr als eine lange Tool-Liste.",
      "Passe Lebenslauf und Anschreiben an jede Stellenanzeige an.",
    ],
    sections: [
      {
        id: "aufbau",
        title: "Der richtige Aufbau",
        paragraphs: [
          "In Deutschland ist der tabellarische Lebenslauf Standard: die aktuellste Station zuerst, klare Zeitangaben, kurze Stichpunkte. Für IT-Rollen reichen meist ein bis zwei Seiten.",
        ],
      },
      {
        id: "sieben-tipps",
        title: "7 Tipps, die den Unterschied machen",
        paragraphs: ["Diese Punkte fallen Recruitern bei IT-Bewerbungen besonders auf:"],
        bullets: [
          "Ein kurzes Profil oben: wer du bist, welche Rolle du suchst, was du mitbringst.",
          "Ein eigener Abschnitt für Projekte – mit Aufgabe, Werkzeugen und Ergebnis.",
          "Skills gruppiert nach Bereichen (z. B. Sprachen, Cloud, Tools) statt einer langen Liste.",
          "Links zu GitHub, Portfolio oder LinkedIn, die auch wirklich gepflegt sind.",
          "Zertifikate mit Datum, z. B. AWS, CompTIA oder ISTQB.",
          "Frühere Berufe so beschreiben, dass Übertragbares sichtbar wird.",
          "Für jede Stelle anpassen: Schlüsselbegriffe aus der Anzeige aufgreifen.",
        ],
      },
      {
        id: "quereinstieg",
        title: "Den Quereinstieg erklären",
        paragraphs: [
          "Lücken oder Branchenwechsel sind kein Problem, wenn du sie erklärst. Ein Satz wie „Seit 2026 Weiterbildung zum Cloud Engineer, davor 8 Jahre Logistikplanung“ macht deinen Weg sofort nachvollziehbar.",
        ],
      },
      {
        id: "feedback",
        title: "Feedback einholen",
        paragraphs: [
          "Lass deinen Lebenslauf von jemandem lesen, der Bewerbungen in der IT kennt. Bei Clarusway gehören Bewerbungstraining, LinkedIn-Optimierung und Probe-Fachgespräche zum Karriere-Support.",
        ],
      },
    ],
    cta: {
      title: "Bewerbung mit Rückenwind",
      text: "Unser Karriere-Support begleitet dich bis zur Anstellung – mit Bewerbungstraining und Probe-Interviews.",
      label: "Karriere-Management ansehen",
      to: "/karriere-management/",
    },
  },
  // ------------------------------------------------------------------ 4 EN
  {
    slug: "it-cv-tips-germany",
    lang: "en",
    pair: "it-lebenslauf-tipps",
    category: "karriere",
    title: "Writing an IT CV for the German job market: 7 tips",
    excerpt: "Tabular, project-focused and to the point: what recruiters look for in IT applications in Germany.",
    metaTitle: "IT CV for Germany: 7 Tips | Clarusway Blog",
    metaDescription: "How to write an IT CV for the German job market: structure, projects, skills, GitHub and common mistakes when changing careers.",
    image: "/images/avgs/coach-reviewing-german-cv-with-client.webp",
    imageAlt: "Coach reviewing a German CV with a client",
    date: D,
    takeaways: [
      "One to two pages, tabular and in reverse chronological order.",
      "Projects with results say more than a long list of tools.",
      "Tailor your CV and cover letter to every job ad.",
    ],
    sections: [
      {
        id: "structure",
        title: "The right structure",
        paragraphs: [
          "In Germany, the tabular CV (Lebenslauf) is standard: most recent role first, clear dates, short bullet points. For IT roles, one to two pages are usually enough.",
        ],
      },
      {
        id: "seven-tips",
        title: "7 tips that make the difference",
        paragraphs: ["These points stand out to recruiters in IT applications:"],
        bullets: [
          "A short profile at the top: who you are, which role you want, what you bring.",
          "A dedicated projects section – with task, tools and outcome.",
          "Skills grouped by area (e.g. languages, cloud, tools) instead of one long list.",
          "Links to GitHub, a portfolio or LinkedIn that are actually kept up to date.",
          "Certifications with dates, e.g. AWS, CompTIA or ISTQB.",
          "Describe previous jobs so that transferable skills are visible.",
          "Tailor it to each role: reuse key terms from the job ad.",
        ],
      },
      {
        id: "career-change",
        title: "Explaining your career change",
        paragraphs: [
          "Gaps or a change of industry are fine if you explain them. A line such as “Since 2026 training as a Cloud Engineer, previously 8 years in logistics planning” makes your path clear at a glance.",
        ],
      },
      {
        id: "feedback",
        title: "Get feedback",
        paragraphs: [
          "Have your CV read by someone who knows IT hiring. At Clarusway, application training, LinkedIn optimisation and mock technical interviews are part of the career support.",
        ],
      },
    ],
    cta: {
      title: "Apply with backup",
      text: "Our career support stays with you until you're hired – with application training and mock interviews.",
      label: "See career management",
      to: "/career-management/",
    },
  },

  // ------------------------------------------------------------------ 5 DE
  {
    slug: "live-online-unterricht-vs-videokurse",
    lang: "de",
    pair: "live-online-classes-vs-video-courses",
    category: "lernen",
    title: "Live-Online-Unterricht oder Videokurs: Was bringt mehr?",
    excerpt: "Selbstlernvideos sind flexibel, Live-Unterricht ist verbindlich. Welche Form dich wirklich ans Ziel bringt.",
    metaTitle: "Live-Online-Unterricht vs. Videokurse im Vergleich | Clarusway Blog",
    metaDescription: "Live-Online-Unterricht und Selbstlernvideos im Vergleich: Struktur, Austausch, Motivation und Praxisprojekte – und was das für deinen IT-Einstieg bedeutet.",
    image: "/images/home/live-online-it-training-hands-on.webp",
    imageAlt: "Praxisnaher Live-Online-Unterricht in der IT-Weiterbildung",
    date: D,
    takeaways: [
      "Videokurse sind flexibel, aber du lernst allein.",
      "Live-Unterricht bietet feste Struktur, direkte Fragen und Teamarbeit.",
      "Für einen Berufswechsel zählen Verbindlichkeit und Praxisprojekte.",
    ],
    sections: [
      {
        id: "videokurse",
        title: "Selbstlernvideos: flexibel, aber einsam",
        paragraphs: [
          "Videokurse kannst du jederzeit ansehen und pausieren. Für einzelne Tools oder Auffrischungen sind sie ideal. Bei einem kompletten Berufswechsel fehlt jedoch oft die Struktur – und wer bei einem Fehler festhängt, bleibt allein damit.",
        ],
      },
      {
        id: "live-unterricht",
        title: "Live-Online-Unterricht: verbindlich und interaktiv",
        paragraphs: [
          "Im Live-Unterricht stellst du Fragen sofort, arbeitest in Gruppen und bekommst Feedback zu deinem Code. Bei Clarusway lernen maximal 15 Teilnehmende pro Klasse, begleitet von Dozenten, Mentoren und Teaching Assistants.",
        ],
        bullets: [
          "Feste Zeiten: Montag bis Freitag, 09:00–16:45 Uhr",
          "Tägliche Mentor-Sprechstunden und Code Reviews",
          "Team- und Abschlussprojekte für dein GitHub-Portfolio",
        ],
      },
      {
        id: "was-passt",
        title: "Was passt zu dir?",
        paragraphs: [
          "Wenn du neben dem Job einzelne Fähigkeiten auffrischen willst, reichen Videos oft aus. Wenn du in wenigen Monaten in einen neuen Beruf wechseln willst, hilft dir der Rahmen eines Live-Kurses, dranzubleiben – und die Gruppe motiviert an Tagen, an denen es schwer wird.",
        ],
      },
    ],
    cta: {
      title: "Live dabei sein",
      text: "Vergleiche alle Live-Online-Weiterbildungen – 100 % förderfähig mit Bildungsgutschein.",
      label: "Alle IT-Kurse",
      to: "/it-kurse/",
    },
  },
  // ------------------------------------------------------------------ 5 EN
  {
    slug: "live-online-classes-vs-video-courses",
    lang: "en",
    pair: "live-online-unterricht-vs-videokurse",
    category: "lernen",
    title: "Live online classes vs. video courses: which works better?",
    excerpt: "Self-paced videos are flexible, live classes keep you on track. Which format actually gets you to your goal.",
    metaTitle: "Live Online Classes vs. Video Courses | Clarusway Blog",
    metaDescription: "Live online classes and self-paced video courses compared: structure, interaction, motivation and projects – and what it means for your move into IT.",
    image: "/images/it-courses/it-courses-mentor-helping-learner-with-code.webp",
    imageAlt: "Mentor helping a learner with code in a live class",
    date: D,
    takeaways: [
      "Video courses are flexible, but you learn alone.",
      "Live classes give you structure, instant answers and teamwork.",
      "For a career change, commitment and real projects matter most.",
    ],
    sections: [
      {
        id: "video-courses",
        title: "Self-paced videos: flexible but solitary",
        paragraphs: [
          "You can watch and pause video courses whenever you like. They are ideal for a single tool or a refresher. For a full career change, however, structure is often missing – and when you get stuck on an error, you are on your own.",
        ],
      },
      {
        id: "live-classes",
        title: "Live online classes: committed and interactive",
        paragraphs: [
          "In live classes you ask questions straight away, work in groups and get feedback on your code. At Clarusway, there are at most 15 learners per class, supported by instructors, mentors and teaching assistants.",
        ],
        bullets: [
          "Fixed times: Monday to Friday, 09:00–16:45 CET",
          "Daily mentor office hours and code reviews",
          "Team and capstone projects for your GitHub portfolio",
        ],
      },
      {
        id: "what-fits",
        title: "What fits you?",
        paragraphs: [
          "If you want to brush up on specific skills alongside your job, videos are often enough. If you want to switch to a new profession within a few months, the framework of a live course helps you stay on track – and the group keeps you going on the hard days.",
        ],
      },
    ],
    cta: {
      title: "Join a live class",
      text: "Compare all live online programmes – 100 % fundable with a Bildungsgutschein.",
      label: "All IT courses",
      to: "/it-courses/",
    },
  },

  // ------------------------------------------------------------------ 6 DE
  {
    slug: "welcher-it-bereich-passt-zu-mir",
    lang: "de",
    pair: "which-it-field-suits-me",
    category: "it-wissen",
    title: "Welcher IT-Bereich passt zu mir? Fünf Felder im Überblick",
    excerpt: "Daten, Web, Sicherheit, Cloud oder Testing: was in den fünf Kernbereichen täglich passiert und wem sie liegen.",
    metaTitle: "Welcher IT-Bereich passt zu mir? 5 Felder im Überblick | Clarusway Blog",
    metaDescription: "AI Engineering, Full Stack, Cyber Security, Cloud & DevOps und Software Testing im Überblick: typische Aufgaben, Werkzeuge und wem welcher Bereich liegt.",
    image: "/images/it-orientierungskurs/it-karrierepfade-brainstorming-haftnotizen.webp",
    imageAlt: "Brainstorming zu IT-Karrierepfaden mit Haftnotizen",
    date: D,
    takeaways: [
      "Jeder der fünf Bereiche hat einen eigenen Arbeitsalltag.",
      "Deine Stärken sind ein besserer Wegweiser als Gehaltslisten.",
      "Ausprobieren schlägt Grübeln – am besten live und praktisch.",
    ],
    sections: [
      {
        id: "ai-data",
        title: "AI Engineering & Data",
        paragraphs: [
          "Hier dreht sich alles um Daten: aufbereiten, auswerten, visualisieren und mit Machine Learning und KI-Agenten nutzbar machen. Typische Werkzeuge sind Python, SQL und Power BI. Passt zu dir, wenn du gern Muster findest und Fragen mit Zahlen beantwortest.",
        ],
      },
      {
        id: "full-stack",
        title: "Full Stack Entwicklung",
        paragraphs: [
          "Full Stack Entwickler bauen komplette Webanwendungen – von der Oberfläche mit React bis zum Backend mit Node.js und Datenbank. Passt zu dir, wenn du gern etwas Sichtbares erschaffst.",
        ],
      },
      {
        id: "cyber-security",
        title: "Cyber Security",
        paragraphs: [
          "Im Security Operations Center (SOC) analysierst du Warnmeldungen, untersuchst Vorfälle und schützt Systeme. Passt zu dir, wenn du gern nachforschst und Verantwortung übernimmst.",
        ],
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps",
        paragraphs: [
          "Cloud- und DevOps-Engineers stellen Infrastruktur auf AWS oder Azure bereit und automatisieren sie mit Docker, Kubernetes und CI/CD. Passt zu dir, wenn du Systeme verstehen und Abläufe verbessern willst.",
        ],
      },
      {
        id: "software-testing",
        title: "Software Testing (SDET)",
        paragraphs: [
          "Tester und SDETs sichern die Qualität von Software – manuell und mit automatisierten Tests in Selenium, Cypress oder Playwright. Passt zu dir, wenn du genau arbeitest und Fehler aufspüren willst.",
        ],
      },
      {
        id: "ausprobieren",
        title: "Am besten: ausprobieren",
        paragraphs: [
          "Im IT-Orientierungskurs lernst du in fünf Wochen alle fünf Bereiche praktisch kennen und erhältst eine persönliche Empfehlung für deinen Antrag auf einen Bildungsgutschein.",
        ],
      },
    ],
    cta: {
      title: "Alle fünf Bereiche testen",
      text: "5 Wochen, 5 IT-Bereiche, live und praxisnah – 100 % gefördert mit AVGS.",
      label: "Zum Orientierungskurs",
      to: "/it-orientierungskurs/",
    },
  },
  // ------------------------------------------------------------------ 6 EN
  {
    slug: "which-it-field-suits-me",
    lang: "en",
    pair: "welcher-it-bereich-passt-zu-mir",
    category: "it-wissen",
    title: "Which IT field suits me? Five fields at a glance",
    excerpt: "Data, web, security, cloud or testing: what daily work looks like in the five core fields and who they suit.",
    metaTitle: "Which IT Field Suits Me? 5 Fields at a Glance | Clarusway Blog",
    metaDescription: "AI Engineering, Full Stack, Cyber Security, Cloud & DevOps and Software Testing compared: typical tasks, tools and who each field suits.",
    image: "/images/it-orientation-course/brainstorming-it-career-paths-sticky-notes.webp",
    imageAlt: "Brainstorming IT career paths with sticky notes",
    date: D,
    takeaways: [
      "Each of the five fields has its own day-to-day work.",
      "Your strengths are a better guide than salary lists.",
      "Trying beats overthinking – ideally live and hands-on.",
    ],
    sections: [
      {
        id: "ai-data",
        title: "AI Engineering & Data",
        paragraphs: [
          "This field is all about data: preparing, analysing, visualising and putting it to work with machine learning and AI agents. Typical tools are Python, SQL and Power BI. It suits you if you enjoy spotting patterns and answering questions with numbers.",
        ],
      },
      {
        id: "full-stack",
        title: "Full Stack Development",
        paragraphs: [
          "Full stack developers build complete web applications – from the React interface to the Node.js backend and database. It suits you if you like creating something visible.",
        ],
      },
      {
        id: "cyber-security",
        title: "Cyber Security",
        paragraphs: [
          "In a Security Operations Center (SOC) you analyse alerts, investigate incidents and protect systems. It suits you if you like investigating and taking responsibility.",
        ],
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps",
        paragraphs: [
          "Cloud and DevOps engineers provision infrastructure on AWS or Azure and automate it with Docker, Kubernetes and CI/CD. It suits you if you want to understand systems and improve how things run.",
        ],
      },
      {
        id: "software-testing",
        title: "Software Testing (SDET)",
        paragraphs: [
          "Testers and SDETs safeguard software quality – manually and with automated tests in Selenium, Cypress or Playwright. It suits you if you work precisely and like hunting down bugs.",
        ],
      },
      {
        id: "try-it",
        title: "Best of all: try it",
        paragraphs: [
          "In the IT Orientation Course you get hands-on with all five fields in five weeks and receive a personal recommendation for your Bildungsgutschein application.",
        ],
      },
    ],
    cta: {
      title: "Test all five fields",
      text: "5 weeks, 5 IT fields, live and hands-on – 100 % funded with an AVGS.",
      label: "IT Orientation Course",
      to: "/it-orientation-course/",
    },
  },
];

export function getBlogPosts(lang: BlogLang): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.lang === lang);
}

export function getBlogPost(lang: BlogLang, slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.lang === lang && p.slug === slug);
}

export function blogPostPath(post: BlogPost): string {
  return `${BLOG_BASE[post.lang]}${post.slug}/`;
}

export function blogCategoryLabel(key: BlogCategoryKey, lang: BlogLang): string {
  const c = BLOG_CATEGORIES.find((x) => x.key === key);
  return c ? c[lang] : key;
}

export function blogReadMinutes(post: BlogPost): number {
  const words = [post.excerpt, ...post.takeaways, ...post.sections.flatMap((s) => [s.title, ...s.paragraphs, ...(s.bullets || [])])]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatBlogDate(iso: string, lang: BlogLang): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}
