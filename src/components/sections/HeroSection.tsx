"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HeroShowcase } from "@/components/HeroShowcase";
import { LineMaskText } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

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
      className="relative overflow-hidden border-b border-[#F4F4EF]/10 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid-bg opacity-50 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      />

      <div className="studio-container relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left 6 columns: Instant, Clear Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.5rem,5.4vw,4.65rem)] font-semibold leading-[1.01] tracking-[-0.035em] text-[#F4F4EF]"
            >
              <LineMaskText
                lines={["Your Business", "Deserves a", "Better Website."]}
                lineClassName="last:text-[#B7F36B]"
              />
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: EXPO_EASE }}
              className="max-w-lg text-base sm:text-lg leading-relaxed text-[#A1A69F]"
            >
              {siteConfig.hero.supportingText}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EXPO_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B7F36B] px-6 py-3 text-[0.9375rem] font-semibold text-[#101210] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#c8f789] active:scale-[0.98]"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/#work"
                onClick={(e) => scrollToSection(e, "work")}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#F4F4EF]/20 bg-[#181B18]/75 px-6 py-3 text-[0.9375rem] font-medium text-[#F4F4EF] transition-colors duration-300 hover:border-[#B7F36B]/60 hover:bg-[#1E221E]"
              >
                {siteConfig.hero.secondaryCta}
              </Link>
            </motion.div>
          </div>

          {/* Right 6 columns: Visual Business Website Showcase */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EXPO_EASE }}
            className="lg:col-span-6"
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
