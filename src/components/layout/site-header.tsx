"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/lib/site";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { useIntro } from "@/components/intro/intro-provider";

export function SiteHeader() {
  const { entered, animated } = useIntro();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
      transition={animated ? { duration: 0.6, delay: 0.5 } : { duration: 0 }}
      inert={!entered}
      className={cn(
        // Fixed (not sticky) so it overlays the hero instead of taking its own strip.
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-border/60 bg-background/60 shadow-sm backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: wordmark */}
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          {/* Nudged down: the box includes the long "g" tail, so this puts the baseline level with the nav text. */}
          <Wordmark className="h-[17px] w-auto translate-y-[2px]" title="thirugkumar.dev" />
        </Link>

        {/* Centre: section links */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex lg:justify-self-center">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 font-mono text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: theme toggle + call to action */}
        <div className="hidden items-center gap-3 md:flex lg:justify-self-end">
          <ThemeToggle />
          <Link
            href={site.cta.href}
            className="glass-pill group inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {site.cta.label}
            <ArrowUpRight className="size-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <Container className="flex flex-col pb-4">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 font-mono text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={site.cta.href}
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-accent py-3 font-mono text-sm font-medium text-accent-foreground"
              >
                {site.cta.label} <ArrowUpRight className="size-4" />
              </Link>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
