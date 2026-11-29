"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * Glass pill toggle with a sliding glass knob: moon (dark) on the left, sun (light) on the right.
 * The knob position and active icon are driven by the `.dark` class on <html> via CSS,
 * so the first paint is correct with no hydration flash.
 */
/** Tracks the `.dark` class on <html> (set by next-themes) so the state is right from first paint. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getIsDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();
  const isDark = useSyncExternalStore(subscribe, getIsDark, () => false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "glass-pill group relative inline-flex h-10 w-[76px] shrink-0 items-center rounded-full p-1",
        "transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      {/* Sliding glass knob: right in light mode, left in dark mode. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 left-1 size-8 rounded-full",
          "translate-x-[36px] dark:translate-x-0",
          "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
          // glass bead: bright rim, soft inner glow and a top highlight
          "border border-white/80 bg-white/70 shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),inset_0_-2px_6px_rgb(15_23_42/0.08),0_2px_6px_rgb(15_23_42/0.15)]",
          "dark:border-white/25 dark:bg-white/15 dark:shadow-[inset_0_1px_1px_rgb(255_255_255/0.35),inset_0_-2px_6px_rgb(0_0_0/0.3),0_2px_8px_rgb(0_0_0/0.4)]",
          "backdrop-blur-md",
        )}
      />

      {/* Icons sit above the knob; the one under the knob is highlighted. */}
      <span className="relative z-10 grid size-8 place-items-center text-muted transition-colors dark:text-accent">
        <Moon className="size-4" />
      </span>
      <span className="relative z-10 ml-1 grid size-8 place-items-center text-amber-500 transition-colors dark:text-muted">
        <Sun className="size-4" />
      </span>
    </button>
  );
}
