import { profile, projects } from "./data";
import type { Project } from "./types";

/** Chart coordinate space. Everything in the SVG is drawn in these units. */
export const SKY = { w: 1000, h: 700 };

export type Kind = "live" | "code" | "progress" | "role";

export interface Star {
  id: string;
  name: string;
  line: string;
  kind: Kind;
  /** 1 (faint) to 3 (bright). */
  mag: 1 | 2 | 3;
  greek: string;
  x: number;
  y: number;
  /** Where the name sits relative to the star, in on-screen units. */
  label: { dx: number; dy: number; anchor: "start" | "end" };
  project?: Project;
  role?: (typeof profile.experience)[number];
}

export interface Constellation {
  id: string;
  name: string;
  sub: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  stars: Star[];
  /** Index pairs into `stars`. */
  edges: [number, number][];
}

const GREEK = "αβγδεζηθικλμνξοπρστυφχψω".split("");
const flagship = new Set(["resident-os", "hr-agentic-rag-copilot", "fabricops", "roastcast", "guardmem", "storyflow", "lid"]);
const unfinished = /progress|active build|not started|ongoing/i;

type Group = { id: string; name: string; sub: string; cx: number; cy: number; rx: number; ry: number };

const groups: Group[] = [
  { id: "day-work", name: "Day Work", sub: "Where I've been employed", cx: 135, cy: 175, rx: 80, ry: 85 },
  { id: "agents", name: "Agents & RAG", sub: "Governed LLM systems", cx: 480, cy: 205, rx: 205, ry: 150 },
  { id: "services", name: "Services & MLOps", sub: "APIs, curricula, tooling", cx: 855, cy: 190, rx: 105, ry: 135 },
  { id: "research", name: "ML Research", sub: "Deep learning, vision, NLP", cx: 260, cy: 530, rx: 175, ry: 115 },
  { id: "data", name: "Data Analysis", sub: "Spatial, finance, SQL", cx: 730, cy: 525, rx: 175, ry: 110 },
];

/** Each project belongs to exactly one constellation. */
function groupOf(p: Project): string {
  if (p.categories.includes("deeplearning")) return "research";
  if (p.categories.includes("bigdata")) return "data";
  if (p.categories.includes("microservices") && !flagship.has(p.slug)) return "services";
  return "agents";
}

/** The viewBox that frames one constellation, keeping the chart's aspect ratio. */
export function frame(c: Pick<Constellation, "cx" | "cy" | "rx" | "ry"> | null) {
  if (!c) return [0, 0, SKY.w, SKY.h];
  const w = Math.max((c.rx + 90) * 2, ((c.ry + 60) * 2 * SKY.w) / SKY.h);
  const h = (w * SKY.h) / SKY.w;
  return [c.cx - w / 2, c.cy - h / 2, w, h];
}

/**
 * Puts each name beside its star where it overlaps the least with other names
 * and stars, measured at the zoom level where all names are visible.
 */
function labelStars(g: Group, stars: Star[]) {
  const k = frame(g)[2] / SKY.w;
  type Box = [number, number, number, number];
  const taken: Box[] = stars.map((s) => [s.x - 9 * k, s.y - 9 * k, s.x + 9 * k, s.y + 9 * k]);
  const overlap = (a: Box, b: Box) =>
    Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  const [left, , width] = frame(g);

  stars.forEach((s) => {
    const w = s.name.length * 8.2 * k;
    const preferred = s.x > g.cx ? -1 : 1;
    let best = { cost: Infinity, box: [0, 0, 0, 0] as Box, label: s.label };
    for (const dy of [6, -14, 24, -30, 40]) {
      for (const side of [preferred, -preferred]) {
        const x = s.x + 13 * k * side;
        const box: Box = [Math.min(x, x + w * side), s.y + (dy - 14) * k, Math.max(x, x + w * side), s.y + (dy + 4) * k];
        const outside = box[0] < left || box[2] > left + width ? 1e6 : 0;
        const cost = taken.reduce((sum, t) => sum + overlap(box, t), outside);
        if (cost < best.cost) best = { cost, box, label: { dx: 13 * side, dy, anchor: side > 0 ? "start" : "end" } };
      }
    }
    s.label = best.label;
    taken.push(best.box);
  });
}

/** Sunflower spiral: spreads n stars evenly through an ellipse, same result every build. */
function place(g: Group, i: number, n: number) {
  const r = Math.sqrt((i + 0.6) / n);
  const a = i * 2.399963 + g.id.length;
  return {
    x: Math.round(g.cx + g.rx * r * Math.cos(a)),
    y: Math.round(g.cy + g.ry * r * Math.sin(a)),
  };
}

/** Minimum spanning tree, so the lines read like a drawn constellation. */
function connect(stars: Star[]): [number, number][] {
  if (stars.length < 2) return [];
  const edges: [number, number][] = [];
  const inTree = new Set([0]);
  while (inTree.size < stars.length) {
    let best: [number, number] = [0, 0];
    let min = Infinity;
    inTree.forEach((i) => {
      stars.forEach((s, j) => {
        if (inTree.has(j)) return;
        const d = Math.hypot(stars[i].x - s.x, stars[i].y - s.y);
        if (d < min) {
          min = d;
          best = [i, j];
        }
      });
    });
    edges.push(best);
    inTree.add(best[1]);
  }
  return edges;
}

export const constellations: Constellation[] = groups.map((g) => {
  let stars: Star[];

  if (g.id === "day-work") {
    stars = profile.experience.map((role, i) => ({
      id: `role-${i}`,
      name: role.org,
      line: `${role.role}, ${role.dates}`,
      kind: "role",
      mag: (3 - i) as 1 | 2 | 3,
      greek: GREEK[i],
      ...place(g, i, profile.experience.length),
      role,
      label: { dx: 13, dy: 6, anchor: "start" },
    }));
  } else {
    const members = projects
      .filter((p) => groupOf(p) === g.id)
      .sort((a, b) => Number(flagship.has(b.slug)) - Number(flagship.has(a.slug)) || b.updated.localeCompare(a.updated));
    stars = members.map((p, i) => ({
      id: p.slug,
      name: p.title.replace(/:.*$/, "").replace(/\s*\(.*\)$/, ""),
      line: p.tagline,
      kind: p.demo ? "live" : unfinished.test(p.status) ? "progress" : "code",
      mag: flagship.has(p.slug) ? 3 : p.demo ? 2 : 1,
      greek: GREEK[i % GREEK.length],
      ...place(g, i, members.length),
      project: p,
      label: { dx: 13, dy: 6, anchor: "start" },
    }));
  }

  labelStars(g, stars);
  return { ...g, stars, edges: connect(stars) };
});

export const allStars = constellations.flatMap((c) => c.stars);
