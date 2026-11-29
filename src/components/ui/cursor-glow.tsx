"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * A soft accent-coloured spotlight that follows the mouse behind the page content.
 * Disabled on touch devices and for users who prefer reduced motion.
 */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  // Springs give the glow a smooth, slightly trailing follow.
  const x = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const y = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });

  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, color-mix(in oklab, var(--accent) 15%, transparent), transparent 70%)`;

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] transition-opacity duration-500"
      style={{ background, opacity: visible ? 1 : 0 }}
    />
  );
}
