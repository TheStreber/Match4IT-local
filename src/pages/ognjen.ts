import "../styles/global.css";
import "./ognjen.css";

type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Animation"
  | "Backend"
  | "Database"
  | "AI & Tools";

interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
  blurb: string;
  years?: number;
}

interface Project {
  title: string;
  desc: string;
  stack: string[];
}

const skills: Skill[] = [
  // Languages
  { name: "TypeScript", level: 95, category: "Languages", years: 8, blurb: "Default für jede neue Codebase. Strikte Typen, exhaustive Checks, Zero-Runtime-Cost." },
  { name: "JavaScript", level: 95, category: "Languages", years: 15, blurb: "Vanilla wenn nötig, modular wenn möglich. ESM, async/await, modernes DOM." },
  { name: "SQL", level: 85, category: "Languages", years: 7, blurb: "PostgreSQL-Dialekt, RLS, Window Functions, CTEs. Saubere Migrations sind Pflicht." },
  { name: "Python", level: 70, category: "Languages", years: 5, blurb: "Scripting, Data-Munging und schnelle Prototypen. Nicht meine Hauptbühne — aber zuverlässig." },

  // Frontend
  { name: "React", level: 92, category: "Frontend", years: 12, blurb: "Hooks-First, Server-Components-aware, Suspense für Daten-Boundaries." },
  { name: "Tailwind CSS", level: 90, category: "Frontend", years: 4, blurb: "Utility-First. CSS-Variablen für Brand-Tokens. v4 mit CSS-first Theme." },
  { name: "Next.js", level: 85, category: "Frontend", years: 4, blurb: "App Router, Server Actions, Streaming. Vercel-Deploy ohne Drama." },
  { name: "Vite", level: 88, category: "Frontend", years: 3, blurb: "Dev-Server in Sekunden, HMR, das einfach funktioniert. Production-Build via Rollup." },

  // Animation
  { name: "GSAP", level: 80, category: "Animation", years: 3, blurb: "Wenn Timelines komplex werden. ScrollTrigger ist mein Lieblings-Plugin." },
  { name: "Framer Motion", level: 78, category: "Animation", years: 3, blurb: "Deklarative Animation in React. Layout-Animations für UI-State-Wechsel." },
  { name: "CSS Animations", level: 88, category: "Animation", years: 5, blurb: "@keyframes, transform-3d, prefers-reduced-motion. 60fps oder gar nicht." },

  // Backend
  { name: "Node.js", level: 88, category: "Backend", years: 11, blurb: "Edge-Runtime bevorzugt, klassisch wenn nötig. Streams, Workers, async iteration." },
  { name: "Edge Functions", level: 80, category: "Backend", years: 2, blurb: "Deno-basiert auf Supabase, schnell und global. CORS-Hölle inklusive." },
  { name: "REST & GraphQL", level: 85, category: "Backend", years: 5, blurb: "REST für CRUD, GraphQL wenn Beziehungen tief werden. Beides typsicher von Client bis Server." },

  // Database
  { name: "PostgreSQL", level: 88, category: "Database", years: 5, blurb: "Row-Level-Security, Trigger, Materialized Views. Mein Lieblings-DB-System." },
  { name: "Supabase", level: 90, category: "Database", years: 2, blurb: "Auth + DB + Storage + Edge in einem Stack. 35+ produktive Migrations live." },
  { name: "Convex", level: 78, category: "Database", years: 1, blurb: "Realtime-reaktiver State. Server-Funktionen, die sich anfühlen wie React-Hooks." },
  { name: "Firebase", level: 75, category: "Database", years: 3, blurb: "Firestore + Auth wenn schnell prototyping. Limits kennen, dann skaliert es." },

  // AI & Tools
  { name: "Anthropic API", level: 90, category: "AI & Tools", years: 1, blurb: "Claude für Lead-Qualifizierung, Code-Review, agent-basierte Workflows. Prompt-Caching ist Pflicht." },
  { name: "Claude Code", level: 95, category: "AI & Tools", years: 1, blurb: "Täglicher Driver. Multi-Agent Workflows, MCP-Server, Custom Skills." },
  { name: "Git", level: 92, category: "AI & Tools", years: 15, blurb: "Rebase > Merge wo möglich. Conventional Commits, semantic-release, atomic history." },
  { name: "Docker", level: 72, category: "AI & Tools", years: 5, blurb: "Compose für lokale Dev-Stacks, Distroless für Prod-Images." },
];

