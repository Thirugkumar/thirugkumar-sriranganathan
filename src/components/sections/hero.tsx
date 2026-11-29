"use client";

import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useIntro } from "@/components/intro/intro-provider";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import portrait from "@/assets/hero-portrait.webp";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  const { entered, animated, enter } = useIntro();

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
      />

      {/* popLayout lets the intro leave while the hero takes its place; the shared
          `layoutId` on the portrait makes it fly between the two positions. */}
      <AnimatePresence mode="popLayout" initial={false}>
        {entered ? <HeroMain key="main" animated={animated} /> : <HeroIntro key="intro" onEnter={enter} />}
      </AnimatePresence>
    </section>
  );
}

/* ---------------------------------------------------------------- Portrait */

function Portrait({ className, sizes }: { className?: string; sizes: string }) {
  return (
    <motion.div
      layoutId="hero-portrait"
      transition={{ type: "spring", stiffness: 60, damping: 16, mass: 0.9 }}
      className={cn("group relative", className)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-1/4 bottom-0 -z-10 rounded-full bg-accent/15 blur-3xl transition-colors duration-700 group-hover:bg-accent/30"
      />
      <Image
        src={portrait}
        alt={`Portrait of ${profile.name}`}
        priority
        sizes={sizes}
        draggable={false}
        // Black & white on mouse devices, colour on hover. Touch devices always see colour.
        className="h-auto w-full select-none transition-[filter] duration-700 ease-out pointer-fine:grayscale group-hover:grayscale-0"
      />
    </motion.div>
  );
}

/* ------------------------------------------------------------------- Intro */

function HeroIntro({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6"
    >
      {/* The page enters on the first scroll (handled in IntroProvider) or via the button. */}
      <div className="animate-intro-in w-60 sm:w-72 md:w-80">
        <Portrait sizes="320px" />
      </div>

      <h1 className="animate-intro-in mt-6 text-4xl font-semibold tracking-tight text-balance [animation-delay:150ms] sm:text-6xl">
        {profile.shortName} <span className="text-muted">{profile.name.replace(profile.shortName, "").trim()}</span>
      </h1>
      <p className="animate-intro-in mt-3 font-mono text-sm text-accent [animation-delay:250ms]">{profile.role}</p>

      <button
        type="button"
        onClick={onEnter}
        className={buttonClass("outline", "animate-intro-in mt-10 [animation-delay:400ms]")}
      >
        Explore my work <ArrowDown className="size-4 animate-bounce" />
      </button>
      <p className="animate-intro-in mt-4 text-xs text-muted [animation-delay:500ms]">
        or just scroll down
      </p>
    </motion.div>
  );
}

/* -------------------------------------------------------------------- Main */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.94, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};

// Headline: plain lines, then the accent line that gets the hand-drawn underline.
const headline = ["Ideas to Interfaces.", "Built for"];
const headlineAccent = "Real People";

/** Two loose strokes under the accent line, drawn in when the hero appears. */
function HandDrawnUnderline({ animated }: { animated: boolean }) {
  const draw = (delay: number) => ({
    initial: animated ? { pathLength: 0, opacity: 0 } : false,
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.9, delay, ease },
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className="absolute -bottom-4 left-0 h-4 w-full text-accent sm:-bottom-5 sm:h-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <motion.path d="M3 12 C 70 5, 160 3, 297 9" strokeWidth="2.5" {...draw(0.9)} />
      <motion.path d="M45 19 C 120 13, 210 12, 290 16" strokeWidth="1.8" opacity={0.7} {...draw(1.15)} />
    </svg>
  );
}

/* Rounded glass buttons for the hero. */
const glassButton =
  "group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-base font-medium backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  // light catching the top edge of the glass
  "before:pointer-events-none before:absolute before:inset-x-4 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent";
const glassPrimary =
  "border border-accent/50 bg-accent/80 text-accent-foreground hover:bg-accent";
const glassSecondary =
  "border border-white/15 bg-white/[0.06] text-foreground hover:border-accent/60 hover:bg-white/[0.1] hover:text-accent " +
  "[:where(:root:not(.dark))_&]:border-white/80 [:where(:root:not(.dark))_&]:bg-white/40 [:where(:root:not(.dark))_&]:shadow-[0_0_0_1px_rgb(15_23_42/0.07)]";

function HeroMain({ animated }: { animated: boolean }) {
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-6">
      <motion.div variants={container} initial={animated ? "hidden" : false} animate="show">
        {/* Greeting with a blinking terminal cursor */}
        <motion.p variants={item} className="font-mono text-base text-muted sm:text-lg">
          Hey, I&apos;m <span className="text-foreground">{profile.shortName}</span>{" "}
          <span aria-hidden="true" className="inline-block h-[3px] w-3 translate-y-[2px] animate-cursor-blink bg-accent" />
        </motion.p>

        <h1 className="mt-6 text-4xl leading-[0.95] font-semibold tracking-tighter sm:text-6xl">
          {headline.map((line) => (
            <motion.span key={line} variants={item} className="block">
              {line}
            </motion.span>
          ))}
          <motion.span variants={item} className="relative block w-fit text-accent">
            {headlineAccent}
            <HandDrawnUnderline animated={animated} />
          </motion.span>
        </h1>

        <motion.p variants={item} className="mt-10 max-w-xl font-mono text-[15px] leading-relaxed text-muted">
          {profile.heroIntro}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#work" className={cn(glassButton, glassPrimary)}>
            Explore My Work
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className={cn(glassButton, glassSecondary)}
          >
            Let&apos;s Connect
            <ArrowUpRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.dl
          variants={item}
          className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-8"
        >
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* On mobile the portrait sits above the text; on desktop it's the right column. */}
      <Portrait
        sizes="(min-width: 1024px) 460px, (min-width: 640px) 320px, 256px"
        className="order-first mx-auto w-64 sm:w-80 lg:order-none lg:w-full lg:self-start"
      />
    </div>
  );
}
