"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <SectionReveal className="mb-12 max-w-xl space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
            Process
          </span>
          <h2 id="process-heading" className="text-section-title text-[#F4F4EF]">
            Simple steps from idea to launch.
          </h2>
        </SectionReveal>

        {/* Minimal Horizontal Track */}
        <div
          aria-hidden="true"
          className="relative mb-6 hidden lg:block h-4 w-full"
        >
          <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-[#F4F4EF]/14" />
          <motion.div
            className="absolute top-1/2 left-0 h-[1.5px] -translate-y-1/2 bg-[#B7F36B]"
            initial={shouldReduceMotion ? false : { width: "25%" }}
            animate={{ width: `${((activeStep + 1) / 4) * 100}%` }}
            transition={{ duration: 0.5, ease: EXPO_EASE }}
          />
          <div className="relative grid grid-cols-4 gap-5">
            {siteConfig.processSteps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-label={`Highlight step ${step.number} ${step.title}`}
                  className={`h-3 w-3 rounded-full border transition-all duration-300 ${
                    index <= activeStep
                      ? "border-[#B7F36B] bg-[#B7F36B]"
                      : "border-[#F4F4EF]/35 bg-[#101210]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Concise Steps */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <SectionReveal key={step.number} delay={0.05 * index}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  aria-pressed={isSelected}
                  className={`flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#B7F36B]/60 bg-[#1E221E]"
                      : "border-[#F4F4EF]/10 bg-[#181B18] hover:border-[#F4F4EF]/25"
                  }`}
                >
                  <div className="space-y-4">
                    <span
                      className={`inline-block text-xs font-semibold tracking-[0.12em] ${
                        isSelected ? "text-[#B7F36B]" : "text-[#A1A69F]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A69F]">
                      {step.description}
                    </p>
                  </div>
                </button>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
