export interface GuideSection {
  id: string;
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  h3Cards?: { title: string; desc: string }[];
}

export interface GuideArticleData {
  slug: string;
  lang: "de" | "en";
  cluster: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  author: string;
  updatedAt: string;
  readTime: string;
  introParagraph1: string;
  introCourseLinkLabel: string;
  introCourseLinkTo: string;
  introFundingLinkLabel: string;
  introFundingLinkTo: string;
  introParagraph2: string;
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  ctaCourseTitle: string;
  ctaCourseDesc: string;
  ctaCourseTo: string;
  relatedSlugs: string[];
}

export const DE_GUIDES: Record<string, GuideArticleData> = {
  "quereinstieg-it": {
    slug: "quereinstieg-it",
    lang: "de",
    cluster: "Orientierung & Förderung",
    badge: "Karriere-Ratgeber",
    metaTitle: "Quereinstieg in die IT, Wege, Berufe und Förderung | Clarusway",
    metaDescription:
      "So gelingt der Quereinstieg in die IT ohne Informatikstudium: Die besten Einstiegsberufe und 100 % Förderung mit Bildungsgutschein.",
    h1: "Wege, Voraussetzungen und Förderung für den Quereinstieg in die IT",
    author: "Clarusway Fachredaktion",
    updatedAt: "22. Oktober 2026",
    readTime: "7 Min. Lesezeit",
    introParagraph1:
      "Ein beruflicher Neustart in der IT ist auch ohne Informatikstudium realistisch — vorausgesetzt, du wählst ein klar abgegrenztes Berufsbild und baust praktische Projekterfahrung auf.",
    introCourseLinkLabel: "IT-Orientierungskurs und unsere geförderten IT-Kurse",
    introCourseLinkTo: "/it-kurse/",
    introFundingLinkLabel: "IT-Weiterbildung mit Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "In diesem Ratgeber vergleichen wir die zugänglichsten IT-Berufe für Quereinsteiger in Deutschland, zeigen konkrete Anforderungen und Einstiegsperspektiven und erklären, wie die Agentur für Arbeit oder das Jobcenter deine Qualifizierung zu 100 % übernimmt.",
    tableTitle: "Die 5 besten IT-Berufe für Quereinsteiger im Vergleich",
    tableHeaders: ["IT-Beruf", "Mathe-Anteil", "Typische Einstiegsdauer", "Typische Einstiegsrolle"],
    tableRows: [
      ["Data Analyst", "Mittel (Statistik & SQL)", "13 Wochen (Vollzeit)", "Junior Data Analyst / BI Specialist"],
      ["Full Stack / Frontend Entwickler", "Niedrig (Logik & Code)", "3 – 9 Monate", "Junior Frontend / Full Stack Developer"],
      ["SOC Analyst (Cyber Security)", "Niedrig (Analyse & Prozesse)", "4 – 6 Monate", "Junior SOC Analyst (Tier 1)"],
      ["Cloud & DevOps Engineer", "Niedrig (Systeme & Automatisierung)", "3 – 10 Monate", "Junior Cloud / DevOps Engineer"],
      ["Software Tester (SDET)", "Niedrig (Struktur & Qualität)", "4 – 6 Monate", "Junior QA Automation Engineer"],
    ],
    sections: [
      {
        id: "warum-quereinstieg",
        h2: "Warum der IT-Arbeitsmarkt Quereinsteiger sucht",
        paragraphs: [
          "Laut Branchenverband Bitkom fehlen in Deutschland zehntausende IT-Fachkräfte quer durch alle Wirtschaftszweige. Arbeitgeber achten bei Junior-Bewerbungen zunehmend auf nachweisbare Praxisprojekte (GitHub-Portfolio), Zertifizierungen (z. B. AWS SAA-C03 oder CompTIA Security+) und die Fähigkeit, sich schnell in moderne KI-gestützte Arbeitsabläufe einzuarbeiten.",
        ],
        bullets: [
          "Branchenwissen aus deinem bisherigen Beruf (z. B. Finanzen, Logistik, Marketing oder Verwaltung) ist in Data- und IT-Projekten ein echter Pluspunkt.",
          "Durch strukturierte Live-Weiterbildungen baust du in wenigen Monaten genau das Portfolio auf, das Personalabteilungen prüfen.",
        ],
      },
      {
        id: "welcher-beruf",
        h2: "Welcher IT-Beruf passt zu deinen Stärken?",
        paragraphs: [
          "Statt blind irgendeine Programmiersprache zu lernen, solltest du deine Wahl an deinen persönlichen Stärken ausrichten:",
        ],
        h3Cards: [
          {
            title: "Analytisch & Zahlenaffin → Data Analytics & AI Engineering",
            desc: "Du arbeitest gerne mit Tabellen, erkennst Muster und möchtest mit Python, SQL und Power BI Geschäftsentscheidungen unterstützen.",
          },
          {
            title: "Kreativ & Produktorientiert → Full Stack Webentwicklung",
            desc: "Du möchtest sichtbare Webanwendungen von der Benutzeroberfläche (React) bis zur Datenbank (Node.js, PostgreSQL) entwickeln.",
          },
          {
            title: "Wachsam & Systematisch → Cyber Security (SOC Analyst)",
            desc: "Du schützt Systeme, untersuchst Sicherheitsvorfälle im SIEM-Labor und wehrst Cyberangriffe ab.",
          },
          {
            title: "Infrastruktur & Automatisierung → AWS Cloud & DevOps",
            desc: "Du baust skalierbare Server- und Container-Umgebungen auf AWS, Docker, Kubernetes und Terraform.",
          },
        ],
      },
      {
        id: "foerderung",
        h2: "100 % Förderung über Bildungsgutschein oder AVGS",
        paragraphs: [
          "Wenn du arbeitssuchend oder arbeitslos gemeldet bist, musst du die Kosten für deinen Quereinstieg nicht selbst tragen. Über einen AVGS kannst du zunächst den 5-wöchigen IT-Orientierungskurs besuchen und anschließend mit einem Bildungsgutschein deine Hauptweiterbildung zu 100 % finanzieren lassen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Bin ich mit 35 oder 45 Jahren zu alt für einen Quereinstieg in die IT?",
        a: "Nein. Viele unserer erfolgreichen Absolventinnen und Absolventen wechseln zwischen 30 und 50 Jahren in die IT. Deine bisherige Berufserfahrung, Zuverlässigkeit und Kommunikationsstärke werden von Arbeitgebern sehr geschätzt.",
      },
      {
        q: "Reicht eine Weiterbildung ohne Informatikstudium für den ersten IT-Job?",
        a: "Ja, sofern die Weiterbildung praxisnah ist und du reale Projekte sowie anerkannte Zertifikate vorweisen kannst.",
      },
    ],
    ctaCourseTitle: "Starte mit dem IT-Orientierungskurs oder deinem Wunschprogramm",
    ctaCourseDesc:
      "Finde im kostenlosen Beratungsgespräch heraus, welcher IT-Pfad zu deinem Profil passt und wie du 100 % Förderung erhältst.",
    ctaCourseTo: "/it-orientierungskurs/",
    relatedSlugs: ["weiterbildung-arbeitsagentur", "data-analyst", "soc-analyst"],
  },

  "weiterbildung-arbeitsagentur": {
    slug: "weiterbildung-arbeitsagentur",
    lang: "de",
    cluster: "Orientierung & Förderung",
    badge: "Förder-Ratgeber",
    metaTitle: "Weiterbildung über Arbeitsagentur & Jobcenter | Clarusway",
    metaDescription:
      "So beantragst du eine geförderte IT-Weiterbildung bei der Agentur für Arbeit oder dem Jobcenter: Voraussetzungen, Ablauf und Argumente für das Gespräch.",
    h1: "So klappt die geförderte Weiterbildung über Arbeitsagentur und Jobcenter",
    author: "Clarusway Förderberatung",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Die Agentur für Arbeit und die Jobcenter gehören zu den wichtigsten Förderern beruflicher Weiterbildung in Deutschland. Über den Bildungsgutschein (§ 81 SGB III) werden AZAV-zertifizierte IT-Weiterbildungen zu 100 % finanziert.",
    introCourseLinkLabel: "AZAV-zertifizierten IT-Weiterbildungen",
    introCourseLinkTo: "/it-kurse/",
    introFundingLinkLabel: "Bildungsgutschein Schritt für Schritt beantragen",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier erfährst du, wer für dich zuständig ist, welche Unterlagen deine Vermittlungsfachkraft benötigt und wie du deinen Antrag überzeugend begründest.",
    tableTitle: "Agentur für Arbeit vs. Jobcenter: Wer ist zuständig?",
    tableHeaders: ["Behörde", "Leistungsbezug", "Förderinstrumente", "Gesetzliche Grundlage"],
    tableRows: [
      ["Agentur für Arbeit", "Arbeitslosengeld I (ALG I) oder arbeitssuchend ohne Leistungsbezug", "Bildungsgutschein, AVGS, QCG", "SGB III (§ 45, § 81, § 82)"],
      ["Jobcenter", "Bürgergeld (Grundsicherung für Arbeitsuchende)", "Bildungsgutschein, AVGS, Weiterbildungsgeld", "SGB II i. V. m. SGB III"],
    ],
    sections: [
      {
        id: "vorbereitung",
        h2: "Wie du deine Vermittlungsfachkraft überzeugst",
        paragraphs: [
          "Ein Bildungsgutschein ist eine Kann-Leistung. Deine Chancen steigen erheblich, wenn du gut vorbereitet in den Termin gehst und zeigst, dass du dich intensiv mit dem Arbeitsmarkt beschäftigt hast.",
        ],
        bullets: [
          "Bringe das offizielle Clarusway-Maßnahmeangebot (mit AZAV-Maßnahmenummer) direkt zum Termin mit.",
          "Drucke 5 bis 10 aktuelle Stellenanzeigen für deinen Zielberuf (z. B. Data Analyst, SOC Analyst oder Cloud Engineer) aus.",
          "Erkläre sachlich, warum eine Rückkehr in deinen alten Beruf schwierig ist oder warum dir aktuelle IT-Qualifikationen fehlen.",
        ],
      },
      {
        id: "weiterbildungsgeld",
        h2: "Finanzielle Absicherung während der Weiterbildung",
        paragraphs: [
          "Während einer Vollzeit-Weiterbildung mit Bildungsgutschein läuft dein Arbeitslosengeld I oder Bürgergeld weiter. Zusätzlich kann bei abschlussorientierten oder zertifizierten Maßnahmen ein monatliches Weiterbildungsgeld gezahlt werden.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie schnell stellt Clarusway das Maßnahmeangebot für meinen Termin aus?",
        a: "Innerhalb von 24 Stunden nach deinem kostenlosen Beratungsgespräch erhältst du dein fertiges PDF-Maßnahmeangebot per E-Mail.",
      },
      {
        q: "Kann ich den Bildungsgutschein auch bei drohender Arbeitslosigkeit erhalten?",
        a: "Ja. Sobald dein befristeter Vertrag ausläuft oder eine Kündigung ausgesprochen wurde und du dich arbeitssuchend meldest, kann eine Förderung geprüft werden.",
      },
    ],
    ctaCourseTitle: "Kostenloses Maßnahmeangebot in 24 Stunden erhalten",
    ctaCourseDesc:
      "Buche dein unverbindliches Beratungsgespräch — wir bereiten alle Unterlagen für deinen Termin bei Arbeitsagentur oder Jobcenter vor.",
    ctaCourseTo: "/bildungsgutschein/",
    relatedSlugs: ["quereinstieg-it", "ai-engineer", "devops-engineer"],
  },

  "ai-engineer": {
    slug: "ai-engineer",
    lang: "de",
    cluster: "KI & Data Science",
    badge: "Berufsratgeber (KI & Data)",
    metaTitle: "AI Engineer werden, Aufgaben, Fähigkeiten und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein AI Engineer? Aufgaben, Unterschied zum Data Scientist, gefragte Skills (LLMs, RAG, Agentic AI) und Einstieg in Deutschland.",
    h1: "Was macht ein AI Engineer? Aufgaben, Fähigkeiten und Einstieg",
    author: "Clarusway Data & AI Team",
    updatedAt: "22. Oktober 2026",
    readTime: "7 Min. Lesezeit",
    introParagraph1:
      "Der AI Engineer gehört seit dem Durchbruch großer Sprachmodelle (LLMs) und autonomer KI-Agenten zu den am stärksten nachgefragten IT-Berufen in Deutschland. Während klassische Data Scientists vor allem statistische Modelle trainieren, integriert der AI Engineer moderne KI-Modelle, RAG-Pipelines und Agenten-Systeme direkt in produktive Unternehmenssoftware.",
    introCourseLinkLabel: "AI Engineer Weiterbildung (Data Science & Agentic AI)",
    introCourseLinkTo: "/it-kurse/ai-engineer-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein zu 100 % fördern lassen",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "In diesem Leitfaden erfährst du, welche Werkzeuge ein AI Engineer beherrschen muss, wie sich das Berufsbild vom Data Analyst und Data Scientist unterscheidet und welche Gehälter in Deutschland gezahlt werden.",
    tableTitle: "Data Analyst vs. Data Scientist vs. AI Engineer im Vergleich",
    tableHeaders: ["Rolle", "Hauptfokus", "Wichtigste Tools", "Typische Praxisprojekte"],
    tableRows: [
      ["Data Analyst", "Geschäftsdaten auswerten & Dashboards bauen", "SQL, Python (Pandas), Power BI, Tableau", "Interaktives BI-Dashboard"],
      ["Data Scientist", "Statistische Modelle & Machine Learning trainieren", "Python, Scikit-Learn, XGBoost, Statistik", "ML-Klassifikationsmodell"],
      ["AI Engineer", "LLMs, RAG-Systeme & Agentic AI in Produktion bringen", "PyTorch, LangChain, LangGraph, MCP, AWS Bedrock", "Multi-Agent System & RAG"],
    ],
    sections: [
      {
        id: "aufgaben",
        h2: "Was macht ein AI Engineer im Berufsalltag?",
        paragraphs: [
          "Ein AI Engineer bildet die Brücke zwischen moderner KI-Forschung und stabiler Softwareentwicklung. Typische Aufgaben in deutschen Technologie- und Industrieunternehmen sind:",
        ],
        bullets: [
          "Aufbau von Retrieval-Augmented-Generation-Systemen (RAG) mit Vektordatenbanken (Chroma, Pinecone, Qdrant), damit KI-Assistenten sicher auf internes Unternehmenswissen zugreifen.",
          "Entwicklung mehrstufiger Agentic-AI-Workflows mit LangGraph, CrewAI und dem Model Context Protocol (MCP).",
          "Feinabstimmung (Fine-Tuning mit LoRA/QLoRA), Evaluierung (RAGAS) und Absicherung (Guardrails) von Sprachmodellen.",
          "Bereitstellung skalierbarer KI-Schnittstellen über FastAPI, Docker und Cloud-Plattformen wie AWS Bedrock.",
        ],
      },
      {
        id: "weg-zum-beruf",
        h2: "Wie gelingt der Einstieg als AI Engineer?",
        paragraphs: [
          "Bei Clarusway führt dich die 32-wöchige AI Engineer Weiterbildung in drei aufeinander aufbauenden Modulen (Data Analytics -> Machine Learning -> Agentic AI) ans Ziel. Wer bereits Python- und SQL-Kenntnisse besitzt, kann über eine Einstufungsprüfung direkt in Modul 2 oder Modul 3 starten.",
        ],
      },
    ],
    faqs: [
      {
        q: "Brauche ich Vorkenntnisse für den Einstieg in AI Engineering?",
        a: "Im durchgehenden 33-Wochen-Pfad bei Clarusway startest du ab Modul 1 ohne Programmiervorkenntnisse. Mit Vorwissen steigst du nach Einstufungsprüfung direkt in Modul 2 oder 3 ein.",
      },
      {
        q: "Kann ich die Weiterbildung zum AI Engineer mit Bildungsgutschein machen?",
        a: "Ja. Sowohl das 33-wöchige Gesamtprogramm als auch der Direkteinstieg in Modul 2 oder Modul 3 sind AZAV-zertifiziert und zu 100 % über einen Bildungsgutschein förderbar.",
      },
    ],
    ctaCourseTitle: "AI Engineer Weiterbildung: Von Data Analytics bis Agentic AI",
    ctaCourseDesc:
      "33 Wochen Vollzeit (oder modularer Direkteinstieg ab Modul 2/3) — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/ai-engineer-weiterbildung/",
    relatedSlugs: ["data-analyst", "agentic-ai"],
  },

  "data-analyst": {
    slug: "data-analyst",
    lang: "de",
    cluster: "KI & Data Science",
    badge: "Berufsratgeber (Data)",
    metaTitle: "Data Analyst werden, Aufgaben, Voraussetzungen und Quereinstieg | Clarusway",
    metaDescription:
      "Was macht ein Data Analyst? Alles zu Aufgaben, Skills (SQL, Python, Power BI) und dem geförderten Quereinstieg in 13 Wochen mit Bildungsgutschein.",
    h1: "So wird man Data Analyst, auch als Quereinsteiger",
    author: "Clarusway Data & AI Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Data Analysts übersetzen Rohdaten in verständliche Entscheidungsgrundlagen für Unternehmen. Weil nahezu jede Branche — vom E-Commerce bis zum Mittelstand — datengetrieben arbeitet, eignet sich das Berufsbild hervorragend für den schnellen Quereinstieg in die IT.",
    introCourseLinkLabel: "13-wöchige Data Analytics Weiterbildung",
    introCourseLinkTo: "/it-kurse/ai-engineer-weiterbildung/#data-analyst",
    introFundingLinkLabel: "100 % Förderung über einen Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Erfahre hier, welche Tools im Alltag unverzichtbar sind, wie viel Data Analysts verdienen und wie du dich in 13 Wochen qualifizierst.",
    tableTitle: "Kernkompetenzen eines Data Analysts",
    tableHeaders: ["Kompetenzbereich", "Werkzeuge", "Praxisanwendung"],
    tableRows: [
      ["Datenbankabfragen", "SQL (PostgreSQL)", "Kunden-, Umsatz- und Betriebsdaten aus Datenbanken abfragen"],
      ["Datenanalyse & Automatisierung", "Python (Pandas, NumPy)", "Große Datensätze bereinigen, transformieren und auswerten"],
      ["Business Intelligence", "Power BI (DAX), Tableau", "Interaktive Management-Dashboards und KPI-Berichte erstellen"],
      ["Statistik", "A/B-Testing, Hypothesentests", "Geschäftsentscheidungen statistisch absichern"],
    ],
    sections: [
      {
        id: "alltag",
        h2: "Aufgaben eines Data Analysts im Unternehmen",
        paragraphs: [
          "Ein Data Analyst sammelt Daten aus verschiedenen Quellen, bereinigt fehlerhafte Einträge mit Python und SQL und visualisiert die Ergebnisse in Power BI oder Tableau.",
        ],
      },
      {
        id: "aufstieg",
        h2: "Vom Data Analyst zum Data Scientist und AI Engineer",
        paragraphs: [
          "Bei Clarusway entspricht die 13-wöchige Data Analytics Weiterbildung exakt Modul 1 der großen AI Engineer Weiterbildung. Du kannst also nach 13 Wochen als Data Analyst in den Beruf starten oder nahtlos mit Machine Learning (Modul 2) und Agentic AI (Modul 3) weitermachen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie lange dauert die Weiterbildung zum Data Analyst?",
        a: "Die eigenständige Data Analytics Weiterbildung bei Clarusway dauert 13 Wochen in Vollzeit (520 Unterrichtseinheiten).",
      },
      {
        q: "Brauche ich Programmierkenntnisse für den Start?",
        a: "Nein. Du lernst Python, SQL, Statistik und Power BI von Grund auf im Live-Unterricht.",
      },
    ],
    ctaCourseTitle: "Data Analytics Weiterbildung in 13 Wochen",
    ctaCourseDesc: "Lerne Python, SQL, Power BI und Tableau im Live-Unterricht — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/ai-engineer-weiterbildung/#data-analyst",
    relatedSlugs: ["ai-engineer", "agentic-ai"],
  },

  "agentic-ai": {
    slug: "agentic-ai",
    lang: "de",
    cluster: "KI & Data Science",
    badge: "Technologie-Guide",
    metaTitle: "Was ist Agentic AI? KI-Agenten einfach erklärt | Clarusway",
    metaDescription:
      "Was bedeutet Agentic AI? Wie autonome KI-Agenten mit LangGraph, RAG und Model Context Protocol (MCP) komplexe Aufgaben lösen.",
    h1: "Was ist Agentic AI und wie arbeiten KI-Agenten?",
    author: "Clarusway Data & AI Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Während klassische Chatbots nur auf einzelne Eingaben antworten, plant und erledigt Agentic AI mehrstufige Aufgaben eigenständig: KI-Agenten rufen Schnittstellen (APIs) auf, durchsuchen Datenbanken über RAG und korrigieren ihre eigenen Zwischenschritte.",
    introCourseLinkLabel: "AI Engineer Weiterbildung (Modul 3: Agentic AI)",
    introCourseLinkTo: "/it-kurse/ai-engineer-weiterbildung/",
    introFundingLinkLabel: "Förderung mit Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Wir zeigen dir den Unterschied zwischen einfachen Sprachmodellen, RAG und echten Multi-Agenten-Architekturen.",
    tableTitle: "Klassische LLMs vs. RAG vs. Agentic AI",
    tableHeaders: ["Stufe", "Fähigkeit", "Typische Frameworks"],
    tableRows: [
      ["Standard-LLM", "Beantwortet Fragen auf Basis statischer Trainingsdaten", "OpenAI API, Claude API"],
      ["RAG-System", "Greift vor der Antwort auf aktuelle Unternehmensdokumente zu", "LangChain, ChromaDB, Qdrant"],
      ["Agentic AI", "Plant Schritte, nutzt externe Tools/Datenbanken und arbeitet im Team", "LangGraph, CrewAI, Model Context Protocol (MCP)"],
    ],
    sections: [
      {
        id: "funktionsweise",
        h2: "Wie funktionieren KI-Agenten in der Praxis?",
        paragraphs: [
          "Ein KI-Agent kombiniert ein Sprachmodell (Reasoning Engine) mit Kurz- und Langzeitgedächtnis sowie klar definierten Werkzeugen (Tool Calling / MCP). Dadurch kann er etwa im Kundenservice, in der Datenanalyse oder im Security Operations Center selbstständig Workflows ausführen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wo lernt man die Entwicklung von Agentic AI?",
        a: "In Modul 3 unserer AI Engineer Weiterbildung sowie in Modul 3 unserer Cyber Security Weiterbildung (Agentic AI in Security Operations).",
      },
    ],
    ctaCourseTitle: "Agentic AI praxisnah lernen",
    ctaCourseDesc: "Entwickle produktionsreife RAG- und Multi-Agenten-Systeme in der AI Engineer Weiterbildung.",
    ctaCourseTo: "/it-kurse/ai-engineer-weiterbildung/",
    relatedSlugs: ["ai-engineer", "data-analyst", "soc-analyst"],
  },

  "full-stack-entwickler": {
    slug: "full-stack-entwickler",
    lang: "de",
    cluster: "Webentwicklung & Software",
    badge: "Berufsratgeber (Web)",
    metaTitle: "Full-Stack-Entwickler werden, Aufgaben und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein Full-Stack-Entwickler? Tech-Stack (React, TypeScript, Next.js, Node.js), KI-Tools und Quereinstieg mit Bildungsgutschein.",
    h1: "Was ist ein Full-Stack-Entwickler und wie wird man es?",
    author: "Clarusway Software Engineering Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Full Stack Entwickler beherrschen sowohl die sichtbare Benutzeroberfläche (Frontend) als auch die Serverlogik und Datenbanken (Backend) moderner Webanwendungen. Durch KI-gestützte Entwicklungswerkzeuge wie Cursor, Claude Code und GitHub Copilot hat sich die Produktivität in diesem Berufsfeld enorm beschleunigt.",
    introCourseLinkLabel: "Full Stack Entwickler Weiterbildung",
    introCourseLinkTo: "/it-kurse/full-stack-entwickler-weiterbildung/",
    introFundingLinkLabel: "100 % Förderung mit Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier erfährst du, welche Technologien in deutschen Entwicklerteams gesetzt sind und wie der Einstieg über vier modulare Bausteine gelingt.",
    tableTitle: "Der moderne Full-Stack-Technologie-Baukasten 2026",
    tableHeaders: ["Schicht", "Technologien", "Aufgabe"],
    tableRows: [
      ["Frontend", "HTML5, CSS3, Tailwind, TypeScript, React, Next.js", "Schnelle, interaktive Benutzeroberflächen"],
      ["Backend", "Node.js, Express, REST APIs, Authentifizierung", "Geschäftslogik, Sicherheit & Schnittstellen"],
      ["Datenbanken", "PostgreSQL (Prisma), MongoDB", "Strukturierte und dokumentenbasierte Datenspeicherung"],
      ["KI-Workflow", "Cursor, Claude Code, GitHub Copilot", "KI-gestütztes Refactoring, Testing & Debugging"],
    ],
    sections: [
      {
        id: "ki-workflow",
        h2: "Warum KI-gestützte Webentwicklung heute Standard ist",
        paragraphs: [
          "Arbeitgeber suchen heute Entwicklerinnen und Entwickler, die saubere Softwarearchitektur verstehen und gleichzeitig KI-Assistenten gezielt für Tests, Dokumentation und Code-Reviews einsetzen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Welche Programmiersprachen lernt man im Full-Stack-Bereich?",
        a: "Der moderne Standard in Web-Teams basiert auf TypeScript und JavaScript, sowohl für das Frontend mit React und Next.js als auch für das Backend mit Node.js."
      },
    ],
    ctaCourseTitle: "AI-Assisted Full Stack Entwickler Weiterbildung",
    ctaCourseDesc: "Lerne React, TypeScript, Next.js, Node.js und KI-Coding-Tools — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/full-stack-entwickler-weiterbildung/",
    relatedSlugs: ["frontend-vs-backend-vs-full-stack", "software-tester"],
  },

  "frontend-vs-backend-vs-full-stack": {
    slug: "frontend-vs-backend-vs-full-stack",
    lang: "de",
    cluster: "Webentwicklung & Software",
    badge: "Vergleichs-Guide",
    metaTitle: "Frontend vs. Backend vs. Full Stack im Vergleich | Clarusway",
    metaDescription:
      "Was ist der Unterschied zwischen Frontend, Backend und Full Stack Entwicklung? Aufgaben und Programmiersprachen im direkten Vergleich.",
    h1: "Frontend vs. Backend vs. Full Stack – Welcher Pfad passt zu dir?",
    author: "Clarusway Software Engineering Team",
    updatedAt: "22. Oktober 2026",
    readTime: "5 Min. Lesezeit",
    introParagraph1:
      "Wer in die Webentwicklung einsteigen möchte, stößt sofort auf die Begriffe Frontend, Backend und Full Stack. In unserer modularen Weiterbildung kannst du dich gezielt spezialisieren oder alle Schichten kombinieren.",
    introCourseLinkLabel: "Full Stack Entwickler Weiterbildung",
    introCourseLinkTo: "/it-kurse/full-stack-entwickler-weiterbildung/",
    introFundingLinkLabel: "Förderung über Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Die folgende Übersicht zeigt dir die Unterschiede bei Aufgaben, Tools und Projektanforderungen.",
    tableTitle: "Frontend, Backend und Full Stack im direkten Vergleich",
    tableHeaders: ["Bereich", "Fokus", "Typische Technologien", "Projekt-Schwerpunkt"],
    tableRows: [
      ["Frontend", "Design-Umsetzung & Nutzerinteraktion im Browser", "HTML/CSS, TypeScript, React, Next.js", "Interaktive Web-Apps & Dashboards"],
      ["Backend", "Server, APIs, Datenbanken & Sicherheit", "Node.js, PostgreSQL, MongoDB, Docker", "Robuste APIs & Datenbankschemata"],
      ["Full Stack", "Gesamtsystem von UI bis Datenbank", "React/Next.js + Node.js + SQL/NoSQL", "Komplette skalierbare Webanwendungen"],
    ],
    sections: [
      {
        id: "empfehlung",
        h2: "Warum sich die Full-Stack-Ausbildung für Einsteiger lohnt",
        paragraphs: [
          "Mit einer Full-Stack-Ausbildung kannst du dich sowohl auf reine Frontend- und Backend-Stellen als auch auf Full-Stack-Positionen bewerben und verdreifachst damit deine Auswahl auf dem Stellenmarkt.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann ich bei Clarusway auch nur den Frontend-Pfad buchen?",
        a: "Ja. Über die Kombination aus Modul 1 (Web Foundations) und Modul 2 (Frontend Development) kannst du dich gezielt als Frontend Developer qualifizieren.",
      },
    ],
    ctaCourseTitle: "Modulare Webentwicklung bei Clarusway",
    ctaCourseDesc: "Wähle zwischen Frontend-Fokus oder dem kompletten 4-Modul Full-Stack-Pfad.",
    ctaCourseTo: "/it-kurse/full-stack-entwickler-weiterbildung/",
    relatedSlugs: ["full-stack-entwickler"],
  },

  "soc-analyst": {
    slug: "soc-analyst",
    lang: "de",
    cluster: "Cyber Security",
    badge: "Berufsratgeber (Security)",
    metaTitle: "Was macht ein SOC Analyst? Aufgaben, Fähigkeiten und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein SOC Analyst im Security Operations Center? Tier 1, 2 und 3 Aufgaben, SIEM-Tools, Zertifizierungen und Weiterbildung mit Bildungsgutschein.",
    h1: "Was macht ein SOC Analyst? Aufgaben, Fähigkeiten und Einstieg",
    author: "Clarusway Cyber Security Team",
    updatedAt: "22. Oktober 2026",
    readTime: "7 Min. Lesezeit",
    introParagraph1:
      "Der SOC Analyst (Security Operations Center Analyst) ist die zentrale Einstiegsrolle in der IT-Sicherheit. Er überwacht Unternehmensnetzwerke und Cloud-Umgebungen in Echtzeit, untersucht Sicherheitswarnungen im SIEM und wehrt Cyberangriffe ab.",
    introCourseLinkLabel: "Cyber Security Weiterbildung zum SOC Analyst",
    introCourseLinkTo: "/it-kurse/cyber-security-weiterbildung/",
    introFundingLinkLabel: "100 % Förderung mit Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Durch die verschärfte europäische NIS-2-Richtlinie bauen Unternehmen und IT-Dienstleister ihre Security Operations Centers massiv aus.",
    tableTitle: "SOC Analyst Stufen (Tier 1 bis Tier 3) im Überblick",
    tableHeaders: ["Stufe", "Hauptaufgabe", "Fokus & Verantwortung"],
    tableRows: [
      ["SOC Analyst Tier 1", "Alert-Monitoring, SIEM-Triage & erste Bewertung", "SIEM-Dashboards, Log-Analyse & Vorfallsdokumentation"],
      ["SOC Analyst Tier 2", "Tiefenanalyse, Incident Response & Forensik", "Forensik, Threat Hunting & Incident Remediation"],
      ["SOC Tier 3 / Cloud Security", "Threat Hunting, SOAR-Agenten & AWS Cloud Security", "Advanced Threat Analysis & SOC-Architektur"],
    ],
    sections: [
      {
        id: "ki-im-soc",
        h2: "Wie KI die Arbeit im Security Operations Center verändert",
        paragraphs: [
          "Moderne SOC-Teams nutzen KI-gestützte Alert-Triage und autonome Agenten (SOAR), um Fehlalarme zu reduzieren und Angriffe in Sekunden statt Stunden zu isolieren. Genau darauf bereiten dich Modul 2 und Modul 3 unserer Cyber Security Weiterbildung vor.",
        ],
      },
    ],
    faqs: [
      {
        q: "Welche Zertifizierung ist für angehende SOC Analysts am wichtigsten?",
        a: "CompTIA Security+ (SY0-701) gilt weltweit als der wichtigste herstellerunabhängige Nachweis für den Einstieg ins Security Operations Center.",
      },
    ],
    ctaCourseTitle: "Cyber Security Weiterbildung mit KI-SOC-Training",
    ctaCourseDesc: "4 Module inkl. CompTIA Security+ Vorbereitung — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/cyber-security-weiterbildung/",
    relatedSlugs: ["comptia-security-plus", "was-ist-ein-siem"],
  },

  "comptia-security-plus": {
    slug: "comptia-security-plus",
    lang: "de",
    cluster: "Cyber Security",
    badge: "Zertifizierungs-Guide",
    metaTitle: "CompTIA Security+ (SY0-701) Prüfung, Kosten und Vorbereitung | Clarusway",
    metaDescription:
      "Alles zur CompTIA Security+ Zertifizierung (SY0-701): Prüfungsdomänen, Kosten, Vorbereitung und Kostenübernahme über den Bildungsgutschein.",
    h1: "CompTIA Security+ Zertifizierung, Prüfung, Kosten und Vorbereitung",
    author: "Clarusway Cyber Security Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "CompTIA Security+ (aktueller Prüfungscode SY0-701) ist das international bekannteste Grundlagenzertifikat für IT-Sicherheit und wird in zahlreichen Stellenausschreibungen für SOC Analysts und Security Engineers vorausgesetzt.",
    introCourseLinkLabel: "Cyber Security Weiterbildung (Modul 1: CompTIA Security+)",
    introCourseLinkTo: "/it-kurse/cyber-security-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier findest du alle Fakten zu Prüfungsformat, Themengebieten und Vorbereitung.",
    tableTitle: "CompTIA Security+ (SY0-701) Prüfungsdomänen",
    tableHeaders: ["Domäne", "Gewichtung", "Schwerpunkte"],
    tableRows: [
      ["1. General Security Concepts", "12 %", "Zero Trust, Kryptografie, Sicherheitskontrollen"],
      ["2. Threats, Vulnerabilities & Mitigations", "22 %", "Malware, Social Engineering, Schwachstellenanalyse"],
      ["3. Security Architecture", "18 %", "Netzwerk-, Cloud- und Endpoint-Architektur"],
      ["4. Security Operations", "28 %", "SIEM, Monitoring, Incident Response, Forensik"],
      ["5. Security Program Management", "20 %", "Governance, Risiko-Management, Compliance (NIS-2, DSGVO)"],
    ],
    sections: [
      {
        id: "vorbereitung",
        h2: "Vorbereitung in Modul 1 bei Clarusway",
        paragraphs: [
          "In Modul 1 unserer Cyber Security Weiterbildung erarbeitest du alle fünf Prüfungsdomänen praktisch im Labor und trainierst mit realistischen Prüfungssimulationen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann ich Modul 1 überspringen, wenn ich Security+ bereits habe?",
        a: "Ja. Mit vorhandenem Security+ Zertifikat oder nach bestandener Einstufungsprüfung kannst du direkt in Modul 2 (SOC Analyst) einsteigen.",
      },
    ],
    ctaCourseTitle: "CompTIA Security+ Vorbereitung inklusive",
    ctaCourseDesc: "Starte deine geförderte Cyber Security Weiterbildung bei Clarusway.",
    ctaCourseTo: "/it-kurse/cyber-security-weiterbildung/",
    relatedSlugs: ["soc-analyst", "was-ist-ein-siem"],
  },

  "was-ist-ein-siem": {
    slug: "was-ist-ein-siem",
    lang: "de",
    cluster: "Cyber Security",
    badge: "Technologie-Guide",
    metaTitle: "Was ist ein SIEM? Einfach erklärt | Clarusway",
    metaDescription:
      "Was bedeutet SIEM (Security Information and Event Management)? Wie SOC Analysts mit Splunk und ELK Cyberangriffe in Echtzeit erkennen.",
    h1: "Was ist ein SIEM? Security Information and Event Management erklärt",
    author: "Clarusway Cyber Security Team",
    updatedAt: "22. Oktober 2026",
    readTime: "5 Min. Lesezeit",
    introParagraph1:
      "Ein SIEM (Security Information and Event Management) ist das zentrale Cockpit jedes Security Operations Centers. Es sammelt Log-Daten von Firewalls, Servern, Endgeräten und Cloud-Diensten und schlägt bei verdächtigen Mustern Alarm.",
    introCourseLinkLabel: "Cyber Security Weiterbildung",
    introCourseLinkTo: "/it-kurse/cyber-security-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Erfahre, wie SIEM-Plattformen wie Splunk und der Elastic Stack (ELK) im SOC eingesetzt werden.",
    tableTitle: "Zentrale Funktionen eines SIEM-Systems",
    tableHeaders: ["Funktion", "Beschreibung"],
    tableRows: [
      ["Log-Aggregation", "Sammelt Ereignisdaten aus dem gesamten Netzwerk und der Cloud an einem Ort"],
      ["Korrelation & Erkennung", "Verknüpft einzelne Ereignisse anhand des MITRE ATT&CK Frameworks"],
      ["Alerting & Dashboards", "Priorisiert Warnmeldungen für SOC-Analysten"],
      ["Compliance & Forensik", "Revisionssichere Speicherung zur Aufklärung von Sicherheitsvorfällen"],
    ],
    sections: [
      {
        id: "praxis",
        h2: "Praktisches SIEM-Training im Cyber-Lab",
        paragraphs: [
          "In Modul 2 unserer Cyber Security Weiterbildung analysierst du reale Angriffs-Logs im SIEM und lernst, echte Bedrohungen von Fehlalarmen zu unterscheiden.",
        ],
      },
    ],
    faqs: [
      {
        q: "Welche SIEM-Tools lernt man bei Clarusway?",
        a: "Du arbeitest praxisnah mit führenden SIEM- und Log-Analyse-Werkzeugen wie Splunk und dem ELK-Stack sowie AWS Security Hub.",
      },
    ],
    ctaCourseTitle: "SIEM & SOC Praxis live trainieren",
    ctaCourseDesc: "Zur AZAV-zertifizierten Cyber Security Weiterbildung.",
    ctaCourseTo: "/it-kurse/cyber-security-weiterbildung/",
    relatedSlugs: ["soc-analyst", "comptia-security-plus"],
  },

  "devops-engineer": {
    slug: "devops-engineer",
    lang: "de",
    cluster: "Cloud & DevOps",
    badge: "Berufsratgeber (Cloud & DevOps)",
    metaTitle: "DevOps Engineer werden, Aufgaben, Tools und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein DevOps Engineer? Alles zu Aufgaben, Tools (AWS, Docker, Kubernetes, Terraform) und Weiterbildung mit Bildungsgutschein.",
    h1: "Was macht ein DevOps Engineer? Aufgaben, Fähigkeiten und Einstieg",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "22. Oktober 2026",
    readTime: "7 Min. Lesezeit",
    introParagraph1:
      "DevOps Engineers automatisieren den Weg vom Programmcode bis zum stabilen Betrieb in der Cloud. Mit Werkzeugen wie AWS, Docker, Kubernetes, Terraform und CI/CD-Pipelines sorgen sie dafür, dass Software mehrmals täglich sicher aktualisiert werden kann.",
    introCourseLinkLabel: "AWS & DevOps Weiterbildung",
    introCourseLinkTo: "/it-kurse/aws-devops-weiterbildung/",
    introFundingLinkLabel: "100 % Förderung über einen Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Erfahre hier, welche Aufgaben ein DevOps Engineer übernimmt und warum das Berufsbild zu den bestbezahlten IT-Pfaden zählt.",
    tableTitle: "Wichtigste Werkzeuge eines DevOps Engineers",
    tableHeaders: ["Kategorie", "Standard-Tools", "Zweck"],
    tableRows: [
      ["Cloud-Plattformen", "AWS, Microsoft Azure", "Skalierbare Rechen-, Speicher- und Netzwerk-Infrastruktur"],
      ["Container & Orchestrierung", "Docker, Kubernetes (K8s)", "Portabler und ausfallsicherer Betrieb von Microservices"],
      ["Infrastructure as Code", "Terraform, CloudFormation", "Infrastruktur automatisiert per Code bereitstellen"],
      ["CI/CD & Monitoring", "GitHub Actions, Jenkins, Prometheus, Grafana", "Automatische Tests, Deployments und Überwachung"],
    ],
    sections: [
      {
        id: "karriereperspektiven",
        h2: "Karriereperspektiven und Einstieg als DevOps Engineer",
        paragraphs: [
          "Unternehmen in ganz Deutschland suchen nach Fachkräften, die Cloud-Infrastrukturen automatisieren und Deployment-Pipelines stabil halten. Der Einstieg gelingt durch nachweisbare Hands-on-Erfahrung mit Docker, Kubernetes und Terraform.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann man ohne Vorwissen DevOps Engineer werden?",
        a: "Ja, über unser 10-monatiges Komplettpaket startest du bei Linux-, Netzwerk- und AWS-Grundlagen in Modul 1 und arbeitest dich bis zu Kubernetes und Terraform vor.",
      },
    ],
    ctaCourseTitle: "AWS & DevOps Weiterbildung zum Cloud Engineer",
    ctaCourseDesc: "5 AZAV-zertifizierte Modulkombinationen — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/aws-devops-weiterbildung/",
    relatedSlugs: ["cloud-engineer", "was-ist-devops", "aws-zertifizierungen"],
  },

  "cloud-engineer": {
    slug: "cloud-engineer",
    lang: "de",
    cluster: "Cloud & DevOps",
    badge: "Berufsratgeber (Cloud)",
    metaTitle: "Cloud Engineer werden, Aufgaben und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein Cloud Engineer? Aufgaben auf AWS und Azure, Zertifizierungen und geförderte Weiterbildung mit Bildungsgutschein.",
    h1: "Was macht ein Cloud Engineer? Aufgaben, Fähigkeiten und Einstieg",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Cloud Engineers planen, migrieren und verwalten die IT-Infrastruktur von Unternehmen auf Plattformen wie Amazon Web Services (AWS) und Microsoft Azure.",
    introCourseLinkLabel: "AWS & DevOps Weiterbildung",
    introCourseLinkTo: "/it-kurse/aws-devops-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier erfährst du, wie sich Cloud Engineer, Solutions Architect und DevOps Engineer ergänzen.",
    tableTitle: "Cloud-Rollen im Überblick",
    tableHeaders: ["Rolle", "Schwerpunkt", "Kern-Zertifizierung"],
    tableRows: [
      ["Cloud Engineer", "Aufbau & Betrieb von Cloud-Infrastrukturen", "AWS Certified Cloud Practitioner / SysOps"],
      ["DevOps Engineer", "CI/CD, Kubernetes & Automatisierung", "CKAD / AWS DevOps Professional"],
      ["AWS Solutions Architect", "Architektur-Design & Kostenoptimierung", "AWS Certified Solutions Architect Associate (SAA-C03)"],
    ],
    sections: [
      {
        id: "multi-cloud",
        h2: "Warum AWS + Azure Kenntnisse in Deutschland gefragt sind",
        paragraphs: [
          "Während AWS weltweit Marktführer ist, nutzen viele deutsche Mittelstands- und Industriekonzerne zusätzlich Microsoft Azure. Unser Modul 3 vermittelt dir genau diese Multi-Cloud-Kompetenz.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie schnell kann ich mich zum Cloud Engineer qualifizieren?",
        a: "Bereits das 3-monatige Modul 1 (AWS Solutions Architect) legt das vollständige Fundament; das 6- oder 10-monatige Programm ergänzt DevOps und Azure.",
      },
    ],
    ctaCourseTitle: "Starte deine Cloud-Karriere bei Clarusway",
    ctaCourseDesc: "AZAV-zertifiziert · 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/aws-devops-weiterbildung/",
    relatedSlugs: ["devops-engineer", "aws-zertifizierungen", "aws-cloud-practitioner"],
  },

  "was-ist-devops": {
    slug: "was-ist-devops",
    lang: "de",
    cluster: "Cloud & DevOps",
    badge: "Grundlagen-Guide",
    metaTitle: "Was ist DevOps? Einfach erklärt (CI/CD & Cloud) | Clarusway",
    metaDescription:
      "Was bedeutet DevOps? Wie Development und Operations über CI/CD, Docker, Kubernetes und Terraform zusammenarbeiten.",
    h1: "Was ist DevOps? Prinzipien, CI/CD-Pipelines und Werkzeuge erklärt",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "22. Oktober 2026",
    readTime: "5 Min. Lesezeit",
    introParagraph1:
      "DevOps setzt sich aus Development (Softwareentwicklung) und Operations (IT-Betrieb) zusammen. Statt Software monatelang getrennt zu entwickeln und dann mühsam auf Servern zu installieren, automatisiert DevOps den gesamten Lebenszyklus.",
    introCourseLinkLabel: "AWS & DevOps Weiterbildung",
    introCourseLinkTo: "/it-kurse/aws-devops-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Lerne die wichtigsten Phasen einer modernen DevOps-Pipeline kennen.",
    tableTitle: "Die Phasen des DevOps-Lebenszyklus",
    tableHeaders: ["Phase", "Vorgang", "Typisches Tool"],
    tableRows: [
      ["Plan & Code", "Quellcode gemeinsam verwalten", "Git & GitHub"],
      ["Build & Test", "Automatischer Build und Tests bei jedem Commit", "GitHub Actions, Jenkins"],
      ["Package & Release", "Anwendung als Container verpacken", "Docker"],
      ["Deploy & Operate", "Skalierbarer Betrieb in der Cloud", "Kubernetes, Terraform, AWS"],
      ["Monitor", "Systemgesundheit und Metriken überwachen", "Prometheus & Grafana"],
    ],
    sections: [
      {
        id: "vorteile",
        h2: "Warum jedes moderne Tech-Team DevOps einsetzt",
        paragraphs: [
          "Durch automatisierte Pipelines sinkt die Fehlerrate bei Updates drastisch, während neue Funktionen schneller beim Kunden ankommen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Ist DevOps eine Programmiersprache?",
        a: "Nein. DevOps ist eine Arbeitsmethodik und Ingenieursdisziplin, die Automatisierungstools, Cloud-Infrastruktur und Skriptsprachen (Bash, Python, YAML, HCL) verbindet.",
      },
    ],
    ctaCourseTitle: "DevOps Engineering praxisnah lernen",
    ctaCourseDesc: "Jetzt zur AWS & DevOps Weiterbildung beraten lassen.",
    ctaCourseTo: "/it-kurse/aws-devops-weiterbildung/",
    relatedSlugs: ["devops-engineer", "cloud-engineer"],
  },

  "aws-zertifizierungen": {
    slug: "aws-zertifizierungen",
    lang: "de",
    cluster: "Cloud & DevOps",
    badge: "Zertifizierungs-Guide",
    metaTitle: "AWS Zertifizierungen im Überblick, welche Prüfung sich lohnt | Clarusway",
    metaDescription:
      "Alle wichtigen AWS Zertifizierungen im Vergleich: Cloud Practitioner (CLF-C02), Solutions Architect Associate (SAA-C03) und DevOps Engineer.",
    h1: "AWS Zertifizierungen, Überblick, Kosten und welche Prüfung sich zuerst lohnt",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Zertifizierungen von Amazon Web Services (AWS) gehören zu den wertvollsten Nachweisen auf dem deutschen IT-Arbeitsmarkt. Sie belegen objektiv, dass du Cloud-Architekturen sicher planen und betreiben kannst.",
    introCourseLinkLabel: "AWS Solutions Architect & DevOps Weiterbildung",
    introCourseLinkTo: "/it-kurse/aws-devops-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier siehst du die wichtigsten AWS-Prüfungsstufen im Vergleich.",
    tableTitle: "Die wichtigsten AWS Zertifizierungen im Vergleich",
    tableHeaders: ["Zertifizierung", "Code", "Stufe", "Empfohlen für"],
    tableRows: [
      ["AWS Certified Cloud Practitioner", "CLF-C02", "Foundational", "Einsteiger & technisches Grundverständnis"],
      ["AWS Certified Solutions Architect – Associate", "SAA-C03", "Associate", "Cloud Engineers, Architekten & DevOps (Top-Empfehlung)"],
      ["AWS Certified SysOps Administrator – Associate", "SOA-C02", "Associate", "Systemadministratoren & Cloud-Betrieb"],
      ["AWS Certified DevOps Engineer – Professional", "DOP-C02", "Professional", "Erfahrene DevOps & Cloud Engineers"],
    ],
    sections: [
      {
        id: "saa-c03",
        h2: "Warum der Solutions Architect Associate (SAA-C03) der beste Türöffner ist",
        paragraphs: [
          "Während der Cloud Practitioner die Grundlagen abfragt, verlangt der Solutions Architect Associate (SAA-C03) echtes Architekturverständnis über VPCs, IAM, EC2, S3 und Datenbanken — und wird deshalb in den meisten Stellenanzeigen explizit genannt.",
        ],
      },
    ],
    faqs: [
      {
        q: "Bereitet Clarusway auf die SAA-C03 Prüfung vor?",
        a: "Ja, sowohl in unserer 3-monatigen AWS Solutions Architect Weiterbildung als auch in Modul 1 der AWS & DevOps Weiterbildung.",
      },
    ],
    ctaCourseTitle: "AWS Zertifizierung mit Bildungsgutschein vorbereiten",
    ctaCourseDesc: "Praxisnahes Cloud-Training mit erfahrenen Architekten bei Clarusway.",
    ctaCourseTo: "/it-kurse/aws-devops-weiterbildung/",
    relatedSlugs: ["aws-cloud-practitioner", "devops-engineer", "cloud-engineer"],
  },

  "aws-cloud-practitioner": {
    slug: "aws-cloud-practitioner",
    lang: "de",
    cluster: "Cloud & DevOps",
    badge: "Prüfungs-Guide",
    metaTitle: "AWS Cloud Practitioner (CLF-C02) Prüfung und Kosten | Clarusway",
    metaDescription:
      "Leitfaden zur AWS Certified Cloud Practitioner Prüfung (CLF-C02): Themendomänen, Prüfungsdauer, Kosten und Vorbereitung.",
    h1: "AWS Cloud Practitioner (CLF-C02) Prüfung, Kosten und Vorbereitung",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "22. Oktober 2026",
    readTime: "5 Min. Lesezeit",
    introParagraph1:
      "Die Prüfung zum AWS Certified Cloud Practitioner (CLF-C02) ist der offizielle Einstieg in die Welt von Amazon Web Services.",
    introCourseLinkLabel: "AWS Solutions Architect & DevOps Kursen",
    introCourseLinkTo: "/it-kurse/aws-devops-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Alle vier Prüfungsdomänen und Eckdaten im Überblick:",
    tableTitle: "AWS Cloud Practitioner (CLF-C02) Prüfungsdomänen",
    tableHeaders: ["Domäne", "Anteil an der Prüfung", "Inhalte"],
    tableRows: [
      ["1. Cloud Concepts", "24 %", "Vorteile der AWS Cloud, Well-Architected Prinzipien"],
      ["2. Security and Compliance", "30 %", "Shared Responsibility Model, IAM, Sicherheit"],
      ["3. Cloud Technology and Services", "34 %", "EC2, S3, VPC, RDS, Lambda"],
      ["4. Billing, Pricing, and Support", "12 %", "Kostenmodelle, Budgets & AWS Support-Pläne"],
    ],
    sections: [
      {
        id: "naechster-schritt",
        h2: "Vom Cloud Practitioner zum Solutions Architect (SAA-C03)",
        paragraphs: [
          "In Modul 1 unserer AWS-Weiterbildung deckst du nicht nur sämtliche Inhalte des Cloud Practitioners ab, sondern gehst direkt weiter bis zur Associate-Stufe (SAA-C03).",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie viele Fragen hat die CLF-C02 Prüfung?",
        a: "Die Prüfung umfasst 65 Multiple-Choice- bzw. Multiple-Response-Fragen bei einer Dauer von 90 Minuten.",
      },
    ],
    ctaCourseTitle: "AWS Cloud von Grund auf lernen",
    ctaCourseDesc: "100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/aws-devops-weiterbildung/",
    relatedSlugs: ["aws-zertifizierungen", "cloud-engineer"],
  },

  "software-tester": {
    slug: "software-tester",
    lang: "de",
    cluster: "Software Testing",
    badge: "Berufsratgeber (QA)",
    metaTitle: "Software Tester (SDET) werden, Aufgaben, Tools und Einstieg | Clarusway",
    metaDescription:
      "Was macht ein Software Tester / QA Automation Engineer (SDET)? Aufgaben, Tools (Java, Selenium, Playwright) und Quereinstieg.",
    h1: "Was macht ein Software Tester? Aufgaben, Fähigkeiten und Einstieg",
    author: "Clarusway QA & SDET Team",
    updatedAt: "22. Oktober 2026",
    readTime: "6 Min. Lesezeit",
    introParagraph1:
      "Software Tester und Testautomatisierer (SDET) stellen sicher, dass Webanwendungen, Apps und Schnittstellen fehlerfrei funktionieren. Für strukturierte Quereinsteiger bietet das Berufsfeld einen klaren, verlässlichen Einstieg in die Softwarebranche.",
    introCourseLinkLabel: "Software Testing (SDET) Weiterbildung",
    introCourseLinkTo: "/it-kurse/sdet-weiterbildung/",
    introFundingLinkLabel: "100 % Förderung mit Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Erfahre, wie sich manuelles Testing und Testautomatisierung unterscheiden und welche Fähigkeiten in modernen Teams zählen.",
    tableTitle: "Manueller QA Tester vs. SDET (Testautomatisierung)",
    tableHeaders: ["Rolle", "Schwerpunkt", "Typische Test-Tools"],
    tableRows: [
      ["QA Analyst (Manuell)", "Testplanung, exploratives Testen, Testfallerstellung", "Jira, Xray, Confluence, TestRail"],
      ["SDET / QA Automation Engineer", "Automatisierte UI- & API-Tests im CI/CD-Zyklus", "Java, Selenium, Playwright, Cucumber, REST Assured"],
    ],
    sections: [
      {
        id: "warum-sdet",
        h2: "Warum Testautomatisierung der Schlüssel für deine Karriere ist",
        paragraphs: [
          "Unternehmen veröffentlichen Software heute im Wochentakt oder täglich. Deshalb suchen sie gezielt nach Fachkräften, die wiederkehrende Tests mit Java, Selenium, Cypress und Playwright automatisieren.",
        ],
      },
    ],
    faqs: [
      {
        q: "Brauche ich Vorkenntnisse für die SDET Weiterbildung?",
        a: "Nein. Wir vermitteln sowohl die Grundlagen des manuellen Testens nach ISTQB-Standard als auch die Programmierung automatisierter Tests von Grund auf.",
      },
    ],
    ctaCourseTitle: "Software Testing (SDET) Weiterbildung",
    ctaCourseDesc: "Werde QA Automation Engineer — 100 % förderbar mit Bildungsgutschein.",
    ctaCourseTo: "/it-kurse/sdet-weiterbildung/",
    relatedSlugs: ["istqb-zertifizierung", "full-stack-entwickler"],
  },

  "istqb-zertifizierung": {
    slug: "istqb-zertifizierung",
    lang: "de",
    cluster: "Software Testing",
    badge: "Zertifizierungs-Guide",
    metaTitle: "ISTQB Zertifizierung (CTFL) Prüfung und Nutzen | Clarusway",
    metaDescription:
      "Alles zum ISTQB Certified Tester Foundation Level (CTFL): Aufbau, Prüfung, Kosten und Kombination mit moderner Testautomatisierung.",
    h1: "ISTQB Zertifizierung und Nutzen des Certified Tester (CTFL)",
    author: "Clarusway QA & SDET Team",
    updatedAt: "22. Oktober 2026",
    readTime: "5 Min. Lesezeit",
    introParagraph1:
      "Das ISTQB Certified Tester Foundation Level (CTFL) definiert weltweit die einheitliche Fachsprache und Methodik für Softwaretests und wird in Deutschland besonders häufig in Stellenanzeigen für QA-Rollen genannt.",
    introCourseLinkLabel: "Software Testing (SDET) Weiterbildung",
    introCourseLinkTo: "/it-kurse/sdet-weiterbildung/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Hier siehst du die wichtigsten Kapitel des ISTQB-Lehrplans und warum du die Theorie unbedingt mit praktischer Testautomatisierung verbinden solltest.",
    tableTitle: "ISTQB Foundation Level (CTFL) Kernthemen",
    tableHeaders: ["Kapitel", "Schwerpunkt"],
    tableRows: [
      ["1. Grundlagen des Testens", "Warum Testen notwendig ist & die 7 Grundsätze"],
      ["2. Testen im Softwarelebenszyklus", "Teststufen (Unit, Integration, System, Abnahme) & Agile"],
      ["3. Statischer Test", "Reviews und frühzeitige Fehlererkennung"],
      ["4. Testanalyse & Testentwurf", "Black-Box-, White-Box- und erfahrungsbasierte Verfahren"],
      ["5. Management der Testaktivitäten", "Testplanung, Risikomanagement & Fehlermanagement"],
      ["6. Testwerkzeuge", "Einsatz von Testautomatisierung im Projekt"],
    ],
    sections: [
      {
        id: "kombination",
        h2: "ISTQB-Fundament + praktische Testautomatisierung",
        paragraphs: [
          "Während ISTQB die methodische Basis liefert, entscheidet im Vorstellungsgespräch deine praktische Erfahrung mit Tools wie Selenium, Playwright, Postman und SQL. Unsere SDET-Weiterbildung verbindet beides.",
        ],
      },
    ],
    faqs: [
      {
        q: "Sind ISTQB-Inhalte Teil der Clarusway SDET-Weiterbildung?",
        a: "Ja, in Phase 1 erlernst du die komplette Testmethodik nach ISTQB-Standard gemeinsam mit praktischem Fehlermanagement in Jira.",
      },
    ],
    ctaCourseTitle: "Methodik + Testautomatisierung lernen",
    ctaCourseDesc: "Zur geförderten Software Testing (SDET) Weiterbildung.",
    ctaCourseTo: "/it-kurse/sdet-weiterbildung/",
    relatedSlugs: ["software-tester", "quereinstieg-it"],
  },
};

/* ============================================================================
   ENGLISH GUIDES & BLOGS (/guides/:slug) — Expat Cluster + Career/Cert Guides
   ============================================================================ */
export const EN_GUIDES: Record<string, GuideArticleData> = {
  "career-change-into-it": {
    slug: "career-change-into-it",
    lang: "en",
    cluster: "Career & Funding",
    badge: "Career Guide",
    metaTitle: "Career Change into IT: Paths, Jobs and Funding | Clarusway",
    metaDescription:
      "How to switch into IT in Germany without a computer science degree: the best entry-level IT jobs and 100% funding with a Bildungsgutschein.",
    h1: "Career change into IT: paths, requirements and funding",
    author: "Clarusway Editorial Team",
    updatedAt: "October 22, 2026",
    readTime: "7 min read",
    introParagraph1:
      "Starting over in IT is realistic even without a computer science degree, provided you choose a clearly defined role and build hands-on project experience.",
    introCourseLinkLabel: "IT Orientation Course and our funded IT courses",
    introCourseLinkTo: "/it-courses/",
    introFundingLinkLabel: "funded IT training with a Bildungsgutschein (education voucher)",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "In this guide, we compare the most accessible IT jobs for career changers in Germany, outline concrete requirements and entry prospects, and explain how the Agentur für Arbeit (Federal Employment Agency) or the Jobcenter can cover 100% of your training.",
    tableTitle: "The 5 best IT jobs for career changers compared",
    tableHeaders: ["IT Role", "Math Level", "Typical Time to Entry", "Typical Entry Role"],
    tableRows: [
      ["Data Analyst", "Medium (statistics & SQL)", "13 weeks (full-time)", "Junior Data Analyst / BI Specialist"],
      ["Full Stack / Frontend Developer", "Low (logic & code)", "3 – 9 months", "Junior Frontend / Full Stack Developer"],
      ["SOC Analyst (Cyber Security)", "Low (analysis & processes)", "4 – 6 months", "Junior SOC Analyst (Tier 1)"],
      ["Cloud & DevOps Engineer", "Low (systems & automation)", "3 – 10 months", "Junior Cloud / DevOps Engineer"],
      ["Software Tester (SDET)", "Low (structure & quality)", "4 – 6 months", "Junior QA Automation Engineer"],
    ],
    sections: [
      {
        id: "why-career-changers",
        h2: "Why the IT job market is looking for career changers",
        paragraphs: [
          "According to the industry association Bitkom, Germany is short of tens of thousands of IT professionals across every sector of the economy. For junior applications, employers increasingly look for demonstrable hands-on projects (a GitHub portfolio), certifications (e.g. AWS SAA-C03 or CompTIA Security+), and the ability to get up to speed quickly with modern AI-assisted workflows.",
        ],
        bullets: [
          "Domain knowledge from your previous job (e.g. finance, logistics, marketing or administration) is a real advantage in data and IT projects.",
          "Structured live training lets you build, within a few months, exactly the portfolio that HR departments look at.",
        ],
      },
      {
        id: "which-role",
        h2: "Which IT role fits your strengths?",
        paragraphs: [
          "Instead of picking up a random programming language, base your choice on your personal strengths:",
        ],
        h3Cards: [
          {
            title: "Analytical & good with numbers → Data Analytics & AI Engineering",
            desc: "You enjoy working with spreadsheets, spotting patterns, and want to support business decisions with Python, SQL and Power BI.",
          },
          {
            title: "Creative & product-minded → Full Stack Web Development",
            desc: "You want to build visible web applications, from the user interface (React) to the database (Node.js, PostgreSQL).",
          },
          {
            title: "Vigilant & systematic → Cyber Security (SOC Analyst)",
            desc: "You protect systems, investigate security incidents in the SIEM lab and fend off cyber attacks.",
          },
          {
            title: "Infrastructure & automation → AWS Cloud & DevOps",
            desc: "You build scalable server and container environments with AWS, Docker, Kubernetes and Terraform.",
          },
        ],
      },
      {
        id: "funding",
        h2: "100% funding via Bildungsgutschein or AVGS",
        paragraphs: [
          "If you are registered as a jobseeker or as unemployed, you do not have to pay for your career change yourself. With an AVGS (activation and placement voucher), you can first attend the 5-week IT Orientation Course and then have your main training funded at 100% with a Bildungsgutschein.",
        ],
      },
    ],
    faqs: [
      {
        q: "Am I too old for a career change into IT at 35 or 45?",
        a: "No. Many of our successful graduates switch into IT between the ages of 30 and 50. Employers highly value your previous work experience, reliability and communication skills.",
      },
      {
        q: "Is training without a computer science degree enough to land a first IT job?",
        a: "Yes, as long as the training is hands-on and you can show real projects and recognized certifications.",
      },
    ],
    ctaCourseTitle: "Start with the IT Orientation Course or your preferred program",
    ctaCourseDesc:
      "Find out in a free consultation which IT path fits your profile and how to get 100% funding.",
    ctaCourseTo: "/it-orientation-course/",
    relatedSlugs: ["funded-it-training-germany", "data-analyst", "soc-analyst"],
  },

  "funded-it-training-germany": {
    slug: "funded-it-training-germany",
    lang: "en",
    cluster: "Career & Funding",
    badge: "Funding Guide",
    metaTitle: "Funded Training via Agentur für Arbeit & Jobcenter | Clarusway",
    metaDescription:
      "How to apply for funded IT training through the Agentur für Arbeit or Jobcenter in Germany: eligibility, process, and arguments for your appointment.",
    h1: "How to get funded IT training through the Agentur für Arbeit and Jobcenter",
    author: "Clarusway Funding Advisory Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "The Agentur für Arbeit (Federal Employment Agency) and the Jobcenters are among the most important funders of professional training in Germany. With a Bildungsgutschein (education voucher, § 81 SGB III), AZAV-certified IT training is funded at 100%.",
    introCourseLinkLabel: "AZAV-certified IT training programs",
    introCourseLinkTo: "/it-courses/",
    introFundingLinkLabel: "how to apply for a Bildungsgutschein step by step",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here you will learn who is responsible for you, which documents your placement officer needs, and how to make a convincing case for your application.",
    tableTitle: "Agentur für Arbeit vs. Jobcenter: Who is responsible?",
    tableHeaders: ["Agency", "Benefits Received", "Funding Instruments", "Legal Basis"],
    tableRows: [
      ["Agentur für Arbeit", "Unemployment benefit I (ALG I) or registered jobseeker without benefits", "Bildungsgutschein, AVGS, QCG", "SGB III (§ 45, § 81, § 82)"],
      ["Jobcenter", "Bürgergeld (basic income support for jobseekers)", "Bildungsgutschein, AVGS, Weiterbildungsgeld (training allowance)", "SGB II in conjunction with SGB III"],
    ],
    sections: [
      {
        id: "preparation",
        h2: "How to convince your placement officer",
        paragraphs: [
          "A Bildungsgutschein is a discretionary benefit. Your chances increase significantly if you arrive at your appointment well prepared and show that you have researched the job market thoroughly.",
        ],
        bullets: [
          "Bring the official Clarusway course offer (Maßnahmeangebot, including the AZAV measure number) to your appointment.",
          "Print out 5 to 10 current job postings for your target role (e.g. Data Analyst, SOC Analyst or Cloud Engineer).",
          "Explain objectively why returning to your previous occupation is difficult or why you lack up-to-date IT qualifications.",
        ],
      },
      {
        id: "training-allowance",
        h2: "Financial security during your training",
        paragraphs: [
          "During full-time training with a Bildungsgutschein, your unemployment benefit I (ALG I) or Bürgergeld continues to be paid. In addition, a monthly Weiterbildungsgeld (training allowance) may be paid for programs that lead to a qualification or certification.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly does Clarusway issue the course offer for my appointment?",
        a: "You receive your completed course offer as a PDF by email within 24 hours of your free consultation.",
      },
      {
        q: "Can I get a Bildungsgutschein if I am about to become unemployed?",
        a: "Yes. As soon as your fixed-term contract is ending or you have received notice of termination and you register as a jobseeker, funding can be considered.",
      },
    ],
    ctaCourseTitle: "Get your free course offer within 24 hours",
    ctaCourseDesc:
      "Book your no-obligation consultation — we prepare all the documents for your appointment at the Agentur für Arbeit or Jobcenter.",
    ctaCourseTo: "/bildungsgutschein/",
    relatedSlugs: ["career-change-into-it", "ai-engineer", "devops-engineer"],
  },

  "data-analyst": {
    slug: "data-analyst",
    lang: "en",
    cluster: "Data & AI",
    badge: "Career Guide",
    metaTitle: "What Does a Data Analyst Do? Role, Skills & Entry | Clarusway",
    metaDescription:
      "What does a data analyst do in Germany? Daily tasks, SQL & Python skills, career path, and 100% funded training with a Bildungsgutschein.",
    h1: "What does a data analyst do? Tasks, skills and career path",
    author: "Clarusway Data & AI Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "Data Analysts turn raw company data into actionable business decisions using SQL, Python, Power BI, and Tableau. For English-speaking professionals and career changers in Germany, Data Analytics offers one of the most accessible and in-demand paths into tech.",
    introCourseLinkLabel: "AI Engineering Bootcamp (Module 1: Data Analytics)",
    introCourseLinkTo: "/it-courses/ai-engineering/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here is a comprehensive breakdown of what Data Analysts actually do day-to-day, what German employers expect, and what salaries you can anticipate.",
    tableTitle: "Core Skills and Tools of a Data Analyst in Germany",
    tableHeaders: ["Skill Area", "Primary Tools", "Business Impact"],
    tableRows: [
      ["Database Querying", "SQL (PostgreSQL, MySQL)", "Extract, filter, and join complex business transactions"],
      ["Data Wrangling & Cleaning", "Python (Pandas, NumPy)", "Automate data pipelines, clean missing values, and transform datasets"],
      ["Business Intelligence (BI)", "Power BI (DAX), Tableau", "Build automated executive KPI dashboards for leadership teams"],
      ["Statistical Analysis", "Hypothesis & A/B Testing", "Validate product features, conversion funnels, and marketing ROI"],
    ],
    sections: [
      {
        id: "daily-tasks",
        h2: "What does a Data Analyst do on a typical day?",
        paragraphs: [
          "A Data Analyst acts as the bridge between technical database architectures and business stakeholders. Daily tasks typically include writing SQL queries to pull customer and sales data, cleaning raw CSV and API feeds in Python, and updating Power BI or Tableau dashboards used by management.",
          "In modern cross-functional teams, Data Analysts also present findings in sprint reviews and advise department leaders on customer retention, pricing experiments, and revenue forecasting.",
        ],
      },
      {
        id: "career-outlook",
        h2: "Career outlook and hiring demand for Data Analysts in Germany",
        paragraphs: [
          "Data Analysts are among the most actively recruited tech profiles across German enterprise, finance, healthcare, and e-commerce sectors. Employers prioritize candidates who can demonstrate practical proficiency with SQL data extraction, Python data cleaning, and production BI dashboards over academic computer science credentials.",
        ],
      },
      {
        id: "entry-path",
        h2: "How to qualify in 13 weeks — or continue into AI Engineering",
        paragraphs: [
          "At Clarusway, the 13-week Data Analytics curriculum forms Module 1 of the 33-week AI Engineering Bootcamp. You can graduate ready for junior Data Analyst roles after 13 weeks, or seamlessly advance into Module 2 (Machine Learning) and Module 3 (Agentic AI).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need prior coding experience to become a Data Analyst?",
        a: "No. Module 1 of Clarusway's AI Engineering Bootcamp teaches Python, SQL, and Power BI step-by-step from scratch in English.",
      },
      {
        q: "Is Data Analytics training free with a Bildungsgutschein?",
        a: "Yes. All Clarusway programs are AZAV-certified. With a Bildungsgutschein from the Agentur für Arbeit or Jobcenter, 100% of your tuition fees are covered.",
      },
    ],
    ctaCourseTitle: "AI Engineering Bootcamp: Module 1 Data Analytics",
    ctaCourseDesc: "13 weeks live online in English · 100% covered with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/ai-engineering/",
    relatedSlugs: ["ai-engineer", "what-is-agentic-ai", "full-stack-developer"],
  },

  "ai-engineer": {
    slug: "ai-engineer",
    lang: "en",
    cluster: "Data & AI",
    badge: "Career Guide",
    metaTitle: "What Is an AI Engineer? Role, Skills & Roadmap | Clarusway",
    metaDescription:
      "What is an AI engineer in Germany? Core skills (Python, PyTorch, RAG, Agentic AI, MCP), career path, and 33-week bootcamp funded with a Bildungsgutschein.",
    h1: "What is an AI engineer? Role, skills and roadmap",
    author: "Clarusway Data & AI Team",
    updatedAt: "October 22, 2026",
    readTime: "7 min read",
    introParagraph1:
      "AI Engineers are among the fastest-growing and highest-compensated specialists in the German tech market. While traditional Data Scientists focus on exploratory statistical models, AI Engineers integrate Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and autonomous Agentic AI workflows into scalable production software.",
    introCourseLinkLabel: "AI Engineering Bootcamp in English",
    introCourseLinkTo: "/it-courses/ai-engineering/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here is what an AI Engineer builds, how the role differs from Data Science, and what skills German engineering teams look for in 2026.",
    tableTitle: "Data Analyst vs. Data Scientist vs. AI Engineer in Germany",
    tableHeaders: ["Role", "Core Responsibility", "Primary Tech Stack", "Key Portfolio Deliverable"],
    tableRows: [
      ["Data Analyst", "Business insights & KPI dashboards", "SQL, Python (Pandas), Power BI, Tableau", "Executive BI Dashboard"],
      ["Data Scientist", "Predictive machine learning models", "Python, Scikit-Learn, XGBoost, Statistics", "End-to-End ML Pipeline"],
      ["AI Engineer", "Production LLMs, RAG & Agentic AI workflows", "PyTorch, LangChain, LangGraph, MCP, AWS Bedrock", "Multi-Agent System & RAG"],
    ],
    sections: [
      {
        id: "responsibilities",
        h2: "What does an AI Engineer build in production?",
        paragraphs: [
          "An AI Engineer builds software architectures that leverage foundation models. Typical projects include building enterprise RAG systems over internal documentation, orchestrating multi-agent workflows using LangGraph and CrewAI, and implementing Model Context Protocol (MCP) servers to give AI agents access to company databases and APIs.",
        ],
      },
      {
        id: "skills-required",
        h2: "Which skills do German companies expect from an AI Engineer?",
        paragraphs: [
          "Employers look for robust Python engineering (FastAPI, Docker), experience with vector databases (Chroma, Pinecone), prompt optimization, fine-tuning techniques, and deployment on cloud infrastructure such as AWS Bedrock.",
        ],
      },
      {
        id: "career-outlook",
        h2: "Career opportunities for AI Engineers in Germany",
        paragraphs: [
          "German enterprises are actively integrating AI into production systems, creating strong demand for professionals who understand software development, API design, and modern LLM architectures.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between Data Science and AI Engineering?",
        a: "Data Science focuses on analyzing historical data and training predictive models. AI Engineering focuses on deploying modern generative AI, LLMs, and autonomous agents into production software pipelines.",
      },
      {
        q: "Can I enter the AI Engineering Bootcamp without a math degree?",
        a: "Yes. Clarusway's modular structure starts with foundational Python and data handling in Module 1, progressing systematically to machine learning and agentic AI.",
      },
    ],
    ctaCourseTitle: "AI Engineering Bootcamp: From Data Analytics to Agentic AI",
    ctaCourseDesc: "33 weeks full-time in English · 100% covered with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/ai-engineering/",
    relatedSlugs: ["data-analyst", "what-is-agentic-ai", "full-stack-developer"],
  },

  "what-is-agentic-ai": {
    slug: "what-is-agentic-ai",
    lang: "en",
    cluster: "Data & AI",
    badge: "Technology Guide",
    metaTitle: "What Is Agentic AI? AI Agents Explained | Clarusway",
    metaDescription:
      "What does agentic AI mean? How autonomous AI agents solve complex tasks with LangGraph, RAG and the Model Context Protocol (MCP).",
    h1: "What is agentic AI and how do AI agents work?",
    author: "Clarusway Data & AI Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "While classic chatbots only respond to individual prompts, agentic AI plans and completes multi-step tasks on its own: AI agents call interfaces (APIs), search databases via RAG and correct their own intermediate steps.",
    introCourseLinkLabel: "AI Engineering Bootcamp (Module 3: Agentic AI)",
    introCourseLinkTo: "/it-courses/ai-engineering/",
    introFundingLinkLabel: "funding with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "We show you the difference between simple language models, RAG and true multi-agent architectures.",
    tableTitle: "Classic LLMs vs. RAG vs. Agentic AI",
    tableHeaders: ["Level", "Capability", "Typical Frameworks"],
    tableRows: [
      ["Standard LLM", "Answers questions based on static training data", "OpenAI API, Claude API"],
      ["RAG system", "Retrieves current company documents before answering", "LangChain, ChromaDB, Qdrant"],
      ["Agentic AI", "Plans steps, uses external tools/databases and works as a team", "LangGraph, CrewAI, Model Context Protocol (MCP)"],
    ],
    sections: [
      {
        id: "how-it-works",
        h2: "How do AI agents work in practice?",
        paragraphs: [
          "An AI agent combines a language model (reasoning engine) with short- and long-term memory and clearly defined tools (tool calling / MCP). This allows it to run workflows autonomously, for example in customer service, data analysis or a Security Operations Center.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can you learn to build agentic AI?",
        a: "In Module 3 of our AI Engineering Bootcamp and in Module 3 of our Cyber Security Analyst Course (Agentic AI in Security Operations).",
      },
    ],
    ctaCourseTitle: "Learn agentic AI hands-on",
    ctaCourseDesc: "Build production-ready RAG and multi-agent systems in the AI Engineering Bootcamp.",
    ctaCourseTo: "/it-courses/ai-engineering/",
    relatedSlugs: ["ai-engineer", "data-analyst", "soc-analyst"],
  },

  "full-stack-developer": {
    slug: "full-stack-developer",
    lang: "en",
    cluster: "Software Development",
    badge: "Career Guide",
    metaTitle: "What Is a Full Stack Developer? Skills & Tools | Clarusway",
    metaDescription:
      "What is a full stack developer in 2026? React, TypeScript, Next.js, Node.js, AI coding tools (Cursor, Claude Code), and funded English bootcamp.",
    h1: "What is a full stack developer? Skills and career path",
    author: "Clarusway Software Engineering Team",
    updatedAt: "October 22, 2026",
    readTime: "7 min read",
    introParagraph1:
      "Full Stack Developers build entire web applications from end to end: responsive user interfaces on the frontend, scalable APIs and microservices on the backend, and relational databases for persistent storage. In 2026, German software companies increasingly expect developers to pair solid TypeScript fundamentals with AI-assisted development workflows.",
    introCourseLinkLabel: "AI-Assisted Full Stack Developer Course",
    introCourseLinkTo: "/it-courses/full-stack-developer/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Compare Frontend, Backend, and Full Stack responsibilities and key deliverables below.",
    tableTitle: "Frontend vs. Backend vs. Full Stack Developer in Germany",
    tableHeaders: ["Role", "Focus", "Primary Technologies", "Core Project Scope"],
    tableRows: [
      ["Frontend Developer", "User experience, accessibility, browser performance", "HTML, CSS, TypeScript, React, Next.js", "Interactive UI, component libraries, state management"],
      ["Full Stack Developer", "Complete web application lifecycle", "TypeScript, React, Next.js, Node.js, PostgreSQL", "End-to-end features, DB schema to responsive frontend"],
      ["Backend Developer", "APIs, database design, server architecture", "Node.js, Express, PostgreSQL, Redis, Docker", "Microservices, REST/GraphQL APIs, database indexing"],
    ],
    sections: [
      {
        id: "ai-assisted-coding",
        h2: "Why AI-assisted workflows (Cursor, Claude Code, Copilot) are essential in 2026",
        paragraphs: [
          "Modern developers do not code alone in plain text editors. By combining deep understanding of clean software architecture with AI coding assistants (Cursor, Claude Code, GitHub Copilot), full-stack developers generate boilerplate, scaffold database schemas, and write unit tests dramatically faster while maintaining high software standards.",
        ],
      },
      {
        id: "agile-team-project",
        h2: "The power of an Agile team capstone project",
        paragraphs: [
          "Recruiters in Germany look for team experience. In Module 4 of Clarusway's Full Stack program, students build and deploy a production web app in an Agile Scrum team using Git pull requests, code reviews, and CI/CD pipelines.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can beginners become Full Stack Developers?",
        a: "Yes. Module 1 starts from zero with HTML, CSS, JavaScript, and Git fundamentals before introducing React, TypeScript, and backend architectures.",
      },
      {
        q: "Is the course funded with a Bildungsgutschein?",
        a: "Yes. All 4 modules are AZAV-certified and 100% funded by the Agentur für Arbeit or Jobcenter.",
      },
    ],
    ctaCourseTitle: "AI-Assisted Full Stack Developer Course",
    ctaCourseDesc: "4 modular building blocks in English · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/full-stack-developer/",
    relatedSlugs: ["frontend-vs-backend-vs-full-stack", "software-tester", "devops-engineer"],
  },

  "frontend-vs-backend-vs-full-stack": {
    slug: "frontend-vs-backend-vs-full-stack",
    lang: "en",
    cluster: "Software Development",
    badge: "Comparison Guide",
    metaTitle: "Frontend vs. Backend vs. Full Stack Compared | Clarusway",
    metaDescription:
      "What is the difference between frontend, backend and full stack development? Tasks and programming languages compared side by side.",
    h1: "Frontend vs. backend vs. full stack: which path is right for you?",
    author: "Clarusway Software Engineering Team",
    updatedAt: "October 22, 2026",
    readTime: "5 min read",
    introParagraph1:
      "Anyone looking to get into web development immediately comes across the terms frontend, backend and full stack. In our modular course, you can specialize in one area or combine all layers.",
    introCourseLinkLabel: "AI-Assisted Full Stack Developer Course",
    introCourseLinkTo: "/it-courses/full-stack-developer/",
    introFundingLinkLabel: "funding with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "The overview below shows the differences in tasks, tools and project requirements.",
    tableTitle: "Frontend, backend and full stack compared side by side",
    tableHeaders: ["Area", "Focus", "Typical Technologies", "Project Focus"],
    tableRows: [
      ["Frontend", "Implementing designs & user interaction in the browser", "HTML/CSS, TypeScript, React, Next.js", "Interactive web apps & dashboards"],
      ["Backend", "Servers, APIs, databases & security", "Node.js, PostgreSQL, MongoDB, Docker", "Robust APIs & database schemas"],
      ["Full Stack", "The entire system from UI to database", "React/Next.js + Node.js + SQL/NoSQL", "Complete, scalable web applications"],
    ],
    sections: [
      {
        id: "recommendation",
        h2: "Why full stack training pays off for beginners",
        paragraphs: [
          "With full stack training, you can apply for pure frontend and backend roles as well as full stack positions, tripling your options on the job market.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I book only the frontend path at Clarusway?",
        a: "Yes. By combining Module 1 (Web Foundations) and Module 2 (Frontend Development), you can qualify specifically as a Frontend Developer.",
      },
    ],
    ctaCourseTitle: "Modular web development at Clarusway",
    ctaCourseDesc: "Choose between a frontend focus or the complete 4-module full stack path.",
    ctaCourseTo: "/it-courses/full-stack-developer/",
    relatedSlugs: ["full-stack-developer"],
  },

  "soc-analyst": {
    slug: "soc-analyst",
    lang: "en",
    cluster: "Cyber Security",
    badge: "Career Guide",
    metaTitle: "What Does a SOC Analyst Do? Role, Tools & Entry | Clarusway",
    metaDescription:
      "What does a SOC Analyst do in Germany? Tiers 1, 2, and 3, SIEM & SOAR tools, NIS-2 compliance, and English course funded with a Bildungsgutschein.",
    h1: "What does a SOC analyst do? Tasks, skills and career path",
    author: "Clarusway Cyber Security Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "A SOC Analyst (Security Operations Center Analyst) monitors enterprise IT networks, investigates suspicious security alerts in real time, and defends organizations against cyber attacks, data breaches, and ransomware. Due to the European Union's NIS-2 directive, German companies are facing unprecedented regulatory pressure to staff 24/7 security teams.",
    introCourseLinkLabel: "Cyber Security Analyst Course",
    introCourseLinkTo: "/it-courses/cyber-security/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Review the three tiers of SOC Analysts, their core responsibilities, and current compensation in Germany below.",
    tableTitle: "SOC Analyst Tiers (Tier 1 to Tier 3) Overview in Germany",
    tableHeaders: ["SOC Tier", "Key Responsibilities", "Typical Experience", "Primary Focus & Scope"],
    tableRows: [
      ["Tier 1 Analyst (Triage)", "Alert monitoring, SIEM ticket triage, initial threat verification", "0 – 2 years", "Real-time incident triage and alert classification"],
      ["Tier 2 Analyst (Incident Responder)", "Deep malware forensics, threat containment, root cause analysis", "2 – 4 years", "Incident containment and forensic investigation"],
      ["Tier 3 / Cloud Security Specialist", "Threat hunting, SOAR automation, AWS/Azure infrastructure hardening", "4+ years", "Proactive threat hunting and SOAR automation"],
    ],
    sections: [
      {
        id: "tools",
        h2: "Which security tools does a SOC Analyst use?",
        paragraphs: [
          "Analysts rely on SIEM platforms (like Microsoft Sentinel, Splunk, or Elastic), endpoint detection and response (EDR) solutions, network packet analyzers (Wireshark), and SOAR playbooks that automate containment actions like revoking compromised tokens or isolating infected hosts.",
        ],
      },
      {
        id: "ai-in-soc",
        h2: "The rise of AI-enhanced Security Operations",
        paragraphs: [
          "Modern SOCs leverage Agentic AI to correlate telemetry from millions of event logs and generate human-readable incident summaries in seconds. Analysts with hands-on AI SecOps experience are among the most valued candidates in German cybersecurity.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need prior IT experience to become a SOC Analyst?",
        a: "No. Module 1 of Clarusway's course provides beginner-friendly training in computer networks, Linux, and CompTIA Security+ concepts.",
      },
      {
        q: "What certifications help land a SOC Analyst job in Germany?",
        a: "CompTIA Security+ is the gold standard entry-level certification, followed by hands-on SIEM and cloud security project verification.",
      },
    ],
    ctaCourseTitle: "Cyber Security Analyst Course in English",
    ctaCourseDesc: "4 modules including CompTIA Security+ prep and AI SOC labs — 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/cyber-security/",
    relatedSlugs: ["comptia-security-plus", "what-is-a-siem", "will-ai-replace-cybersecurity-professionals"],
  },

  "comptia-security-plus": {
    slug: "comptia-security-plus",
    lang: "en",
    cluster: "Cyber Security",
    badge: "Certification Guide",
    metaTitle: "CompTIA Security+: Exam, Cost and Preparation | Clarusway",
    metaDescription:
      "Complete guide to the CompTIA Security+ (SY0-701) exam in Germany: domains, exam format, cost, and how to prepare for free with a Bildungsgutschein.",
    h1: "CompTIA Security+ exam, cost and preparation",
    author: "Clarusway Cyber Security Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "CompTIA Security+ (SY0-701) is the premier vendor-neutral cybersecurity certification worldwide. In Germany, it is the most frequently requested baseline qualification in job postings for Junior SOC Analysts, Cloud Security Technicians, and Systems Security Administrators.",
    introCourseLinkLabel: "Cyber Security Analyst Course (Module 1)",
    introCourseLinkTo: "/it-courses/cyber-security/",
    introFundingLinkLabel: "funded with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Review the exam structure, official domains, and preparation roadmap below.",
    tableTitle: "CompTIA Security+ (SY0-701) Exam Domains & Weighting",
    tableHeaders: ["Domain Number", "Domain Name", "Exam Weight", "Key Focus Areas"],
    tableRows: [
      ["1.0", "General Security Concepts", "12%", "Zero Trust, cryptography basics, CIA triad, security controls"],
      ["2.0", "Threats, Vulnerabilities & Mitigations", "22%", "Malware, social engineering, vulnerability scanning, threat intelligence"],
      ["3.0", "Security Architecture", "18%", "Network topologies, cloud shared responsibility, endpoint hardening"],
      ["4.0", "Security Operations", "28%", "SIEM analysis, log monitoring, incident response steps, digital forensics"],
      ["5.0", "Security Program Management & Oversight", "20%", "Compliance frameworks (NIS-2, GDPR, ISO 27001), risk governance"],
    ],
    sections: [
      {
        id: "exam-format",
        h2: "Exam format and passing score",
        paragraphs: [
          "The SY0-701 exam consists of up to 90 questions (a mix of multiple-choice and performance-based simulation questions) completed in 90 minutes. A passing score is 750 on a scale of 100 to 900.",
        ],
      },
      {
        id: "funded-prep",
        h2: "How to prepare 100% funded via Bildungsgutschein",
        paragraphs: [
          "At Clarusway, Module 1 of the Cyber Security Course covers the entire SY0-701 curriculum with live instructors, lab environments, and mock exams. When funded through the Agentur für Arbeit or Jobcenter, 100% of the training costs are covered.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does the CompTIA Security+ exam cost in Germany?",
        a: "The standard retail exam voucher is approximately €370–€390 plus VAT. When attending Clarusway with a Bildungsgutschein, voucher arrangements are included in your approved measure offer.",
      },
      {
        q: "Can I skip Module 1 if I already have Security+?",
        a: "Yes. Learners who already hold CompTIA Security+ can take a placement assessment to enter directly into Module 2 (AI-Enhanced SOC Analyst Experience).",
      },
    ],
    ctaCourseTitle: "Prepare for CompTIA Security+ & SOC Analyst roles",
    ctaCourseDesc: "AZAV-certified live instruction in English · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/cyber-security/",
    relatedSlugs: ["soc-analyst", "what-is-a-siem", "will-ai-replace-cybersecurity-professionals"],
  },

  "what-is-a-siem": {
    slug: "what-is-a-siem",
    lang: "en",
    cluster: "Cyber Security",
    badge: "Technology Guide",
    metaTitle: "What Is a SIEM? Simply Explained | Clarusway",
    metaDescription:
      "What does SIEM (Security Information and Event Management) mean? How SOC Analysts detect cyber attacks in real time with Splunk and ELK.",
    h1: "What is a SIEM? Security Information and Event Management explained",
    author: "Clarusway Cyber Security Team",
    updatedAt: "October 22, 2026",
    readTime: "5 min read",
    introParagraph1:
      "A SIEM (Security Information and Event Management) is the central cockpit of every Security Operations Center. It collects log data from firewalls, servers, endpoints and cloud services and raises an alarm when it detects suspicious patterns.",
    introCourseLinkLabel: "Cyber Security Analyst Course",
    introCourseLinkTo: "/it-courses/cyber-security/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Learn how SIEM platforms such as Splunk and the Elastic Stack (ELK) are used in the SOC.",
    tableTitle: "Core functions of a SIEM system",
    tableHeaders: ["Function", "Description"],
    tableRows: [
      ["Log aggregation", "Collects event data from across the entire network and the cloud in one place"],
      ["Correlation & detection", "Links individual events based on the MITRE ATT&CK framework"],
      ["Alerting & dashboards", "Prioritizes alerts for SOC analysts"],
      ["Compliance & forensics", "Tamper-proof storage for investigating security incidents"],
    ],
    sections: [
      {
        id: "hands-on",
        h2: "Hands-on SIEM training in the cyber lab",
        paragraphs: [
          "In Module 2 of our Cyber Security Analyst Course, you analyze real attack logs in the SIEM and learn to distinguish genuine threats from false alarms.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which SIEM tools do you learn at Clarusway?",
        a: "You work hands-on with leading SIEM and log analysis tools such as Splunk and the ELK Stack, as well as AWS Security Hub.",
      },
    ],
    ctaCourseTitle: "Train SIEM & SOC skills live",
    ctaCourseDesc: "Go to the AZAV-certified Cyber Security Analyst Course.",
    ctaCourseTo: "/it-courses/cyber-security/",
    relatedSlugs: ["soc-analyst", "comptia-security-plus"],
  },

  "will-ai-replace-cybersecurity-professionals": {
    slug: "will-ai-replace-cybersecurity-professionals",
    lang: "en",
    cluster: "Cyber Security",
    badge: "Industry Trends",
    metaTitle: "Will AI Replace Cybersecurity Professionals? Facts & Trends | Clarusway",
    metaDescription:
      "Will AI replace cybersecurity professionals and SOC analysts? Why AI accelerates attacks and defense, which security skills survive, and how to stay ahead.",
    h1: "Will AI replace cybersecurity professionals?",
    author: "Clarusway Cyber Security Team",
    updatedAt: "October 22, 2026",
    readTime: "7 min read",
    introParagraph1:
      "As Large Language Models and autonomous agent systems advance, many aspiring and current tech professionals ask: will artificial intelligence automate cybersecurity professionals and SOC analysts out of their jobs? In reality, industry data shows the exact opposite: AI is democratizing sophisticated cyber attacks, triggering an unprecedented shortage of qualified, AI-literate security defenders across Germany and Europe.",
    introCourseLinkLabel: "AI-Enhanced Cyber Security Analyst Course",
    introCourseLinkTo: "/it-courses/cyber-security/",
    introFundingLinkLabel: "100% funded with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here is why AI will not replace cybersecurity analysts — and why analysts who master AI workflows will replace those who do not.",
    tableTitle: "AI in Cybersecurity: What AI Automates vs. What Human Defenders Must Decide",
    tableHeaders: ["Security Domain", "Automated AI Capability", "Human Analyst Responsibility"],
    tableRows: [
      ["Phishing & Social Engineering", "Detects synthetic speech & linguistic manipulation markers", "Formulates anti-fraud policies, investigates executive spear-phishing"],
      ["SIEM Alert Triage", "Filters 90% of false-positive baseline noise in milliseconds", "Conducts root-cause analysis on high-severity, multi-stage intrusions"],
      ["Incident Containment (SOAR)", "Executes automated playbook actions (quarantine host, block IP)", "Assesses critical business impact and orchestrates cross-team response"],
      ["Vulnerability Remediation", "Identifies known CVEs and patches across cloud code", "Evaluates contextual business risk and approves sensitive deployment changes"],
      ["EU NIS-2 & GDPR Compliance", "Collects telemetry logs and security posture evidence", "Signs legal accountability, liaises with German data protection authorities"],
    ],
    sections: [
      {
        id: "the-ai-threat-reality",
        h2: "Why AI is expanding the cybersecurity talent gap in Germany",
        paragraphs: [
          "Threat actors now use generative AI to write polymorphic malware, craft flawless localized phishing campaigns without grammatical errors, and automate credential stuffing attacks at scale. Defending against AI-driven threats requires human security analysts who understand how both offensive and defensive AI tools operate.",
          "According to industry estimates, Germany faces over 17,000 unfilled cybersecurity positions, compounded by stringent compliance requirements under the EU NIS-2 Directive which penalizes corporate leadership for unmanaged security risks.",
        ],
      },
      {
        id: "skills-that-matter",
        h2: "Which cybersecurity skills are future-proof against AI automation?",
        paragraphs: [
          "The roles most resistant to automation are those requiring contextual risk evaluation, digital forensics, threat hunting, and multi-cloud infrastructure security (AWS and Microsoft Azure). Purely repetitive log review is handled by machines, freeing human analysts to focus on active defense and threat intelligence.",
        ],
      },
      {
        id: "clarusway-approach",
        h2: "How Clarusway prepares you for the AI-driven cybersecurity landscape",
        paragraphs: [
          "Clarusway's 4-module Cyber Security Analyst Course includes a dedicated curriculum on AI-Enhanced Security Operations and Agentic AI SecOps. Students learn to build automated SIEM workflows, leverage AI copilots for alert investigations, and configure cloud security perimeters.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will entry-level Tier 1 SOC Analyst jobs disappear?",
        a: "No. Tier 1 analysts are evolving into AI-assisted investigators. Instead of manually inspecting hundreds of raw log lines, analysts supervise AI triage copilots and verify complex security escalations.",
      },
      {
        q: "How can I prepare for an AI-resilient career in cybersecurity?",
        a: "Start with solid networking and security fundamentals (CompTIA Security+), gain hands-on SIEM and cloud lab experience, and learn how to use SOAR automation and AI security tools.",
      },
      {
        q: "Is the Cyber Security Analyst course funded with a Bildungsgutschein?",
        a: "Yes. The course is officially AZAV-certified and 100% funded by the Agentur für Arbeit or Jobcenter.",
      },
    ],
    ctaCourseTitle: "Future-proof your career with AI-Enhanced Cyber Security",
    ctaCourseDesc: "CompTIA Security+, SOC Analyst experience, and AI SecOps in English · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/cyber-security/",
    relatedSlugs: ["soc-analyst", "comptia-security-plus"],
  },

  "devops-engineer": {
    slug: "devops-engineer",
    lang: "en",
    cluster: "Cloud & DevOps",
    badge: "Career Guide",
    metaTitle: "What Does a DevOps Engineer Do? Tools & Skills | Clarusway",
    metaDescription:
      "What does a DevOps Engineer do in Germany? Core skills (AWS, Docker, Kubernetes, Terraform, CI/CD) and funded training with a Bildungsgutschein.",
    h1: "What does a DevOps engineer do? Tasks, tools and career path",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "October 22, 2026",
    readTime: "7 min read",
    introParagraph1:
      "DevOps Engineers bridge the gap between software development and IT operations. They design automated CI/CD deployment pipelines, manage containerized clusters with Docker and Kubernetes, and provision cloud infrastructure on Amazon Web Services (AWS) and Microsoft Azure using Infrastructure-as-Code (Terraform).",
    introCourseLinkLabel: "AI-Enhanced AWS & DevOps Engineering",
    introCourseLinkTo: "/it-courses/devops-aws/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "See the essential tools, core responsibilities, and infrastructure focus areas for DevOps Engineers in Germany below.",
    tableTitle: "Cloud & DevOps Roles in Germany",
    tableHeaders: ["Job Title", "Primary Focus", "Core Tech Stack", "Key Infrastructure Scope"],
    tableRows: [
      ["Cloud Engineer", "Cloud infrastructure & security configuration", "AWS (EC2, S3, VPC), Azure, Linux, Bash", "Virtual private clouds & serverless"],
      ["DevOps Engineer", "CI/CD pipelines, container orchestration, IaC", "Docker, Kubernetes, Terraform, Jenkins, GitHub Actions", "Automated deployment pipelines"],
      ["AWS Solutions Architect", "High-availability, fault-tolerant cloud architecture", "AWS Well-Architected Framework, Microservices, IAM", "Enterprise multi-account topology"],
    ],
    sections: [
      {
        id: "core-tools",
        h2: "Which tools are mandatory for DevOps Engineers in 2026?",
        paragraphs: [
          "A successful DevOps Engineer in Germany must master: Linux and shell scripting, Docker containerization, Kubernetes orchestration, Terraform for declarative cloud provisioning, and Jenkins or GitHub Actions for continuous integration and delivery.",
        ],
      },
      {
        id: "modular-track",
        h2: "Modular qualification from beginner to multi-cloud specialist",
        paragraphs: [
          "Clarusway's AZAV-certified program offers 5 modular combination options: from the full 10-month multi-cloud track (AWS + DevOps + Azure) for beginners, to focused 3-month modules in AWS Solutions Architecture or DevOps Engineering for experienced IT professionals.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I become a DevOps Engineer without prior coding experience?",
        a: "Yes. Module 1 teaches Linux fundamentals, networking, and AWS Cloud Architecture from scratch before introducing containerization and automated pipelines.",
      },
      {
        q: "Is the AWS & DevOps course funded in Germany?",
        a: "Yes. All modular variants are AZAV-certified and 100% covered with a Bildungsgutschein from the Agentur für Arbeit or Jobcenter.",
      },
    ],
    ctaCourseTitle: "AI-Enhanced AWS & DevOps Engineering",
    ctaCourseDesc: "AZAV-Certified Training · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/devops-aws/",
    relatedSlugs: ["cloud-engineer", "what-is-devops", "aws-certifications"],
  },

  "cloud-engineer": {
    slug: "cloud-engineer",
    lang: "en",
    cluster: "Cloud & DevOps",
    badge: "Career Guide",
    metaTitle: "What Does a Cloud Engineer Do? Tasks and Entry | Clarusway",
    metaDescription:
      "What does a cloud engineer do? Tasks on AWS and Azure, certifications, and funded training in Germany with a Bildungsgutschein.",
    h1: "What does a cloud engineer do? Tasks, skills and career path",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "Cloud Engineers plan, migrate and manage companies' IT infrastructure on platforms such as Amazon Web Services (AWS) and Microsoft Azure.",
    introCourseLinkLabel: "AI-Enhanced AWS & DevOps Engineering",
    introCourseLinkTo: "/it-courses/devops-aws/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here you will learn how the Cloud Engineer, Solutions Architect and DevOps Engineer roles complement each other.",
    tableTitle: "Cloud roles at a glance",
    tableHeaders: ["Role", "Focus", "Core Certification"],
    tableRows: [
      ["Cloud Engineer", "Building & operating cloud infrastructure", "AWS Certified Cloud Practitioner / SysOps"],
      ["DevOps Engineer", "CI/CD, Kubernetes & automation", "CKAD / AWS DevOps Professional"],
      ["AWS Solutions Architect", "Architecture design & cost optimization", "AWS Certified Solutions Architect Associate (SAA-C03)"],
    ],
    sections: [
      {
        id: "multi-cloud",
        h2: "Why AWS + Azure skills are in demand in Germany",
        paragraphs: [
          "While AWS is the global market leader, many German mid-sized companies (Mittelstand) and industrial groups also use Microsoft Azure. Our Module 3 gives you exactly this multi-cloud expertise.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can I qualify as a Cloud Engineer?",
        a: "The 3-month Module 1 (AWS Solutions Architect) already lays the complete foundation; the 6- or 10-month program adds DevOps and Azure.",
      },
    ],
    ctaCourseTitle: "Start your cloud career at Clarusway",
    ctaCourseDesc: "AZAV-certified · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/devops-aws/",
    relatedSlugs: ["devops-engineer", "aws-certifications", "aws-cloud-practitioner"],
  },

  "what-is-devops": {
    slug: "what-is-devops",
    lang: "en",
    cluster: "Cloud & DevOps",
    badge: "Fundamentals Guide",
    metaTitle: "What Is DevOps? Simply Explained (CI/CD & Cloud) | Clarusway",
    metaDescription:
      "What does DevOps mean? How development and operations work together through CI/CD, Docker, Kubernetes and Terraform.",
    h1: "What is DevOps? Principles, CI/CD pipelines and tools explained",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "October 22, 2026",
    readTime: "5 min read",
    introParagraph1:
      "DevOps combines Development (software development) and Operations (IT operations). Instead of developing software in isolation for months and then laboriously installing it on servers, DevOps automates the entire lifecycle.",
    introCourseLinkLabel: "AI-Enhanced AWS & DevOps Engineering",
    introCourseLinkTo: "/it-courses/devops-aws/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Get to know the key phases of a modern DevOps pipeline.",
    tableTitle: "The phases of the DevOps lifecycle",
    tableHeaders: ["Phase", "Activity", "Typical Tool"],
    tableRows: [
      ["Plan & Code", "Manage source code collaboratively", "Git & GitHub"],
      ["Build & Test", "Automatic build and tests on every commit", "GitHub Actions, Jenkins"],
      ["Package & Release", "Package the application as a container", "Docker"],
      ["Deploy & Operate", "Scalable operation in the cloud", "Kubernetes, Terraform, AWS"],
      ["Monitor", "Monitor system health and metrics", "Prometheus & Grafana"],
    ],
    sections: [
      {
        id: "benefits",
        h2: "Why every modern tech team uses DevOps",
        paragraphs: [
          "Automated pipelines drastically reduce the error rate of updates, while new features reach customers faster.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is DevOps a programming language?",
        a: "No. DevOps is a working methodology and engineering discipline that combines automation tools, cloud infrastructure and scripting languages (Bash, Python, YAML, HCL).",
      },
    ],
    ctaCourseTitle: "Learn DevOps engineering hands-on",
    ctaCourseDesc: "Get advice on the AI-Enhanced AWS & DevOps Engineering course now.",
    ctaCourseTo: "/it-courses/devops-aws/",
    relatedSlugs: ["devops-engineer", "cloud-engineer"],
  },

  "aws-certifications": {
    slug: "aws-certifications",
    lang: "en",
    cluster: "Cloud & DevOps",
    badge: "Certification Guide",
    metaTitle: "AWS Certifications: Which Exam to Take First | Clarusway",
    metaDescription:
      "AWS certifications guide for 2026: compare Cloud Practitioner (CLF-C02) vs. Solutions Architect Associate (SAA-C03), exam costs, and funded preparation.",
    h1: "Which AWS certification to take first",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "Amazon Web Services (AWS) is the dominant cloud provider in Germany and Europe. Holding an official AWS certification validates your cloud architectural competence to German hiring managers and significantly increases interview callback rates for cloud and DevOps positions.",
    introCourseLinkLabel: "AI-Enhanced AWS & DevOps Engineering",
    introCourseLinkTo: "/it-courses/devops-aws/",
    introFundingLinkLabel: "funded with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Compare the most valuable AWS certification credentials and understand which exam to prioritize.",
    tableTitle: "AWS Certification Comparison: Level, Code & Target Audience",
    tableHeaders: ["Certification Name", "Exam Code", "Difficulty Level", "Recommended For"],
    tableRows: [
      ["AWS Certified Cloud Practitioner", "CLF-C02", "Foundational", "Beginners seeking conceptual cloud literacy"],
      ["AWS Certified Solutions Architect – Associate", "SAA-C03", "Associate", "Cloud Engineers & DevOps (Highest industry demand in Germany)"],
      ["AWS Certified SysOps Administrator – Associate", "SOA-C02", "Associate", "System administrators managing cloud workloads"],
      ["AWS Certified DevOps Engineer – Professional", "DOP-C02", "Professional", "Senior practitioners with 2+ years of production cloud experience"],
    ],
    sections: [
      {
        id: "why-saa-first",
        h2: "Why Solutions Architect – Associate (SAA-C03) is the ideal starting point",
        paragraphs: [
          "While the Cloud Practitioner validates basic terminology, the Solutions Architect – Associate (SAA-C03) proves your ability to design secure, resilient, high-performing, and cost-optimized architectures using core AWS services like EC2, S3, VPC, IAM, and Auto Scaling.",
          "In Clarusway's AWS Cloud Engineer module, you master both foundational concepts and Associate-level architecture in a single cohesive curriculum.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Clarusway an official AWS Partner?",
        a: "Yes. Clarusway's curriculum aligns with current AWS Well-Architected guidelines and prepares you systematically for the official exams.",
      },
      {
        q: "Can I prepare for the AWS SAA-C03 exam for free?",
        a: "Yes. With a Bildungsgutschein from the Agentur für Arbeit or Jobcenter, 100% of your course fees at Clarusway are covered.",
      },
    ],
    ctaCourseTitle: "Prepare for AWS SAA-C03 in English",
    ctaCourseDesc: "Live online training with practicing Cloud Architects · 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/devops-aws/",
    relatedSlugs: ["aws-cloud-practitioner", "devops-engineer", "cloud-engineer"],
  },

  "aws-cloud-practitioner": {
    slug: "aws-cloud-practitioner",
    lang: "en",
    cluster: "Cloud & DevOps",
    badge: "Exam Guide",
    metaTitle: "AWS Cloud Practitioner: Exam and Prep Guide | Clarusway",
    metaDescription:
      "AWS Certified Cloud Practitioner (CLF-C02) exam guide: 4 domains, exam format, costs, and study roadmap in Germany.",
    h1: "AWS Cloud Practitioner exam guide",
    author: "Clarusway Cloud & DevOps Team",
    updatedAt: "October 22, 2026",
    readTime: "5 min read",
    introParagraph1:
      "The AWS Certified Cloud Practitioner (CLF-C02) validates an overall foundational understanding of the Amazon Web Services cloud platform, covering cloud concepts, security, technology, billing, and pricing models.",
    introCourseLinkLabel: "AI-Enhanced AWS & DevOps Engineering",
    introCourseLinkTo: "/it-courses/devops-aws/",
    introFundingLinkLabel: "how to get a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here is an overview of the four CLF-C02 exam domains and recommended study strategy.",
    tableTitle: "AWS Certified Cloud Practitioner (CLF-C02) Exam Domains",
    tableHeaders: ["Domain", "Domain Title", "Exam Weight", "Primary Topics"],
    tableRows: [
      ["1", "Cloud Concepts", "24%", "AWS Cloud value proposition, cloud economics, Well-Architected Framework"],
      ["2", "Security and Compliance", "30%", "AWS Shared Responsibility Model, IAM, compliance concepts, security groups"],
      ["3", "Cloud Technology and Services", "34%", "Core compute (EC2), storage (S3, EBS), database (RDS), networking (VPC)"],
      ["4", "Billing, Pricing, and Support", "12%", "AWS Pricing models, AWS Cost Explorer, Budgets, support plans"],
    ],
    sections: [
      {
        id: "exam-details",
        h2: "Exam structure and practical details",
        paragraphs: [
          "The CLF-C02 exam has 65 questions (multiple choice or multiple response) to be completed in 90 minutes. The passing score is 700 on a 100–1000 scale, and the exam costs approximately $100 USD (around €95).",
        ],
      },
      {
        id: "path-forward",
        h2: "Progressing from Cloud Practitioner to Solutions Architect",
        paragraphs: [
          "At Clarusway, learners cover all Cloud Practitioner essentials in the first weeks of the AWS training before elevating their hands-on skills directly to the more marketable AWS Certified Solutions Architect – Associate level.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Cloud Practitioner required before taking Solutions Architect Associate?",
        a: "No. AWS does not have mandatory prerequisites — you can take the Solutions Architect Associate (SAA-C03) directly.",
      },
      {
        q: "Is the AWS training eligible for German funding?",
        a: "Yes. Clarusway's AWS training is AZAV-certified and 100% funded with a Bildungsgutschein.",
      },
    ],
    ctaCourseTitle: "Start your AWS Cloud training in English",
    ctaCourseDesc: "100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/devops-aws/",
    relatedSlugs: ["aws-certifications", "cloud-engineer", "devops-engineer"],
  },

  "software-tester": {
    slug: "software-tester",
    lang: "en",
    cluster: "Software Testing",
    badge: "Career Guide",
    metaTitle: "What Does a Software Tester (SDET) Do? Tools and Entry | Clarusway",
    metaDescription:
      "What does a software tester / QA automation engineer (SDET) do? Tasks, tools (Java, Selenium, Playwright) and how to switch into testing.",
    h1: "What does a software tester do? Tasks, skills and career path",
    author: "Clarusway QA & SDET Team",
    updatedAt: "October 22, 2026",
    readTime: "6 min read",
    introParagraph1:
      "Software Testers and test automation engineers (SDETs) make sure that web applications, apps and APIs work without errors. For structured career changers, the field offers a clear, reliable entry into the software industry.",
    introCourseLinkLabel: "SDET Course: Software Testing and Automation",
    introCourseLinkTo: "/it-courses/software-development-engineer-in-test/",
    introFundingLinkLabel: "100% funding with a Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Find out how manual testing and test automation differ and which skills count in modern teams.",
    tableTitle: "Manual QA Tester vs. SDET (Test Automation)",
    tableHeaders: ["Role", "Focus", "Typical Test Tools"],
    tableRows: [
      ["QA Analyst (Manual)", "Test planning, exploratory testing, test case design", "Jira, Xray, Confluence, TestRail"],
      ["SDET / QA Automation Engineer", "Automated UI & API tests in the CI/CD cycle", "Java, Selenium, Playwright, Cucumber, REST Assured"],
    ],
    sections: [
      {
        id: "why-sdet",
        h2: "Why test automation is the key to your career",
        paragraphs: [
          "Today, companies release software weekly or even daily. That is why they specifically look for professionals who automate recurring tests with Java, Selenium, Cypress and Playwright.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need prior knowledge for the SDET course?",
        a: "No. We teach both the fundamentals of manual testing according to the ISTQB standard and how to program automated tests from scratch.",
      },
    ],
    ctaCourseTitle: "SDET Course: Software Testing and Automation",
    ctaCourseDesc: "Become a QA Automation Engineer — 100% funded with a Bildungsgutschein.",
    ctaCourseTo: "/it-courses/software-development-engineer-in-test/",
    relatedSlugs: ["istqb-certification", "full-stack-developer"],
  },

  "istqb-certification": {
    slug: "istqb-certification",
    lang: "en",
    cluster: "Software Testing",
    badge: "Certification Guide",
    metaTitle: "ISTQB Certification (CTFL): Exam and Benefits | Clarusway",
    metaDescription:
      "Everything about the ISTQB Certified Tester Foundation Level (CTFL): structure, exam, costs, and how to combine it with modern test automation.",
    h1: "ISTQB certification and the value of the Certified Tester (CTFL)",
    author: "Clarusway QA & SDET Team",
    updatedAt: "October 22, 2026",
    readTime: "5 min read",
    introParagraph1:
      "The ISTQB Certified Tester Foundation Level (CTFL) defines a common terminology and methodology for software testing worldwide and is mentioned particularly often in German job postings for QA roles.",
    introCourseLinkLabel: "SDET Course: Software Testing and Automation",
    introCourseLinkTo: "/it-courses/software-development-engineer-in-test/",
    introFundingLinkLabel: "Bildungsgutschein",
    introFundingLinkTo: "/bildungsgutschein/",
    introParagraph2:
      "Here are the key chapters of the ISTQB syllabus and why you should definitely combine the theory with hands-on test automation.",
    tableTitle: "ISTQB Foundation Level (CTFL) core topics",
    tableHeaders: ["Chapter", "Focus"],
    tableRows: [
      ["1. Fundamentals of Testing", "Why testing is necessary & the 7 testing principles"],
      ["2. Testing Throughout the Software Development Lifecycle", "Test levels (unit, integration, system, acceptance) & Agile"],
      ["3. Static Testing", "Reviews and early defect detection"],
      ["4. Test Analysis & Design", "Black-box, white-box and experience-based techniques"],
      ["5. Managing the Test Activities", "Test planning, risk management & defect management"],
      ["6. Test Tools", "Using test automation in projects"],
    ],
    sections: [
      {
        id: "combination",
        h2: "ISTQB foundation + hands-on test automation",
        paragraphs: [
          "While ISTQB provides the methodological basis, your hands-on experience with tools such as Selenium, Playwright, Postman and SQL is what counts in a job interview. Our SDET course combines both.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ISTQB content part of the Clarusway SDET course?",
        a: "Yes. In Phase 1, you learn the complete testing methodology according to the ISTQB standard, along with hands-on defect management in Jira.",
      },
    ],
    ctaCourseTitle: "Learn methodology + test automation",
    ctaCourseDesc: "Go to the funded SDET course in software testing and automation.",
    ctaCourseTo: "/it-courses/software-development-engineer-in-test/",
    relatedSlugs: ["software-tester", "career-change-into-it"],
  },
};

// Aliases for alternate guide slugs
DE_GUIDES["was-ist-agentic-ai"] = DE_GUIDES["agentic-ai"];
DE_GUIDES["siem"] = DE_GUIDES["was-ist-ein-siem"];
