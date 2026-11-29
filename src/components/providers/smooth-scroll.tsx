"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useIntro } from "@/components/intro/intro-provider";

/**
 * Smooth, slightly slower page scrolling (Lenis).
 * - Wheel / trackpad scrolls glide with easing instead of jumping.
 * - Touch keeps native scrolling (feels best on phones).
 * - Anchor links (#about, #work…) glide too, stopping just below the fixed header.
 * - Paused while the home intro screen is showing.
 * - Visitors who prefer reduced motion get normal scrolling.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const { entered } = useIntro();
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075, // lower = smoother / slower glide (default 0.1)
      wheelMultiplier: 0.9, // a touch less distance per wheel step
      smoothWheel: true,
      anchors: { offset: -24 }, // + section padding, this clears the 64px fixed header
      autoRaf: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling while the intro screen is up.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (entered) lenis.start();
    else lenis.stop();
  }, [entered]);

  // New page: start at the top immediately.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
