import React, { useEffect, useRef, useState } from "react";

// ============================================================================
// IT ORIENTATION — "5 WEEKS · 5 IT FIELDS" PARTICLE GLOBE
// Same visual language as the homepage ClaruswayHeroShowpiece globe
// (plum dome, rose land particles, pulsing Germany, orbit ring), plus an
// icon of the active week formed by bright particles on the globe's face.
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

const GERMANY: [number, number] = [51.2, 9.0];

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

export default function OrientationWeeksGlobe({ weeks, lang }: { weeks: OrientationWeek[]; lang: string }) {
  const isEn = lang === "en";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const morphRef = useRef<((i: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Math.min(weeks.length, WEEK_ICONS.length);

  // Auto-advance every 4.5s like the homepage globe; pauses on hover/focus
  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), 4500);
    return () => clearInterval(t);
  }, [paused, count]);

  useEffect(() => {
    morphRef.current?.(active);
  }, [active]);

  // THREE.JS SCENE
  useEffect(() => {
    const THREE = (window as any).THREE;
    if (!THREE || !canvasRef.current || !containerRef.current) return;

    const DEG = Math.PI / 180;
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
    const R = 3.6;
    const ORBIT_R = R * 1.16;
    const FOV = 34;
    const tanHalf = Math.tan((FOV * Math.PI) / 360);
    const camZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      const need = ORBIT_R * 1.08;
      return Math.max(need / tanHalf, need / (aspect * tanHalf));
    };
    const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 100);
    camera.position.set(0, 0, camZ(W, H));
    camera.lookAt(0, 0, 0);

    const llToVec3 = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * DEG;
      const th = (lon + 180) * DEG;
      return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
    };

    // Globe group (rotates); Germany starts facing the viewer, as on the homepage
    const globe = new THREE.Group();
    scene.add(globe);
    const BASE_Y = -Math.PI / 2 - GERMANY[1] * DEG;
    globe.rotation.x = 0.38;
    globe.rotation.y = BASE_Y;
    const gerDir = llToVec3(GERMANY[0], GERMANY[1], 1).normalize();

    const uMouseLocal = { value: gerDir.clone() };
    const uHover = { value: 0 };
    const uReduced = { value: REDUCED ? 1 : 0 };
    const uTime = { value: 0 };
    const uIntro = { value: REDUCED ? Math.PI : 0.1 };

    // --- Plum dome (homepage colours, without the wave erosion) ---
    const domeGeo = new THREE.SphereGeometry(R * 0.965, 64, 64);
    const domeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime, uMouseLocal, uHover, uReduced },
      vertexShader: `
        varying vec3 vNormal; varying vec3 vView; varying vec3 vObjPos;
        void main() {
          vObjPos = normalize(position);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uMouseLocal; uniform float uHover; uniform float uReduced;
        varying vec3 vNormal; varying vec3 vView; varying vec3 vObjPos;
        void main() {
          float t = uTime * 0.55 * (1.0 - uReduced);
          float ndotv = clamp(dot(vNormal, vView), 0.0, 1.0);
          float alpha = 0.92 * smoothstep(0.05, 0.46, ndotv);
          vec3 p = normalize(vObjPos);
          float hoverInfluence = uHover * exp(-length(p - normalize(uMouseLocal)) * 4.2);
          vec3 q = vec3(sin(p.y * 3.4 + p.z * 2.1 + t * 0.6), sin(p.z * 3.1 - p.x * 2.6 + t * 0.5), sin(p.x * 2.9 + p.y * 2.4 - t * 0.45));
          float flow = smoothstep(-0.4, 0.85, sin(p.x * 3.8 + q.y * 2.1 + t * 0.4) * cos(p.y * 3.4 - q.z * 1.9));
          vec3 plumAbyss = vec3(0.176, 0.106, 0.239);
          vec3 plumCenter = vec3(0.490, 0.118, 0.298);
          vec3 wineCurrent = vec3(0.820, 0.145, 0.369);
          vec3 crimsonGlow = vec3(0.957, 0.447, 0.714);
          vec3 base = mix(plumAbyss, plumCenter, pow(max(ndotv, 0.0001), 0.65));
          base = mix(base, wineCurrent, flow * 0.62);
          base += crimsonGlow * hoverInfluence * 0.24;
          gl_FragColor = vec4(base, alpha);
        }`,
    });
    globe.add(new THREE.Mesh(domeGeo, domeMat));

    // --- Rose halo ---
    const haloGeo = new THREE.SphereGeometry(R * 1.11, 48, 48);
    const haloMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: { uHover },
      vertexShader: `varying vec3 vNormal; void main(){ vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uHover; varying vec3 vNormal;
        void main(){
          float rim = max(0.66 - dot(vNormal, vec3(0.0,0.0,1.0)), 0.0);
          vec3 c = mix(vec3(0.898,0.145,0.310), vec3(0.949,0.651,0.737), 0.35);
          gl_FragColor = vec4(c, rim*rim*rim*0.38*(0.22 + 0.08*uHover));
        }`,
    });
    globe.add(new THREE.Mesh(haloGeo, haloMat));

    // --- Land particles from the same earth-water mask, Germany pulses ---
    let landGeo: any = null;
    let landMat: any = null;
    let disposed = false;
    const buildLand = (mask: Uint8ClampedArray | null, mw: number, mh: number) => {
      if (disposed || landGeo) return;
      const n = MOBILE ? 9000 : 14000;
      const pos: number[] = [];
      const ger: number[] = [];
      const seeds: number[] = [];
      const rnd = makeRng(1337);
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const rr = Math.sqrt(Math.max(0, 1 - y * y));
        const th = i * 2.399963229728653;
        const x = Math.cos(th) * rr;
        const z = Math.sin(th) * rr;
        if (mask) {
          const lat = Math.asin(y) / DEG;
          const lon = Math.atan2(-z, x) / DEG;
          const mx = Math.floor(((lon + 180) / 360) * mw) % mw;
          const my = Math.min(mh - 1, Math.floor(((90 - lat) / 180) * mh));
          if (mask[(my * mw + mx) * 4] > 110) continue;
        }
        const r = R + 0.015;
        pos.push(x * r, y * r, z * r);
        const d = Math.acos(Math.min(1, Math.max(-1, x * gerDir.x + y * gerDir.y + z * gerDir.z))) / DEG;
        ger.push(d < 12 ? 1 : 0);
        seeds.push(rnd());
      }
      landGeo = new THREE.BufferGeometry();
      landGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      landGeo.setAttribute("aIsGermany", new THREE.Float32BufferAttribute(ger, 1));
      landGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));
      landMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime, uPR: { value: PR }, uIntro, uGer: { value: gerDir }, uMouseLocal, uHover },
        vertexShader: `
          attribute float aIsGermany; attribute float aSeed;
          uniform float uTime; uniform float uPR; uniform float uIntro; uniform vec3 uGer; uniform vec3 uMouseLocal; uniform float uHover;
          varying float vAlpha; varying vec3 vColor;
          void main(){
            vec3 pn = normalize(position);
            float hoverPush = uHover * exp(-length(pn - normalize(uMouseLocal)) * 4.5);
            vec4 wp = modelMatrix * vec4(position + pn * hoverPush * 0.14, 1.0);
            vec4 mv = viewMatrix * wp;
            vec3 vn = normalize(normalMatrix * pn);
            float facing = dot(vn, normalize(-mv.xyz));
            float front = smoothstep(-0.18, 0.25, facing);
            float sweep = 1.0 - smoothstep(uIntro - 0.15, uIntro + 0.25, acos(clamp(dot(pn, uGer), -1.0, 1.0)));
            if (aIsGermany > 0.5) {
              vColor = mix(vec3(0.898,0.145,0.310), vec3(1.0,0.88,0.94), 0.22 + 0.22*sin(uTime*3.2));
              vAlpha = front * sweep * (0.92 + 0.08*sin(uTime*3.5));
            } else {
              vColor = mix(vec3(0.949,0.651,0.737), vec3(0.992,0.914,1.0), aSeed*0.45 + hoverPush*0.4);
              vAlpha = mix(0.5, 0.9, pow(max(facing,0.0001), 0.65)) * front * sweep;
            }
            gl_PointSize = (aIsGermany > 0.5 ? 2.35 : (1.35 + hoverPush*0.7)) * uPR * (14.5 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying float vAlpha; varying vec3 vColor;
          void main(){ if (vAlpha <= 0.01) discard; float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
            gl_FragColor = vec4(vColor, vAlpha * (1.0 - smoothstep(0.16, 0.5, d))); }`,
      });
      globe.add(new THREE.Points(landGeo, landMat));
    };
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 512;
      const g = c.getContext("2d");
      if (!g) return buildLand(null, 1024, 512);
      g.drawImage(img, 0, 0, 1024, 512);
      try {
        buildLand(g.getImageData(0, 0, 1024, 512).data, 1024, 512);
      } catch {
        buildLand(null, 1024, 512);
      }
    };
    img.onerror = () => buildLand(null, 1024, 512);
    img.src = "/images/earth-water.png";

    // --- Orbit ring (solid hairline + dashed line), as on the homepage ---
    const orbit = new THREE.Group();
    orbit.rotation.x = 0.32;
    orbit.rotation.z = -0.12;
    scene.add(orbit);
    const torusGeo = new THREE.TorusGeometry(ORBIT_R, 0.04, 8, 180);
    torusGeo.rotateX(Math.PI / 2);
    const torusMat = new THREE.MeshBasicMaterial({ color: 0xe5254f, transparent: true, opacity: 0.1, depthWrite: false });
    orbit.add(new THREE.Mesh(torusGeo, torusMat));
    const dashPts: any[] = [];
    for (let i = 0; i <= 360; i++) {
      const a = (i / 360) * Math.PI * 2;
      dashPts.push(new THREE.Vector3(Math.cos(a) * ORBIT_R * 1.036, 0, Math.sin(a) * ORBIT_R * 1.036));
    }
    const dashGeo = new THREE.BufferGeometry().setFromPoints(dashPts);
    const dashMat = new THREE.LineDashedMaterial({ color: 0xa62357, dashSize: 0.13, gapSize: 0.13, transparent: true, opacity: 0.32, depthWrite: false });
    const dashLine = new THREE.Line(dashGeo, dashMat);
    dashLine.computeLineDistances();
    orbit.add(dashLine);
    // A small satellite travelling on the orbit
    const satGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xe51a59 });
    const sat = new THREE.Mesh(satGeo, satMat);
    orbit.add(sat);

    // --- Week icon: bright particles lying on the globe's face (camera-facing) ---
    const NI = MOBILE ? 2200 : 3400;
    const ICON_SCALE = R * 0.6;
    const LIFT = 0.28;
    const targets = WEEK_ICONS.map((id, k) => {
      const flat = sampleIcon(ICON_PATHS[id], NI, 21 + k);
      const t = new Float32Array(NI * 3);
      for (let i = 0; i < NI; i++) {
        const x = flat[i * 2] * ICON_SCALE;
        const y = flat[i * 2 + 1] * ICON_SCALE;
        t[i * 3] = x;
        t[i * 3 + 1] = y;
        t[i * 3 + 2] = Math.sqrt(Math.max(0, R * R - x * x - y * y)) + LIFT + (Math.random() - 0.5) * 0.12;
      }
      return t;
    });
    const cur = new Float32Array(NI * 3);
    const from = new Float32Array(NI * 3);
    const seed = new Float32Array(NI);
    const dir = new Float32Array(NI * 3);
    const rnd = makeRng(4242);
    // Start: all icon particles gathered at Germany, so the first icon "rises" out of it
    globe.updateMatrixWorld();
    const gerWorld = gerDir.clone().multiplyScalar(R + LIFT).applyMatrix4(globe.matrixWorld);
    for (let i = 0; i < NI; i++) {
      seed[i] = rnd();
      const u = rnd() * 2 - 1;
      const a = rnd() * Math.PI * 2;
      const q = Math.sqrt(1 - u * u);
      dir[i * 3] = Math.cos(a) * q;
      dir[i * 3 + 1] = u * 0.8;
      dir[i * 3 + 2] = Math.abs(Math.sin(a) * q);
      cur[i * 3] = gerWorld.x + (rnd() - 0.5) * 0.3;
      cur[i * 3 + 1] = gerWorld.y + (rnd() - 0.5) * 0.3;
      cur[i * 3 + 2] = gerWorld.z + (rnd() - 0.5) * 0.3;
    }
    const iconGeo = new THREE.BufferGeometry();
    const iconPos = new THREE.BufferAttribute(cur, 3);
    iconPos.setUsage(THREE.DynamicDrawUsage);
    iconGeo.setAttribute("position", iconPos);
    iconGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const uMouseWorld = { value: new THREE.Vector3(99, 99, 0) };
    const iconMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime, uPR: { value: PR }, uMouseWorld, uHover, uR: { value: R } },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime; uniform float uPR; uniform vec3 uMouseWorld; uniform float uHover; uniform float uR;
        varying float vAlpha; varying vec3 vColor;
        void main(){
          vec3 p = position;
          float d = distance(p.xy, uMouseWorld.xy);
          float h = uHover * exp(-d*d*0.5);
          p += normalize(p + 1e-4) * h * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float tw = 0.78 + 0.22 * sin(uTime * 2.2 + aSeed * 30.0);
          vec3 mist = vec3(0.996, 0.93, 0.97);
          vec3 pink = vec3(0.957, 0.447, 0.714);
          vColor = mix(mist, pink, step(0.78, aSeed) * 0.8 + h * 0.4);
          float depth = smoothstep(-uR * 0.2, uR, p.z);
          vAlpha = (0.55 + 0.45 * depth) * tw;
          gl_PointSize = (1.75 + aSeed * 0.9 + h * 0.8) * uPR * (14.5 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying float vAlpha; varying vec3 vColor;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          gl_FragColor = vec4(vColor, vAlpha * (1.0 - smoothstep(0.12, 0.5, d))); }`,
    });
    const iconPts = new THREE.Points(iconGeo, iconMat);
    iconPts.renderOrder = 10;
    scene.add(iconPts);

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
      morphDur = REDUCED ? 0.01 : 1.7;
    };
    morphRef.current = morphTo;

    // --- Pointer: hover ripple + drag-to-rotate ---
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velY = 0;
    let velX = 0;
    let hoverTarget = 0;
    const ray = new THREE.Vector3();
    const hit = new THREE.Vector3();
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      if (b.width <= 0) return;
      const nx = ((e.clientX - b.left) / b.width) * 2 - 1;
      const ny = -((e.clientY - b.top) / b.height) * 2 + 1;
      ray.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
      // plane z = 0 (icon hover)
      const tp = -camera.position.z / ray.z;
      uMouseWorld.value.copy(camera.position).addScaledVector(ray, tp);
      // sphere hit (land/dome hover)
      const bdot = camera.position.dot(ray);
      const cterm = camera.position.dot(camera.position) - R * R;
      const disc = bdot * bdot - cterm;
      if (disc >= 0) {
        hit.copy(camera.position).addScaledVector(ray, -bdot - Math.sqrt(disc));
        globe.updateMatrixWorld();
        globe.worldToLocal(hit);
        uMouseLocal.value.copy(hit).normalize();
        hoverTarget = 1;
      } else hoverTarget = 0.4;
      if (dragging) {
        velY = (e.clientX - lastX) * 0.005;
        velX = (e.clientY - lastY) * 0.003;
        lastX = e.clientX;
        lastY = e.clientY;
        globe.rotation.y += velY;
        globe.rotation.x = Math.max(0.1, Math.min(0.7, globe.rotation.x + velX));
      }
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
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

    // --- Loop (paused while off-screen) ---
    let raf = 0;
    let last = 0;
    let introP = REDUCED ? 1 : 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      time += dt;
      uTime.value = time;

      if (introP < 1) {
        introP = Math.min(1, introP + dt / 2.2);
        uIntro.value = introP * Math.PI * 1.15;
      }

      if (!dragging && !REDUCED) {
        velY *= 0.94;
        velX *= 0.94;
        // slow spin, gently drawn back so Germany stays near the front
        const drift = (BASE_Y + Math.sin(time * 0.18) * 0.55 - globe.rotation.y) * 0.004;
        globe.rotation.y += velY + drift + dt * 0.02;
      }
      if (!REDUCED) {
        const a = time * 0.42;
        sat.position.set(Math.cos(a) * ORBIT_R * 1.036, 0, Math.sin(a) * ORBIT_R * 1.036);
      } else sat.position.set(ORBIT_R * 1.036, 0, 0);

      if (morphTarget) {
        const e = (time - morphStart) / morphDur;
        let done = true;
        for (let i = 0; i < NI; i++) {
          let k = (e - seed[i] * 0.35) / 0.65;
          k = k < 0 ? 0 : k > 1 ? 1 : k;
          if (k < 1) done = false;
          k = k * k * (3 - 2 * k);
          const burst = Math.sin(k * Math.PI) * (0.35 + seed[i]) * 0.9;
          for (let j = 0; j < 3; j++) {
            const q = i * 3 + j;
            cur[q] = from[q] + (morphTarget[q] - from[q]) * k + dir[q] * burst;
          }
        }
        iconPos.needsUpdate = true;
        if (done) morphTarget = null;
      }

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

    // First icon rises out of Germany
    const firstT = window.setTimeout(() => morphTo(0), REDUCED ? 0 : 900);

    return () => {
      disposed = true;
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
      [domeGeo, domeMat, haloGeo, haloMat, torusGeo, torusMat, dashGeo, dashMat, satGeo, satMat, iconGeo, iconMat].forEach((o: any) => o.dispose());
      landGeo?.dispose();
      landMat?.dispose();
      renderer.dispose();
    };
  }, []);

  const list = weeks.slice(0, count);
  const activeIcon = WEEK_ICONS[active] || "full-stack";
  const activeWeek = list[active];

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
              aria-label={isEn ? "Particle globe showing the icon of the current course week" : "Partikel-Globus mit dem Symbol der aktuellen Kurswoche"}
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
