import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import Breadcrumb from "../components/Breadcrumb";
import { ArrowRightIcon, BookOpenIcon, CalendarIcon, CheckCircleIcon, ClockIcon } from "../components/Icons";
import {
  BLOG_AUTHOR,
  BLOG_BASE,
  BLOG_CATEGORIES,
  BlogCategoryKey,
  BlogLang,
  BlogPost,
  blogCategoryLabel,
  blogPostPath,
  blogReadMinutes,
  formatBlogDate,
  getBlogPost,
  getBlogPosts,
} from "../data/blogData";

const DARK = "#1a1d2e";

// Language comes from the URL (not the context), so a language switch never
// renders a DE slug with EN data for a frame and bounces to the hub.
function useBlogLang(): BlogLang {
  return useLocation().pathname.startsWith("/en/") ? "en" : "de";
}

/* ---------------------------------------------------------------------------
   Shared bits
   ------------------------------------------------------------------------ */
function SearchIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

// "Our courses" box shown in the sidebar (replaces the old CTA card)
const COURSE_LINKS: { icon: "ai" | "cloud" | "cyber" | "code" | "test" | "compass"; de: string; en: string; deTo: string; enTo: string; tagDe: string; tagEn: string }[] = [
  { icon: "ai", de: "AI Engineering", en: "AI Engineering", deTo: "/it-kurse/ai-engineer-weiterbildung/", enTo: "/it-courses/ai-engineering/", tagDe: "Bildungsgutschein", tagEn: "Bildungsgutschein" },
  { icon: "cloud", de: "Cloud & DevOps", en: "Cloud & DevOps", deTo: "/it-kurse/aws-devops-weiterbildung/", enTo: "/it-courses/devops-aws/", tagDe: "Bildungsgutschein", tagEn: "Bildungsgutschein" },
  { icon: "cyber", de: "Cyber Security", en: "Cyber Security", deTo: "/it-kurse/cyber-security-weiterbildung/", enTo: "/it-courses/cyber-security/", tagDe: "Bildungsgutschein", tagEn: "Bildungsgutschein" },
  { icon: "code", de: "Full Stack Entwicklung", en: "Full Stack Development", deTo: "/it-kurse/full-stack-entwickler-weiterbildung/", enTo: "/it-courses/full-stack-developer/", tagDe: "Bildungsgutschein", tagEn: "Bildungsgutschein" },
  { icon: "test", de: "Software Testing (SDET)", en: "Software Testing (SDET)", deTo: "/it-kurse/sdet-weiterbildung/", enTo: "/it-courses/software-development-engineer-in-test/", tagDe: "Bildungsgutschein", tagEn: "Bildungsgutschein" },
  { icon: "compass", de: "IT-Orientierungskurs", en: "IT Orientation Course", deTo: "/it-orientierungskurs/", enTo: "/it-orientation-course/", tagDe: "AVGS", tagEn: "AVGS" },
];

const COURSE_ICON_PATHS: Record<string, string[]> = {
  ai: ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"],
  cloud: ["M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4.2 4.2 0 0 0 6.5 19Z"],
  cyber: ["M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z", "M9.5 12l1.8 1.8 3.4-3.6"],
  code: ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 6-3 12"],
  test: ["M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z", "m8.5 12.2 2.3 2.3 4.7-4.8"],
  compass: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m15.5 8.5-2 5-5 2 2-5 5-2Z"],
};

