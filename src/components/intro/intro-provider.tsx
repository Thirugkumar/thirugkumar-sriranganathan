"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";

/**
 * Home-page intro: first only the portrait + name are shown. Once the visitor
 * hovers/clicks them (or presses the button) the page "enters": the portrait
 * animates into the hero and the rest of the page reveals.
 *
 * The intro is skipped for the rest of the browser session, on non-home pages,
 * and when the URL has a hash (e.g. "/#work" from a project page).
 */

const STORAGE_KEY = "intro-seen";

type IntroState = {
  /** Page content is visible. */
  entered: boolean;
  /** The visitor triggered the intro in this render tree, so play the animation. */
  animated: boolean;
  enter: () => void;
};

const IntroContext = createContext<IntroState>({ entered: true, animated: false, enter: () => {} });

export const useIntro = () => useContext(IntroContext);

const noopSubscribe = () => () => {};

function readSkip() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1" || window.location.hash.length > 1;
  } catch {
    return false;
  }
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Server render: always show the intro on "/". Client: skip if already seen.
  const skip = useSyncExternalStore(noopSubscribe, readSkip, () => false);
  const [clicked, setClicked] = useState(false);

  const entered = pathname !== "/" || skip || clicked;

  const enter = useCallback(() => {
    setClicked(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable: intro will just show again next time */
    }
  }, []);

  // While the intro shows: lock page scroll, and enter on the first scroll attempt
  // (wheel / trackpad, touch swipe up, or a scroll key).
  useEffect(() => {
    if (entered) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 4) enter();
    };
    let touchStartY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY;
      if (touchStartY !== null && y !== undefined && touchStartY - y > 30) enter();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "End", " "].includes(e.key)) {
        // Don't hijack Space when a button or field is focused.
        if (e.key === " " && e.target instanceof HTMLElement && e.target !== document.body) return;
        e.preventDefault();
        enter();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      // Keep scroll locked until the enter animation finishes, so the same wheel
      // gesture's momentum doesn't fling the page past the hero.
      window.setTimeout(() => {
        root.style.overflow = "";
      }, 1300);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [entered, enter]);

  return (
    <IntroContext value={{ entered, animated: clicked, enter }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </IntroContext>
  );
}

const ease = [0.21, 0.47, 0.32, 0.98] as const;

/** Hides its children during the intro, then lifts them in "from behind". */
export function IntroReveal({ children, delay = 0.45 }: { children: React.ReactNode; delay?: number }) {
  const { entered, animated } = useIntro();

  return (
    <motion.div
      initial={false}
      animate={entered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.97 }}
      transition={animated ? { duration: 0.8, delay, ease } : { duration: 0 }}
      style={{ transformOrigin: "50% 0%" }}
      inert={!entered}
    >
      {children}
    </motion.div>
  );
}
