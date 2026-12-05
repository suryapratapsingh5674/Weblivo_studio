"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SectionReveal } from "@/components/Reveal";
import { getAllConcepts, getFeaturedConcepts } from "@/config/projects";

export function SelectedWorkSection() {
  const featured = getFeaturedConcepts();
  const totalCount = getAllConcepts().length;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <SectionReveal className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
              Selected Work
            </span>
            <h2 id="work-heading" className="text-section-title text-[#F4F4EF]">
              See how your business could look online.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-sm">
              Original website and business tool concepts created to help
              owners picture the right direction before we build.
            </p>
          </SectionReveal>
        </div>

        {/* 2x2 Visual-First Concept Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featured.map((concept, index) => (
            <SectionReveal key={concept.slug} delay={0.05 * index}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-4 sm:p-5 transition-colors duration-300 hover:border-[#B7F36B]/45">
                <div className="space-y-5">
                  <Link
                    href={`/work/${concept.slug}`}
                    aria-label={`View ${concept.name} concept`}
                    className="block"
                  >
                    <ProjectPreview concept={concept} />
                  </Link>

                  <div className="px-1 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#B7F36B]">
                        {concept.category}
                      </span>
                      <span className="rounded-full border border-[#F4F4EF]/14 bg-[#101210] px-2.5 py-0.5 text-[11px] font-medium text-[#A1A69F]">
                        {concept.label}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF] transition-colors group-hover:text-[#B7F36B]">
                      <Link href={`/work/${concept.slug}`}>{concept.name}</Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-[#A1A69F]">
                      {concept.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-5 px-1 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F4EF]/10 pt-4">
                  <Link
                    href={`/work/${concept.slug}`}
                    className="editorial-link min-h-[42px] text-sm font-medium text-[#F4F4EF]"
                  >
                    <span>
                      {concept.liveUrl ? "View Details" : "Explore Concept"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {concept.liveUrl && (
                    <a
                      href={concept.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#B7F36B] transition-opacity hover:opacity-85"
                    >
                      <span>Visit Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal
          delay={0.1}
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#F4F4EF]/10 pt-7 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[#A1A69F]">
            Every example above is a self-initiated concept showing how we
            approach different industries.
          </p>
          <Link
            href="/work"
            className="group inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full border border-[#F4F4EF]/20 bg-[#181B18] px-5 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/60 hover:text-[#B7F36B]"
          >
            <span>View All Concepts ({totalCount})</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