function LineIcon({ paths, className = "w-4 h-4" }: { paths: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function CoursesBox({ lang, highlightTo }: { lang: BlogLang; highlightTo?: string }) {
  const isEn = lang === "en";
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white overflow-hidden">
      <div className="px-5 pt-5 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e51a59] mb-1">{isEn ? "100 % fundable" : "100 % förderfähig"}</p>
        <p className="text-lg font-semibold text-[#1a1d2e] leading-snug">{isEn ? "Our courses" : "Unsere Kurse"}</p>
      </div>
      <ul className="px-2 pb-2">
        {COURSE_LINKS.map((c) => {
          const to = isEn ? c.enTo : c.deTo;
          const on = highlightTo === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${on ? "bg-[#fde8ef]" : "hover:bg-[#f6f7fb]"}`}
              >
                <span className={`w-8 h-8 shrink-0 rounded-[9px] flex items-center justify-center border ${on ? "bg-[#e51a59] border-[#e51a59] text-white" : "bg-[#fde8ef] border-[#e51a59]/15 text-[#e51a59]"}`}>
                  <LineIcon paths={COURSE_ICON_PATHS[c.icon]} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#1a1d2e] leading-tight group-hover:text-[#e51a59] transition-colors">{isEn ? c.en : c.de}</span>
                  <span className="block text-[11px] text-gray-500">{isEn ? c.tagEn : c.tagDe}</span>
                </span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#e51a59] group-hover:translate-x-0.5 transition-all" />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="p-4 pt-2 border-t border-gray-100">
        <Link
          to={isEn ? "/it-courses/" : "/it-kurse/"}
          className="inline-flex w-full items-center justify-center gap-2 h-11 rounded-xl bg-[#e51a59] hover:bg-[#c7154d] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2"
        >
          {isEn ? "Compare all IT courses" : "Alle IT-Kurse vergleichen"}
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

// Share buttons: LinkedIn & X open their share dialogs; Instagram & Medium have
// no web share link, so the article link is copied and the platform opens.
function ShareButtons({ title, lang }: { title: string; lang: BlogLang }) {
  const isEn = lang === "en";
  const [note, setNote] = useState("");
  const url = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  const enc = encodeURIComponent;

  const copyThenOpen = async (target: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setNote(isEn ? `Link copied – paste it in ${label}.` : `Link kopiert – füge ihn in ${label} ein.`);
    } catch {
      setNote(url);
    }
    window.open(target, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setNote(""), 4000);
  };

  const btn =
    "w-11 h-11 rounded-full border border-gray-200 bg-white text-[#1a1d2e] flex items-center justify-center transition-colors hover:bg-[#e51a59] hover:border-[#e51a59] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2";

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-400 mb-2.5">{isEn ? "Share this article" : "Artikel teilen"}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btn} aria-label="Instagram" title="Instagram" onClick={() => copyThenOpen("https://www.instagram.com/", "Instagram")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </button>
        <button type="button" className={btn} aria-label="Medium" title="Medium" onClick={() => copyThenOpen("https://medium.com/new-story", "Medium")}>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
            <ellipse cx="7" cy="12" rx="5" ry="5.5" />
            <ellipse cx="16" cy="12" rx="2.6" ry="5.2" />
            <ellipse cx="21" cy="12" rx="1" ry="4.6" />
          </svg>
        </button>
        <a
          className={btn}
          aria-label="LinkedIn"
          title="LinkedIn"
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
            <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z" />
          </svg>
        </a>
        <a
          className={btn}
          aria-label="X"
          title="X"
          href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]" aria-hidden="true">
            <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.74H5.58L16.67 19.2Z" />
          </svg>
        </a>
      </div>
      <p className="text-xs text-gray-500 mt-2 min-h-[1rem]" aria-live="polite">{note}</p>
    </div>
  );
}

function CategoryPill({ cat, lang, onDark = false }: { cat: BlogCategoryKey; lang: BlogLang; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full ${
        onDark ? "bg-white/90 text-[#e51a59]" : "bg-[#fde8ef] text-[#e51a59]"
      }`}
    >
      {blogCategoryLabel(cat, lang)}
    </span>
  );
}

function PostMeta({ post, className = "" }: { post: BlogPost; className?: string }) {
  const isEn = post.lang === "en";
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        <CalendarIcon className="w-3.5 h-3.5" />
        {formatBlogDate(post.date, post.lang)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon className="w-3.5 h-3.5" />
        {blogReadMinutes(post)} {isEn ? "min read" : "Min. Lesezeit"}
      </span>
    </div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  const isEn = post.lang === "en";
  return (
    <Link
      to={blogPostPath(post)}
      className="group flex flex-col h-full rounded-2xl bg-white border border-gray-200/80 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#e51a59]/30 hover:shadow-[0_18px_40px_rgba(26,29,46,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f6f7fb]">
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3">
          <CategoryPill cat={post.category} lang={post.lang} onDark />
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <PostMeta post={post} className="mb-3" />
        <h3 className="text-lg font-semibold leading-snug text-[#1a1d2e] mb-2 group-hover:text-[#e51a59] transition-colors">{post.title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59]">
          {isEn ? "Read article" : "Artikel lesen"}
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/* ===========================================================================
   1. BLOG HUB  (/blog/  ·  /en/blog/)
   ======================================================================== */
export function BlogHubPage() {
  const L = useBlogLang();
  const isEn = L === "en";
  const posts = useMemo(() => getBlogPosts(L), [L]);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<BlogCategoryKey | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      const hay = [p.title, p.excerpt, blogCategoryLabel(p.category, L), ...p.takeaways, ...p.sections.map((s) => s.title)].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [posts, query, cat, L]);

  const featured = posts[0];
  const path = BLOG_BASE[L];
  const breadcrumbs = [{ label: "Blog" }];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: DARK }} className="bg-white">
      <SeoHead
        title={isEn ? "Blog: IT Careers, Funding and Learning in Germany | Clarusway" : "Blog: IT-Karriere, Förderung und Lernen | Clarusway"}
        description={
          isEn
            ? "The Clarusway blog: practical articles on switching to IT, funding with a Bildungsgutschein or AVGS, applications and live online learning."
            : "Der Clarusway Blog: praktische Beiträge zum Quereinstieg in die IT, zur Förderung mit Bildungsgutschein oder AVGS, zu Bewerbungen und Live-Online-Lernen."
        }
        path={path}
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumb items={breadcrumbs} />

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #fff8f9 0%, #fff 60%)" }} className="relative overflow-hidden border-b border-gray-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 w-[520px] h-[520px] rounded-full opacity-60"
          style={{ background: "radial-gradient(circle, rgba(229,26,89,0.10) 0%, rgba(229,26,89,0) 65%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-14 sm:pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#fde8ef] text-[#e51a59] text-xs font-medium px-3.5 py-1.5 rounded-full mb-4">
              <BookOpenIcon className="w-4 h-4" />
              <span>Clarusway Blog</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.025em] text-[#1a1d2e] mb-4 leading-[1.08]">
              {isEn ? "Ideas, tips and news for your path into IT" : "Wissen, Tipps und Neues für deinen Weg in die IT"}
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {isEn
                ? "Practical articles on career changes, state funding, applications and learning live online – written by our advisors and instructors."
                : "Praxisnahe Beiträge zu Quereinstieg, staatlicher Förderung, Bewerbung und Live-Online-Lernen – geschrieben von unseren Beratern und Dozenten."}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
              <span className="inline-flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#e51a59]" />
                {posts.length} {isEn ? "articles" : "Artikel"}
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#e51a59]" />
                {BLOG_CATEGORIES.length} {isEn ? "topics" : "Themen"}
              </span>
            </div>
          </div>

          {featured && (
            <Link
              to={blogPostPath(featured)}
              className="group relative block rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(26,29,46,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-4"
            >
              <div className="aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d2e]/90 via-[#1a1d2e]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full bg-[#e51a59] text-white">
                    {isEn ? "Featured" : "Empfohlen"}
                  </span>
                  <CategoryPill cat={featured.category} lang={L} onDark />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white leading-snug mb-2">{featured.title}</h2>
                <p className="hidden sm:block text-sm text-white/80 leading-relaxed line-clamp-2">{featured.excerpt}</p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* SEARCH — overlaps the hero edge */}
      <section className="relative z-10 -mt-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <label htmlFor="blog-search" className="sr-only">
            {isEn ? "Search the blog" : "Blog durchsuchen"}
          </label>
          <div className="flex items-center gap-3 bg-white rounded-2xl border border-gray-200 shadow-[0_14px_40px_rgba(26,29,46,0.10)] px-5 h-16 focus-within:border-[#e51a59] focus-within:ring-4 focus-within:ring-[#e51a59]/10 transition">
            <SearchIcon className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isEn ? "Search articles, e.g. Bildungsgutschein, CV, cloud…" : "Artikel durchsuchen, z. B. Bildungsgutschein, Lebenslauf, Cloud…"}
              className="flex-1 min-w-0 bg-transparent outline-none text-base text-[#1a1d2e] placeholder:text-gray-400"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="text-sm font-medium text-gray-500 hover:text-[#e51a59] px-2 py-1">
                {isEn ? "Clear" : "Löschen"}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label={isEn ? "Categories" : "Kategorien"}>
            {[{ key: "all" as const, label: isEn ? "All" : "Alle", count: posts.length }, ...BLOG_CATEGORIES.map((c) => ({ key: c.key, label: c[L], count: posts.filter((p) => p.category === c.key).length }))].map((c) => {
              const on = cat === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c.key)}
                  className={`inline-flex items-center gap-2 h-11 px-4 rounded-full border text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2 ${
                    on ? "bg-[#1a1d2e] border-[#1a1d2e] text-white" : "bg-white border-gray-200 text-[#1a1d2e] hover:border-[#e51a59]/50 hover:text-[#e51a59]"
                  }`}
                >
                  {c.label}
                  <span className={`text-[11px] font-semibold rounded-full px-1.5 min-w-[20px] text-center ${on ? "bg-white/15 text-white" : "bg-[#f6f7fb] text-gray-500"}`}>{c.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500 mb-5" aria-live="polite">
            {filtered.length} {isEn ? (filtered.length === 1 ? "article" : "articles") : filtered.length === 1 ? "Artikel" : "Artikel"}
            {cat !== "all" ? ` · ${blogCategoryLabel(cat, L)}` : ""}
            {query.trim() ? ` · „${query.trim()}“` : ""}
          </p>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-[#f6f7fb] p-10 text-center">
              <p className="font-semibold text-[#1a1d2e] mb-1">{isEn ? "No articles found" : "Keine Artikel gefunden"}</p>
              <p className="text-sm text-gray-500 mb-5">{isEn ? "Try another search term or category." : "Versuche einen anderen Suchbegriff oder eine andere Kategorie."}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCat("all");
                }}
                className="inline-flex items-center h-11 px-5 rounded-xl bg-[#e51a59] text-white text-sm font-semibold"
              >
                {isEn ? "Show all articles" : "Alle Artikel anzeigen"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ===========================================================================
   2. BLOG POST  (/blog/:slug/  ·  /en/blog/:slug/)
   ======================================================================== */
export function BlogPostPage() {
  const { slug = "" } = useParams();
  const L = useBlogLang();
  const isEn = L === "en";
  const post = getBlogPost(L, slug);
  const [activeId, setActiveId] = useState<string>("");
  const [progress, setProgress] = useState(0);

  // Highlight the section in view + reading progress
  useEffect(() => {
    if (!post) return;
    const ids = post.sections.map((s) => s.id);
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) current = id;
      }
      setActiveId(current);
      const article = document.getElementById("blog-article");
      if (article) {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight * 0.6;
        setProgress(Math.max(0, Math.min(1, (160 - r.top) / Math.max(1, total))));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [post]);

  if (!post) return <Navigate to={BLOG_BASE[L]} replace />;

  const author = BLOG_AUTHOR[L];
  const others = getBlogPosts(L)
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const path = blogPostPath(post);
  const breadcrumbs = [{ label: "Blog", to: BLOG_BASE[L] }, { label: post.title }];
  const tocLabel = isEn ? "Contents" : "Inhalt";

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: isEn ? "en" : "de",
    author: { "@type": "Organization", name: author.name },
    publisher: { "@type": "Organization", name: "Clarusway" },
    mainEntityOfPage: path,
  };

  const Toc = ({ onPick }: { onPick?: () => void }) => (
    <nav aria-label={tocLabel}>
      <ol className="space-y-1">
        {post.sections.map((s, i) => {
          const on = s.id === activeId;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={onPick}
                className={`flex gap-3 rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
                  on ? "bg-[#fde8ef] text-[#e51a59] font-semibold" : "text-gray-600 hover:text-[#1a1d2e] hover:bg-[#f6f7fb]"
                }`}
              >
                <span className={`text-xs tabular-nums pt-0.5 ${on ? "text-[#e51a59]" : "text-gray-400"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>{s.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: DARK }} className="bg-white">
      <SeoHead title={post.metaTitle} description={post.metaDescription} path={path} ogImage={post.image} breadcrumbs={breadcrumbs} schema={schema} />
      <Breadcrumb items={breadcrumbs} />

      {/* reading progress */}
      <div className="fixed left-0 right-0 top-0 h-[3px] z-[60] pointer-events-none">
        <div className="h-full bg-[#e51a59] origin-left" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* HERO */}
      <section style={{ background: "linear-gradient(180deg, #fff8f9 0%, #fff 100%)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 text-center">
          <div className="flex justify-center mb-4">
            <CategoryPill cat={post.category} lang={L} />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.025em] text-[#1a1d2e] leading-[1.1] mb-4">{post.title}</h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-6">{post.excerpt}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-500">
            <span className="inline-flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#e51a59] text-white text-xs font-bold flex items-center justify-center">C</span>
              <span className="font-medium text-[#1a1d2e]">{author.name}</span>
            </span>
            <PostMeta post={post} className="!text-sm" />
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-9">
          <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(26,29,46,0.12)] aspect-[16/9] sm:aspect-[21/9] bg-[#f6f7fb]">
            <img src={post.image} alt={post.imageAlt} loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* BODY: sidebar left (index + CTA), content right */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-10 lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
            {/* desktop index */}
            <div className="hidden lg:block rounded-2xl border border-gray-200/80 bg-white p-4">
              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">{tocLabel}</p>
              <Toc />
            </div>
            {/* mobile index */}
            <details className="lg:hidden rounded-2xl border border-gray-200/80 bg-white group">
              <summary className="flex items-center justify-between cursor-pointer list-none px-5 h-14 text-sm font-semibold text-[#1a1d2e]">
                {tocLabel}
                <span className="text-[#e51a59] text-lg leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="px-2 pb-3">
                <Toc />
              </div>
            </details>
            <div className="hidden lg:block">
              <CoursesBox lang={L} highlightTo={post.cta.to} />
            </div>
          </aside>

          <article id="blog-article" className="min-w-0">
            <div className="rounded-2xl bg-[#f6f7fb] border border-gray-200/70 p-6 sm:p-7 mb-10">
              <p className="text-sm font-semibold text-[#1a1d2e] mb-3">{isEn ? "Key points" : "Das Wichtigste in Kürze"}</p>
              <ul className="space-y-2.5">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-gray-700 leading-relaxed">
                    <CheckCircleIcon className="w-5 h-5 text-[#e51a59] shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {post.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 mb-10">
                <h2 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.015em] text-[#1a1d2e] leading-tight mb-4">{s.title}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="text-[17px] text-gray-700 leading-[1.75] mb-4">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-2 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[17px] text-gray-700 leading-relaxed">
                        <span className="mt-[11px] w-1.5 h-1.5 rounded-full bg-[#e51a59] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* mobile: courses */}
            <div className="lg:hidden mb-10">
              <CoursesBox lang={L} highlightTo={post.cta.to} />
            </div>

            {/* AUTHOR */}
            <div className="rounded-2xl border border-gray-200/80 p-6 sm:p-7 flex flex-col sm:flex-row gap-5">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#e51a59] to-[#8a1c4a] text-white text-2xl font-bold flex items-center justify-center">C</div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e51a59] mb-1">{isEn ? "Written by" : "Geschrieben von"}</p>
                <p className="text-lg font-semibold text-[#1a1d2e]">{author.name}</p>
                <p className="text-sm text-gray-500 mb-3">{author.role}</p>
                <p className="text-[15px] text-gray-600 leading-relaxed mb-3">{author.bio}</p>
                <Link to={author.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59] hover:underline">
                  {author.linkLabel}
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <ShareButtons title={post.title} lang={L} />
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* MORE POSTS */}
      {others.length > 0 && (
        <section className="py-16 bg-[#f6f7fb] border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">Blog</p>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1a1d2e]">{isEn ? "More articles" : "Weitere Artikel"}</h2>
              </div>
              <Link to={BLOG_BASE[L]} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e51a59] hover:underline">
                {isEn ? "All articles" : "Alle Artikel"}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default BlogHubPage;
