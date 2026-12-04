"use client";

import { Clock, FileText, PhoneCall, Search } from "lucide-react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const PROBLEM_ICONS = [Search, FileText, PhoneCall, Clock] as const;

export function ProblemsSection() {
  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <SectionReveal className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
              Problems We Solve
            </span>
            <h2
              id="problems-heading"
              className="text-section-title text-[#F4F4EF]"
            >
              Built to solve everyday business friction.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-sm">
              Your website should bring in customers and save your team time —
              not sit untouched.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteConfig.problems.map((item, idx) => {
            const Icon = PROBLEM_ICONS[idx % PROBLEM_ICONS.length];
            return (
              <SectionReveal key={item.problem} delay={0.05 * idx}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-6 sm:p-7">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
                    <Icon className="h-4 w-4 text-[#B7F36B]" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-medium tracking-[-0.015em] text-[#F4F4EF]">
                      {item.problem}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A69F]">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
