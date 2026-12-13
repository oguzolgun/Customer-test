import React, { useEffect, useRef, useState } from "react";

// ============================================================================
// IT ORIENTATION — "5 WEEKS · 5 IT FIELDS" PARTICLE GLOBE
// The active week's icon drawn in loose, frayed particles (homepage palette);
// particles on the right peel away from the icon, like the homepage wave.
// ============================================================================

type IconId = "full-stack" | "testing" | "cyber" | "cloud" | "ai";

export interface OrientationWeek {
  id: string | number;
  label: string;
  title: string;
  duration?: string;
  project?: string;
}

// Week order on the orientation page: 1 HTML/CSS · 2 JS & Testing · 3 Cyber · 4 Cloud · 5 Data & ML
const WEEK_ICONS: IconId[] = ["full-stack", "testing", "cyber", "cloud", "ai"];

const FIELD_NAMES: Record<IconId, { en: string; de: string }> = {
  "full-stack": { en: "Web Development", de: "Webentwicklung" },
  testing: { en: "Software Testing (SDET)", de: "Software Testing (SDET)" },
  cyber: { en: "Cyber Security (SOC)", de: "Cyber Security (SOC)" },
  cloud: { en: "Cloud & DevOps", de: "Cloud & DevOps" },
  ai: { en: "Data & AI", de: "Daten & KI" },
};

// Same 24×24 line icons as the homepage course chips
const ICON_PATHS: Record<IconId, string[]> = {
  "full-stack": ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m13.5 6-3 12"],
  testing: ["M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z", "m8.5 12.2 2.3 2.3 4.7-4.8"],
  cyber: ["M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z", "M9.5 12l1.8 1.8 3.4-3.6"],
  cloud: ["M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A5.5 5.5 0 0 0 7.7 8.4 4.2 4.2 0 0 0 6.5 19Z"],
  ai: ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z", "M12 8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 1 0 0-2.2Z"],
};