const categories: SkillCategory[] = [
  "Languages",
  "Frontend",
  "Animation",
  "Backend",
  "Database",
  "AI & Tools",
];

const projects: Project[] = [
  {
    title: "Match4Solutions Sales-Dashboard",
    desc: "Realtime-CRM mit Lead-Routing, Gemini-Qualifizierung und 35+ Supabase-Migrationen — produktiv im Vertrieb seit Mai 2026.",
    stack: ["TypeScript", "Supabase", "Edge Functions", "PostgreSQL", "Tailwind"],
  },
  {
    title: "Match4IT Campus",
    desc: "Lernplattform für die nächste Generation IT-Talente. Kurse, Projekte, Community — modulares Monorepo.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind"],
  },
  {
    title: "Match4IT Bildungs-Site",
    desc: "Marketing-Front mit animierten Hero-Sequenzen, Photo-CDN-Migration und Performance-Tuning.",
    stack: ["React", "Framer Motion", "Tailwind", "Vite"],
  },
];

/* ---------- Counter animation ---------- */
function animateCounter(el: HTMLElement, target: number, suffix: string, duration = 1600): void {
  const start = performance.now();
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const value = Math.round(easeOut(t) * target);
    el.textContent = `${value.toLocaleString("de-DE")}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initCounters(): void {
  const stats = document.querySelectorAll<HTMLElement>(".stat");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const stat = entry.target as HTMLElement;
        const counter = stat.querySelector<HTMLElement>("[data-counter]");
        if (!counter) return;
        const target = Number(stat.dataset.target ?? "0");
        const suffix = stat.dataset.suffix ?? "";
        animateCounter(counter, target, suffix);
        io.unobserve(stat);
      });
    },
    { threshold: 0.5 }
  );
  stats.forEach((s) => io.observe(s));
}

/* ---------- Radar chart ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";

function buildRadar(): void {
  const svg = document.querySelector<SVGSVGElement>(".radar-svg");
  if (!svg) return;

  const radius = 130;
  const angles = categories.map(
    (_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / categories.length
  );
  const catScores = categories.map((cat) => {
    const items = skills.filter((s) => s.category === cat);
    return items.reduce((sum, s) => sum + s.level, 0) / items.length;
  });

  // Grid (5 concentric hexagons)
  const grid = svg.querySelector(".radar-grid")!;
  for (let level = 1; level <= 5; level++) {
    const r = (radius * level) / 5;
    const points = angles
      .map((a) => `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`)
      .join(" ");
    const poly = document.createElementNS(SVG_NS, "polygon");
    poly.setAttribute("points", points);
    poly.setAttribute("class", `grid-poly grid-poly-${level}`);
    grid.appendChild(poly);
  }

  // Axes
  const axes = svg.querySelector(".radar-axes")!;
  angles.forEach((a) => {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", "0");
    line.setAttribute("y1", "0");
    line.setAttribute("x2", (Math.cos(a) * radius).toFixed(2));
    line.setAttribute("y2", (Math.sin(a) * radius).toFixed(2));
    line.setAttribute("class", "axis-line");
    axes.appendChild(line);
  });

  // Labels
  const labels = svg.querySelector(".radar-labels")!;
  categories.forEach((cat, i) => {
    const a = angles[i];
    const r = radius + 22;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("x", x.toFixed(2));
    text.setAttribute("y", y.toFixed(2));
    text.setAttribute(
      "text-anchor",
      Math.abs(x) < 5 ? "middle" : x > 0 ? "start" : "end"
    );
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("class", "axis-label");
    text.textContent = cat;
    labels.appendChild(text);
  });

  // Data polygon
  const dataPoly = svg.querySelector<SVGPolygonElement>(".radar-data");
  if (dataPoly) {
    const dataPoints = catScores.map((score, i) => {
      const r = (score / 100) * radius;
      return `${(Math.cos(angles[i]) * r).toFixed(2)},${(Math.sin(angles[i]) * r).toFixed(2)}`;
    });
    dataPoly.setAttribute("points", dataPoints.join(" "));
  }

  // Data points
  const pointsGroup = svg.querySelector(".radar-points")!;
  catScores.forEach((score, i) => {
    const r = (score / 100) * radius;
    const cx = Math.cos(angles[i]) * r;
    const cy = Math.sin(angles[i]) * r;
    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", cx.toFixed(2));
    circle.setAttribute("cy", cy.toFixed(2));
    circle.setAttribute("r", "4");
    circle.setAttribute("class", "data-point");
    (circle as SVGCircleElement).style.animationDelay = `${0.9 + i * 0.08}s`;
    pointsGroup.appendChild(circle);
  });

  // Legend
  const legend = document.querySelector<HTMLElement>("[data-radar-legend]");
  if (legend) {
    legend.innerHTML = categories
      .map(
        (cat, i) => `
        <li class="radar-legend-item">
          <div class="legend-head">
            <span class="legend-cat">${cat}</span>
            <span class="legend-score">${Math.round(catScores[i])}%</span>
          </div>
          <div class="legend-bar">
            <span class="legend-bar-fill" style="--target: ${catScores[i]}%"></span>
          </div>
        </li>
      `
      )
      .join("");
  }
}

/* ---------- Skill grid + filter ---------- */
let activeFilter: SkillCategory | "All" = "All";

function buildFilterBar(): void {
  const bar = document.querySelector<HTMLElement>("[data-filter-bar]");
  if (!bar) return;
  const filters: Array<SkillCategory | "All"> = ["All", ...categories];
  bar.innerHTML = filters
    .map(
      (f) => `
      <button type="button" class="filter-pill" data-filter="${f}" aria-pressed="${
        f === activeFilter
      }">
        ${f === "All" ? "Alle" : f}
      </button>
    `
    )
    .join("");

  bar.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
    if (!btn) return;
    activeFilter = (btn.dataset.filter ?? "All") as SkillCategory | "All";
    bar.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.filter === activeFilter));
    });
    applyFilter();
  });
}

function applyFilter(): void {
  document.querySelectorAll<HTMLElement>("[data-skill-card]").forEach((card) => {
    const cat = card.dataset.category as SkillCategory;
    const show = activeFilter === "All" || activeFilter === cat;
    card.style.display = show ? "" : "none";
  });
}

function buildSkillGrid(): void {
  const grid = document.querySelector<HTMLElement>("[data-skill-grid]");
  if (!grid) return;
  grid.innerHTML = skills
    .map(
      (s, i) => `
      <article class="skill-card" data-skill-card data-category="${s.category}" style="--delay: ${i * 50}ms; --target: ${s.level}%">
        <header class="skill-card-head">
          <span class="skill-tag">${s.category}</span>
          <span class="skill-level">${s.level}%</span>
        </header>
        <h3 class="skill-name">${s.name}</h3>
        <div class="skill-bar" aria-hidden="true">
          <span class="skill-bar-fill"></span>
        </div>
        <button class="skill-toggle" type="button" aria-expanded="false">Details</button>
        <p class="skill-blurb">${s.blurb}${
        s.years ? ` <em>· ${s.years} Jahre</em>` : ""
      }</p>
      </article>
    `
    )
    .join("");

  grid.addEventListener("click", (e) => {
    const toggle = (e.target as HTMLElement).closest<HTMLButtonElement>(".skill-toggle");
    if (!toggle) return;
    const card = toggle.closest<HTMLElement>(".skill-card");
    if (!card) return;
    const open = card.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Schließen" : "Details";
  });
}

/* ---------- Projects ---------- */
function buildProjects(): void {
  const grid = document.querySelector<HTMLElement>("[data-projects]");
  if (!grid) return;
  grid.innerHTML = projects
    .map(
      (p) => `
      <article class="project-card">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-stack">
          ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

/* ---------- IntersectionObserver for in-view reveals ---------- */
function initInViewReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>(
    ".skill-card, .radar-legend-item"
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );
  targets.forEach((t) => io.observe(t));
}

function init(): void {
  buildRadar();
  buildSkillGrid();
  buildFilterBar();
  buildProjects();
  initCounters();
  initInViewReveals();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
