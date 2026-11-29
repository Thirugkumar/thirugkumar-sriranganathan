"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  paragraphs: string[];
  /** Typing speed. */
  msPerChar?: number;
  className?: string;
  /** Render the first paragraph in the main text colour (the rest stay muted). */
  emphasizeFirst?: boolean;
};

/**
 * Types its paragraphs out one after another when scrolled into view.
 * The untyped text is rendered transparent, so the layout never jumps.
 * Screen readers get the full text immediately; reduced-motion users skip the effect.
 */
export function TypingParagraphs({ paragraphs, msPerChar = 8, className, emphasizeFirst }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion();
  const total = paragraphs.reduce((sum, p) => sum + p.length, 0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const n = Math.min(total, Math.floor((now - start) / msPerChar));
      setCount(n);
      if (n < total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, total, msPerChar]);

  const shown = reduce ? total : count;
  // Character index where each paragraph starts.
  const starts = paragraphs.map((_, i) => paragraphs.slice(0, i).reduce((sum, p) => sum + p.length, 0));

  return (
    <div ref={ref} className={className}>
      {/* Full text for assistive tech. */}
      <div className="sr-only">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div aria-hidden="true" className="space-y-5">
        {paragraphs.map((p, i) => {
          const start = starts[i];
          const typed = Math.max(0, Math.min(p.length, shown - start));
          const isLast = i === paragraphs.length - 1;
          // Caret sits in the paragraph being typed, and stays blinking at the very end.
          const hasCaret = inView && ((shown >= start && shown < start + p.length) || (isLast && shown >= total));

          return (
            <p key={i} className={emphasizeFirst && i === 0 ? "text-foreground" : undefined}>
              {p.slice(0, typed)}
              {hasCaret && (
                <span
                  className={cn(
                    "ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-accent",
                    shown >= total && "animate-pulse",
                  )}
                />
              )}
              <span className="text-transparent">{p.slice(typed)}</span>
            </p>
          );
        })}
      </div>
    </div>
  );
}
