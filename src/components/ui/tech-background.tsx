import {
  siBootstrap,
  siFigma,
  siFirebase,
  siGit,
  siJavascript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siReact,
  siRedux,
  siTailwindcss,
  siTurborepo,
  siTypescript,
  siZod,
  type SimpleIcon,
} from "simple-icons";
import { ScrollSpread } from "./scroll-spread";

/**
 * Faint skill logos drifting across the whole page, behind everything.
 * - At rest: scattered over the viewport, slowly floating (pure CSS).
 * - While scrolling: each glides out to its nearest side edge (see ScrollSpread),
 *   then drifts back once scrolling stops.
 * Logos are rendered on the server; only the tiny scroll listener ships as JS.
 */

type Floater = {
  icon: SimpleIcon;
  /** Resting position in % of the viewport. */
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

const floaters: Floater[] = [
  { icon: siReact, x: 7, y: 12, size: 46, duration: 14, delay: 0 },
  { icon: siNextdotjs, x: 92, y: 14, size: 44, duration: 16, delay: -3 },
  { icon: siTypescript, x: 22, y: 30, size: 34, duration: 18, delay: -4 },
  { icon: siJavascript, x: 78, y: 32, size: 32, duration: 19, delay: -9 },
  { icon: siTailwindcss, x: 40, y: 8, size: 40, duration: 16, delay: -8 },
  { icon: siNodedotjs, x: 62, y: 20, size: 38, duration: 15, delay: -1 },
  { icon: siLaravel, x: 10, y: 52, size: 38, duration: 20, delay: -2 },
  { icon: siMysql, x: 88, y: 50, size: 42, duration: 21, delay: -7 },
  { icon: siRedux, x: 33, y: 62, size: 32, duration: 15, delay: -10 },
  { icon: siGit, x: 68, y: 66, size: 32, duration: 14, delay: -11 },
  { icon: siFigma, x: 18, y: 82, size: 30, duration: 17, delay: -6 },
  { icon: siTurborepo, x: 82, y: 80, size: 30, duration: 18, delay: -5 },
  { icon: siZod, x: 48, y: 88, size: 28, duration: 19, delay: -12 },
  { icon: siPostman, x: 55, y: 44, size: 28, duration: 16, delay: -13 },
  { icon: siFirebase, x: 4, y: 94, size: 26, duration: 20, delay: -15 },
  { icon: siBootstrap, x: 96, y: 92, size: 26, duration: 17, delay: -14 },
];

/**
 * While scrolling, icons move into the empty side margins beside the content and
 * stay scattered there (no lines): each keeps roughly its own height, gets a random
 * spot across the margin's width, and a random vertical nudge.
 * Left-half icons go to the left margin, the rest to the right.
 */
const GUTTER = "((100vw - 72rem) / 2)"; // one side margin (content max-width is 72rem)

/** Deterministic pseudo-random 0..1 from a string, so server and client match. */
function rand(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

function columnTargets(items: Floater[]) {
  const targets = new Map<string, { x: string; y: number }>();
  for (const f of items) {
    const left = f.x < 50;
    // Anywhere from 10% to 85% across the margin, at least 2vw from the screen edge.
    const across = (0.1 + rand(f.icon.slug + "x") * 0.75).toFixed(2);
    const fromEdge = `max(2vw, ${GUTTER} * ${across})`;
    const nudge = (rand(f.icon.slug + "y") - 0.5) * 24; // ±12vh
    targets.set(f.icon.slug, {
      x: left ? fromEdge : `(100vw - ${fromEdge})`,
      y: Math.min(94, Math.max(6, f.y + nudge)),
    });
  }
  return targets;
}

const targets = columnTargets(floaters);

export function TechBackground() {
  return (
    <ScrollSpread className="pointer-events-none fixed inset-0 -z-[6] overflow-hidden text-foreground opacity-[0.06]">
      {floaters.map((f) => {
        const t = targets.get(f.icon.slug)!;
        return (
          <div
            key={f.icon.slug}
            className="tech-item absolute"
            style={
              {
                left: `${f.x}vw`,
                top: `${f.y}vh`,
                marginLeft: -f.size / 2,
                marginTop: -f.size / 2,
                "--spread-x": `calc(${t.x} - ${f.x}vw)`,
                "--spread-y": `${(t.y - f.y).toFixed(2)}vh`,
              } as React.CSSProperties
            }
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              width={f.size}
              height={f.size}
              className="tech-float block"
              style={{ animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s` }}
            >
              <path d={f.icon.path} />
            </svg>
          </div>
        );
      })}
    </ScrollSpread>
  );
}
