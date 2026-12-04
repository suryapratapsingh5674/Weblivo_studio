"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { HeroEvolutionVisual } from "@/components/HeroEvolutionVisual";
import { LineMaskText } from "@/components/Reveal";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `/#${id}`);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#F4F4EF]/10 pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-12"
    >
      {/* Restrained architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid-bg opacity-65 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      />

      <div className="studio-container relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left 7 columns: Eyebrow, Oversized Headline, Positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EXPO_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F4F4EF]/14 bg-[#181B18] px-3.5 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#B7F36B]"
              />
              <span className="font-mono-tech text-[0.72rem] uppercase tracking-[0.16em] text-[#F4F4EF]/88">
                {siteConfig.brand.eyebrow}
              </span>
            </motion.div>

            <h1 id="hero-heading" className="text-hero text-[#F4F4EF]">
              <LineMaskText
                lines={["Build.", "Evolve.", "Grow."]}
                lineClassName="last:text-[#B7F36B]"
              />
            </h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: EXPO_EASE }}
              className="max-w-xl space-y-4"
            >
              <p className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF] leading-snug">
                We create digital experiences that move businesses forward.
              </p>
              <p className="text-base sm:text-[1.0625rem] leading-relaxed text-[#A1A69F]">
                From ambitious ideas to powerful digital products, we combine
                thoughtful design and modern technology to help businesses grow.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: EXPO_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/#work"
                onClick={(e) => scrollToSection(e, "work")}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B7F36B] px-6 py-3 text-[0.9375rem] font-semibold text-[#101210] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#c8f789] active:scale-[0.98]"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 bg-[#181B18]/70 px-6 py-3 text-[0.9375rem] font-medium text-[#F4F4EF] transition-colors duration-300 hover:border-[#B7F36B]/60 hover:bg-[#1E221E]"
              >
                <span>Let&apos;s Talk</span>
              </Link>
            </motion.div>
          </div>

          {/* Right 5 columns: Distinctive Interactive Evolution Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: EXPO_EASE }}
            className="lg:col-span-5"
          >
            <HeroEvolutionVisual />
          </motion.div>
        </div>

        {/* Bottom Editorial Utility Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EXPO_EASE }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F4EF]/10 pt-5 text-xs sm:text-[0.8125rem] text-[#A1A69F]"
        >
          <span className="font-mono-tech uppercase tracking-[0.12em]">
            Websites · Web Apps · UI/UX Systems · AI Workflows
          </span>
          <a
            href="#philosophy"
            onClick={(e) => scrollToSection(e, "philosophy")}
            className="group inline-flex items-center gap-2 font-mono-tech uppercase tracking-[0.12em] text-[#F4F4EF]/80 transition-colors hover:text-[#B7F36B]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
