"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SectionReveal } from "@/components/Reveal";
import {
  getAllConcepts,
  getConceptCategories,
  type ConceptCategory,
} from "@/config/projects";

export function WorkArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ConceptCategory
  >("All");

  const categories = getConceptCategories();
  const allConcepts = getAllConcepts();
  const filtered =
    selectedCategory === "All"
      ? allConcepts
      : allConcepts.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Industry Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter concepts by business type"
        className="flex flex-wrap gap-2.5 border-b border-[#F4F4EF]/12 pb-6"
      >
        {categories.map((category) => {
          const isActive = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[42px] rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "border-[#B7F36B] bg-[#B7F36B] text-[#101210]"
                  : "border-[#F4F4EF]/16 bg-[#181B18] text-[#A1A69F] hover:border-[#F4F4EF]/35 hover:text-[#F4F4EF]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Filtered Business Concept Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filtered.map((concept, index) => (
          <SectionReveal key={concept.slug} delay={0.05 * index}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-4 sm:p-5 transition-colors duration-300 hover:border-[#B7F36B]/45">
              <div className="space-y-5">
                <Link
                  href={`/work/${concept.slug}`}
                  aria-label={`View ${concept.name} concept`}
                  className="block"
                >
                  <ProjectPreview concept={concept} priority={index === 0} />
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

                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF] transition-colors group-hover:text-[#B7F36B]">
                    <Link href={`/work/${concept.slug}`}>{concept.name}</Link>
                  </h2>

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
    </div>
  );
}
