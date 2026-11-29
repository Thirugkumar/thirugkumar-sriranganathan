"use client";

import { useEffect, useRef } from "react";

/**
 * How long scrolling must be idle before the icons spread back across the page.
 * Long enough that the gaps between wheel steps (and the smooth-scroll glide) don't
 * make them flicker, short enough that they return soon after you stop to read.
 */
const IDLE_MS = 600;

/**
 * Drives the background tech icons, via `data-scrolling` on its element:
 * - at rest (initially, and whenever scrolling stops) → icons spread across the page
 * - while scrolling, in either direction → `data-scrolling` set → icons move to the side margins
 * CSS (see `.tech-item` in globals.css) does the motion, so there are no React re-renders on scroll.
 */
export function ScrollSpread({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;

    const onScroll = () => {
      el.dataset.scrolling = "true";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete el.dataset.scrolling;
      }, IDLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