function WeekIcon({ id, className = "w-4 h-4" }: { id: IconId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICON_PATHS[id].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// Seeded RNG for stable particle layouts
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Samples the stroke of a 24×24 icon into flat (x, y) points in [-1, 1]
function sampleIcon(paths: string[], count: number, seed: number): Float32Array {
  const S = 240;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  const out = new Float32Array(count * 2);
  if (!g) return out;
  g.scale(S / 24, S / 24);
  g.lineWidth = 2.2;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = "#000";
  paths.forEach((p) => g.stroke(new Path2D(p)));
  const px = g.getImageData(0, 0, S, S).data;
  const pts: number[] = [];
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (px[(y * S + x) * 4 + 3] > 120) pts.push(x, y);
  const rnd = makeRng(seed);
  const m = pts.length / 2;
  for (let i = 0; i < count; i++) {
    const k = Math.floor(rnd() * m) * 2;
    out[i * 2] = (pts[k] + rnd() * 2) / (S / 2) - 1;
    out[i * 2 + 1] = -((pts[k + 1] + rnd() * 2) / (S / 2) - 1);
  }
  return out;
}

export default function OrientationWeeksGlobe({ weeks, lang, variant = "section" }: { weeks: OrientationWeek[]; lang: string; variant?: "hero" | "section" }) {
  const isEn = lang === "en";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const morphRef = useRef<((i: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Math.min(weeks.length, WEEK_ICONS.length);

  // Auto-advance every 5.5s; pauses on hover/focus
  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), 5500);
    return () => clearInterval(t);
  }, [paused, count]);

  useEffect(() => {
    morphRef.current?.(active);
  }, [active]);

  // THREE.JS SCENE — icon-only particle cloud, frayed, drifting off to the right
  useEffect(() => {
    const THREE = (window as any).THREE;
    if (!THREE || !canvasRef.current || !containerRef.current) return;

    const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MOBILE = window.innerWidth < 640;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    let W = container.clientWidth || 500;
    let H = container.clientHeight || 500;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H);
    const PR = renderer.getPixelRatio();

    const scene = new THREE.Scene();
    const S = 3.3; // icon half-size in world units
    const FOV = 34;
    const tanHalf = Math.tan((FOV * Math.PI) / 360);
    const camZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      const needH = S * 1.25;
      const needW = S * 1.45; // room for the drift on the right
      return Math.max(needH / tanHalf, needW / (aspect * tanHalf));
    };
    const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 100);
    camera.position.set(0.35, 0, camZ(W, H));
    camera.lookAt(0.35, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    const N = MOBILE ? 4200 : 7000;
    const rnd = makeRng(4242);

    // Frayed targets: icon stroke + a loose halo of stray particles around it
    const targets = WEEK_ICONS.map((id, k) => {
      const flat = sampleIcon(ICON_PATHS[id], N, 21 + k);
      const r2 = makeRng(77 + k);
      const t = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const gx = r2() + r2() + r2() - 1.5; // ~gaussian
        const gy = r2() + r2() + r2() - 1.5;
        const stray = r2() < 0.22 ? 0.55 + r2() * 0.9 : 0.12; // some particles wander off the line
        t[i * 3] = flat[i * 2] * S + gx * stray * 0.45;
        t[i * 3 + 1] = flat[i * 2 + 1] * S + gy * stray * 0.45;
        t[i * 3 + 2] = (r2() - 0.5) * S * 0.45 * (0.4 + stray);
      }
      return t;
    });

    const cur = new Float32Array(N * 3);
    const from = new Float32Array(N * 3);
    const seed = new Float32Array(N);
    const rand3 = new Float32Array(N * 3);
    const dir = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      seed[i] = rnd();
      rand3[i * 3] = rnd();
      rand3[i * 3 + 1] = rnd();
      rand3[i * 3 + 2] = rnd();
      const u = rnd() * 2 - 1;
      const a = rnd() * Math.PI * 2;
      const q = Math.sqrt(1 - u * u);
      dir[i * 3] = Math.cos(a) * q + 0.35;
      dir[i * 3 + 1] = u * 0.8;
      dir[i * 3 + 2] = Math.sin(a) * q;
      // start as a loose cloud
      cur[i * 3] = (rnd() - 0.5) * S * 2.4;
      cur[i * 3 + 1] = (rnd() - 0.5) * S * 2.0;
      cur[i * 3 + 2] = (rnd() - 0.5) * S;
    }
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(cur, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand3, 3));

    const uTime = { value: 0 };
    const uHover = { value: 0 };
    const uMouse = { value: new THREE.Vector3(99, 99, 0) };
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime, uHover, uMouse, uPR: { value: PR }, uS: { value: S }, uReduced: { value: REDUCED ? 1 : 0 } },
      vertexShader: `
        attribute float aSeed; attribute vec3 aRand;
        uniform float uTime; uniform float uHover; uniform vec3 uMouse; uniform float uPR; uniform float uS; uniform float uReduced;
        varying float vAlpha; varying vec3 vColor;
        void main(){
          vec3 p = position;
          float t = uTime * (1.0 - uReduced);
          float nx = clamp(p.x / uS, -1.2, 1.4);

          // living jitter (more on the right side)
          float side = smoothstep(-0.6, 1.0, nx);
          p += vec3(sin(t*1.1 + aRand.x*24.0), cos(t*0.95 + aRand.y*22.0), sin(t*1.05 + aRand.z*26.0)) * (0.03 + 0.07*side);

          // drift: right-side particles peel away to the right in loops, then return to the icon
          float drifter = step(0.42, aRand.x) * smoothstep(-0.45, 0.8, nx + (aRand.y - 0.5) * 0.6);
          float ph = fract(t * (0.07 + 0.12 * aRand.z) + aSeed);
          float travel = drifter * ph * ph;
          p += vec3(1.0, (aRand.y - 0.5) * 0.9, (aRand.z - 0.5) * 0.7) * travel * uS * 1.25;
          p.y += sin(t * 0.8 + aSeed * 12.0) * travel * 0.45;

          // hover ripple
          float d = distance(p.xy, uMouse.xy);
          float h = uHover * exp(-d*d*0.6);
          p.xy += normalize(p.xy - uMouse.xy + 1e-4) * h * 0.35;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float depth = smoothstep(-uS*0.4, uS*0.4, p.z);
          vec3 wine = vec3(0.541, 0.110, 0.290);   // #8A1C4A
          vec3 berry = vec3(0.898, 0.102, 0.349);  // #E51A59
          vec3 rose = vec3(0.949, 0.651, 0.737);   // #F2A6BC
          vColor = mix(rose, wine, depth * 0.85);
          vColor = mix(vColor, berry, step(0.8, aSeed) * 0.75 + h * 0.4);
          vColor = mix(vColor, mix(rose, berry, aRand.z * 0.6), travel * 0.6);
          float fadeOut = 1.0 - smoothstep(0.55, 1.0, ph) * drifter;
          vAlpha = mix(0.45, 0.95, depth) * fadeOut * (1.0 - travel * 0.2);
          gl_PointSize = (1.3 + aSeed * 0.95 + h * 0.7) * uPR * (16.0 / -mv.z) * (1.0 - travel * 0.25);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying float vAlpha; varying vec3 vColor;
        void main(){ if (vAlpha <= 0.01) discard; float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          gl_FragColor = vec4(vColor, vAlpha * (1.0 - smoothstep(0.14, 0.5, d))); }`,
    });
    group.add(new THREE.Points(geo, mat));

    let time = 0;
    let morphTarget: Float32Array | null = null;
    let morphStart = 0;
    let morphDur = 1.7;
    const morphTo = (i: number) => {
      const t = targets[i % targets.length];
      if (!t) return;
      from.set(cur);
      morphTarget = t;
      morphStart = time;
      morphDur = REDUCED ? 0.01 : 1.1;
    };
    morphRef.current = morphTo;

    // Pointer: ripple + drag to turn
    let dragging = false;
    let lastX = 0;
    let vel = 0;
    let ry = 0;
    let hoverTarget = 0;
    const ray = new THREE.Vector3();
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      if (b.width <= 0) return;
      ray.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1, 0.5).unproject(camera).sub(camera.position).normalize();
      uMouse.value.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
      hoverTarget = 1;
      if (dragging) {
        vel = (e.clientX - lastX) * 0.005;
        lastX = e.clientX;
        ry = Math.max(-0.9, Math.min(0.9, ry + vel));
      }
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      if (e.pointerType !== "touch") canvas.setPointerCapture(e.pointerId);
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = () => {
      hoverTarget = 0;
      dragging = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min((now - last) / 1000, 0.25) : 0.016;
      last = now;
      time += dt;
      uTime.value = time;

      if (morphTarget) {
        const e = (time - morphStart) / morphDur;
        let done = true;
        for (let i = 0; i < N; i++) {
          let k = (e - seed[i] * 0.3) / 0.7;
          k = k < 0 ? 0 : k > 1 ? 1 : k;
          if (k < 1) done = false;
          k = k * k * (3 - 2 * k);
          const burst = Math.sin(k * Math.PI) * (0.3 + seed[i]) * 0.45;
          for (let j = 0; j < 3; j++) {
            const q = i * 3 + j;
            cur[q] = from[q] + (morphTarget[q] - from[q]) * k + dir[q] * burst;
          }
        }
        posAttr.needsUpdate = true;
        if (done) morphTarget = null;
      }

      if (!dragging) {
        vel *= 0.92;
        ry *= 0.985;
      }
      group.rotation.y = ry + (REDUCED ? 0 : Math.sin(time * 0.35) * 0.14);
      group.rotation.x = REDUCED ? 0 : Math.sin(time * 0.27) * 0.08;
      uHover.value += (hoverTarget - uHover.value) * 0.08;
      renderer.render(scene, camera);
    };
    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver((es) => es.forEach((en) => (en.isIntersecting ? start() : stop())), { rootMargin: "120px" });
    io.observe(container);

    const ro = new ResizeObserver(() => {
      W = container.clientWidth || 500;
      H = container.clientHeight || 500;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.position.z = camZ(W, H);
      camera.updateProjectionMatrix();
    });
    ro.observe(container);

    const firstT = window.setTimeout(() => morphTo(0), REDUCED ? 0 : 500);

    return () => {
      morphRef.current = null;
      window.clearTimeout(firstT);
      stop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  const list = weeks.slice(0, count);
  const activeIcon = WEEK_ICONS[active] || "full-stack";
  const activeWeek = list[active];

  if (variant === "hero") {
    return (
      <div
        className="w-full max-w-[520px] mx-auto flex flex-col items-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div ref={containerRef} className="relative w-[min(88vw,360px)] h-[min(88vw,360px)] sm:w-[440px] sm:h-[440px] xl:w-[500px] xl:h-[500px] select-none">
          <canvas
            ref={canvasRef}
            className="w-full h-full block cursor-grab active:cursor-grabbing touch-pan-y"
            aria-label={isEn ? "Particle cloud showing the icon of the current course week" : "Partikelwolke mit dem Symbol der aktuellen Kurswoche"}
          />
          {activeWeek && (
            <div className="absolute left-1/2 bottom-2 -translate-x-1/2 pointer-events-none max-w-[92%]">
              <div
                key={active}
                className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-[11px] bg-white/95 backdrop-blur-md border border-[#e51a59]/30 shadow-[0_10px_28px_rgba(229,26,89,0.14),0_2px_8px_rgba(26,29,46,0.06)]"
                style={{ animation: "weekChipReveal 0.35s cubic-bezier(0.16, 1, 0.3, 1)" }}
              >
                <span className="w-6 h-6 shrink-0 rounded-[7px] bg-[#fde8ef] border border-[#e51a59]/20 flex items-center justify-center text-[#e51a59]">
                  <WeekIcon id={activeIcon} className="w-3.5 h-3.5" />
                </span>
                <span className="flex flex-col leading-tight min-w-0">
                  <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#e51a59]">
                    {activeWeek.label} · {isEn ? FIELD_NAMES[activeIcon].en : FIELD_NAMES[activeIcon].de}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#1a1d2e] truncate">{activeWeek.title}</span>
                </span>
              </div>
            </div>
          )}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2" role="group" aria-label={isEn ? "Course weeks" : "Kurswochen"}>
          {list.map((w, i) => {
            const on = i === active;
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={on}
                aria-label={`${w.label}: ${w.title}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2 ${
                  on ? "bg-[#e51a59] border-[#e51a59] text-white" : "bg-white border-gray-200 text-[#1a1d2e] hover:border-[#e51a59]/50"
                }`}
              >
                <WeekIcon id={WEEK_ICONS[i]} className="w-3.5 h-3.5" />
                <span>{isEn ? `Week ${i + 1}` : `Woche ${i + 1}`}</span>
              </button>
            );
          })}
        </div>
        <style>{`@keyframes weekChipReveal { from { opacity: 0; transform: translateY(6px) scale(0.96); } to { opacity: 1; transform: none; } }`}</style>
      </div>
    );
  }

  return (
    <section className="py-16 bg-[#f6f7fb] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="order-2 lg:order-1">
          <div className="text-xs font-medium uppercase tracking-widest mb-2 text-[#e51a59]">
            {isEn ? "5 weeks · 5 IT fields" : "5 Wochen · 5 IT-Bereiche"}
          </div>
          <h2 className="font-medium tracking-[-0.02em] text-2xl sm:text-3xl mb-3 text-[#1a1d2e]">
            {isEn ? "Every week, a new IT field to test" : "Jede Woche ein neues IT-Feld zum Ausprobieren"}
          </h2>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
            {isEn
              ? "Work hands-on in a different field each week, from web and testing to cyber security, cloud and data. At the end you know which path fits you."
              : "Jede Woche arbeitest du praktisch in einem anderen Bereich, von Web und Testing über Cyber Security und Cloud bis zu Data. Am Ende weißt du, welcher Weg zu dir passt."}
          </p>

          <div className="grid gap-2.5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            {list.map((w, i) => {
              const icon = WEEK_ICONS[i];
              const on = i === active;
              return (
                <button
                  key={w.id}
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group text-left flex items-start gap-3.5 rounded-2xl border bg-white px-4 py-3.5 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#e51a59] focus-visible:ring-offset-2 ${
                    on ? "border-[#e51a59] shadow-[0_10px_28px_rgba(229,26,89,0.14)] lg:translate-x-1" : "border-gray-200 hover:border-[#e51a59]/40"
                  }`}
                >
                  <span className={`w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center border transition-colors ${on ? "bg-[#e51a59] text-white border-[#e51a59]" : "bg-[#fde8ef] text-[#e51a59] border-[#e51a59]/20"}`}>
                    <WeekIcon id={icon} className="w-[18px] h-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e51a59]">
                      {w.label} · {isEn ? FIELD_NAMES[icon].en : FIELD_NAMES[icon].de}
                    </span>
                    <span className="block font-heading text-[15px] sm:text-base font-semibold text-[#1a1d2e] leading-snug">{w.title}</span>
                    {w.project && (
                      <span className={`block text-xs sm:text-[13px] text-gray-500 leading-snug overflow-hidden transition-all duration-300 ${on ? "max-h-12 mt-1 opacity-100" : "max-h-0 opacity-0"}`}>
                        {isEn ? "Project: " : "Projekt: "}
                        {w.project}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <div
            ref={containerRef}
            className="relative w-[min(92vw,380px)] h-[min(92vw,380px)] sm:w-[460px] sm:h-[460px] xl:w-[540px] xl:h-[540px] select-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block cursor-grab active:cursor-grabbing touch-pan-y"
              aria-label={isEn ? "Particle cloud showing the icon of the current course week" : "Partikelwolke mit dem Symbol der aktuellen Kurswoche"}
            />
            {activeWeek && (
              <div className="absolute left-1/2 bottom-1 -translate-x-1/2 pointer-events-none">
                <div
                  key={active}
                  className="flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-[11px] bg-white/95 backdrop-blur-md border border-[#e51a59]/30 shadow-[0_10px_28px_rgba(229,26,89,0.14),0_2px_8px_rgba(26,29,46,0.06)] whitespace-nowrap"
                  style={{ animation: "weekChipReveal 0.35s cubic-bezier(0.16, 1, 0.3, 1)" }}
                >
                  <span className="w-6 h-6 rounded-[7px] bg-[#fde8ef] border border-[#e51a59]/20 flex items-center justify-center text-[#e51a59]">
                    <WeekIcon id={activeIcon} className="w-3.5 h-3.5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#e51a59]">{activeWeek.label}</span>
                    <span className="text-[12.5px] font-semibold text-[#1a1d2e]">{isEn ? FIELD_NAMES[activeIcon].en : FIELD_NAMES[activeIcon].de}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes weekChipReveal { from { opacity: 0; transform: translateY(6px) scale(0.96); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
