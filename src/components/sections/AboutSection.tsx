"use client";

import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Eyebrow & Studio Blueprint Mark */}
          <SectionReveal className="lg:col-span-4 space-y-6">
            <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
              ABOUT WEBLIVO
            </span>
            <div className="rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-6 space-y-4">
              <div className="flex items-center justify-between font-mono-tech text-[0.7rem] uppercase tracking-[0.14em] text-[#A1A69F]">
                <span>Studio Ethos</span>
                <span className="text-[#B7F36B]">Independent</span>
              </div>
              <p className="font-display text-lg font-medium leading-snug text-[#F4F4EF]">
                Built for thoughtful partnerships — direct engineering and
                design without bloated agency layers.
              </p>
            </div>
          </SectionReveal>

          {/* Right: Heading, Authentic Copy & Grounded Metadata Grid */}
          <div className="lg:col-span-8 space-y-10">
            <SectionReveal delay={0.05} className="space-y-6">
              <h2
                id="about-heading"
                className="text-section-title text-[#F4F4EF]"
              >
                {siteConfig.about.heading}
              </h2>

              <div className="space-y-4 text-base sm:text-[1.0625rem] leading-relaxed text-[#A1A69F] max-w-2xl">
                {siteConfig.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#F4F4EF]/12 pt-8">
                {siteConfig.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[#F4F4EF]/10 bg-[#181B18]/75 p-5 space-y-1.5"
                  >
                    <dt className="font-mono-tech text-[0.7rem] uppercase tracking-[0.15em] text-[#A1A69F]">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-base font-medium text-[#F4F4EF]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
