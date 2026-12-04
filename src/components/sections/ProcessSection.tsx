"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <SectionReveal className="lg:col-span-8 space-y-4">
            <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
              OUR PROCESS
            </span>
            <h2
              id="process-heading"
              className="text-section-title text-[#F4F4EF]"
            >
              From first conversation to final launch.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-[18rem]">
              A transparent, four-stage rhythm built to avoid surprises and keep
              delivery moving forward.
            </p>
          </SectionReveal>
        </div>

        {/* Desktop horizontal connector beam */}
        <div
          aria-hidden="true"
          className="relative mb-8 hidden lg:block h-6 w-full"
        >
          <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-[#F4F4EF]/14" />
          <motion.div
            className="absolute top-1/2 left-0 h-[1.5px] -translate-y-1/2 bg-[#B7F36B]"
            initial={shouldReduceMotion ? false : { width: "25%" }}
            animate={{ width: `${((activeStep + 1) / 4) * 100}%` }}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
          />
          <div className="relative grid grid-cols-4 gap-5">
            {siteConfig.processSteps.map((step, index) => {
              const reached = index <= activeStep;
              return (
                <div key={step.number} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-label={`Highlight step ${step.number} ${step.title}`}
                    className={`h-3.5 w-3.5 rounded-full border transition-all duration-300 ${
                      reached
                        ? "border-[#B7F36B] bg-[#B7F36B] scale-110"
                        : "border-[#F4F4EF]/35 bg-[#101210]"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Connected Cards */}
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <SectionReveal key={step.number} delay={0.05 * index}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  aria-pressed={isSelected}
                  className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-6 sm:p-7 text-left transition-all duration-400 ${
                    isSelected
                      ? "border-[#B7F36B]/60 bg-[#1E221E]"
                      : "border-[#F4F4EF]/10 bg-[#181B18] hover:border-[#F4F4EF]/25"
                  }`}
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span
                        className={`font-mono-tech text-xs tracking-[0.16em] transition-colors ${
                          isSelected ? "text-[#B7F36B]" : "text-[#A1A69F]"
                        }`}
                      >
                        {step.number} —
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected ? "bg-[#B7F36B]" : "bg-[#F4F4EF]/20"
                        }`}
                      />
                    </div>

                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A69F]">
                      {step.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#F4F4EF]/10 pt-5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#F4F4EF]/80"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 rounded-full ${
                            isSelected ? "bg-[#B7F36B]" : "bg-[#A1A69F]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
