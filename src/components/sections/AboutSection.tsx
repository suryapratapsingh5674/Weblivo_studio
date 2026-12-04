"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <SectionReveal>
          <div className="rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18]/70 p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-1.5">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
                  Founder
                </span>
                <h2
                  id="about-heading"
                  className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F4F4EF]"
                >
                  {siteConfig.founder.name}
                </h2>
                <p className="text-sm text-[#A1A69F]">
                  {siteConfig.founder.role}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-4 lg:border-l lg:border-[#F4F4EF]/10 lg:pl-10">
                <p className="max-w-2xl text-base leading-relaxed text-[#A1A69F]">
                  {siteConfig.founder.bio}
                </p>
                {siteConfig.founder.portfolioUrl && (
                  <a
                    href={siteConfig.founder.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F4F4EF]"
                  >
                    <span>{siteConfig.founder.portfolioLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
