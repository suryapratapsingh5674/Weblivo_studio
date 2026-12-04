"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SectionReveal } from "@/components/Reveal";
import {
  getAllProjects,
  getProjectCategories,
  type ProjectCategory,
} from "@/config/projects";

export function WorkArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const categories = getProjectCategories();
  const allProjects = getAllProjects();
  const filtered =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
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

      {/* Filtered Case-Study Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
          <SectionReveal key={project.slug} delay={0.05 * index}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-5 sm:p-6 transition-colors duration-300 hover:border-[#B7F36B]/45">
              <div className="space-y-5">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.name} case study`}
                  className="block"
                >
                  <ProjectPreview variant={project.previewVariant} compact />
                </Link>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#B7F36B]/35 bg-[#B7F36B]/10 px-3 py-1 font-mono-tech text-[0.68rem] uppercase tracking-[0.12em] text-[#B7F36B]">
                      {project.category}
                    </span>
                    <span className="font-mono-tech text-[0.68rem] uppercase tracking-[0.12em] text-[#A1A69F]">
                      {project.kind}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#F4F4EF] transition-colors group-hover:text-[#B7F36B]">
                      <Link href={`/work/${project.slug}`}>{project.name}</Link>
                    </h2>
                    <p className="mt-1 text-sm text-[#F4F4EF]/75">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A1A69F]">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#F4F4EF]/10 bg-[#101210] px-2.5 py-1 font-mono-tech text-[0.7rem] text-[#F4F4EF]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F4F4EF]/10 pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  className="editorial-link min-h-[42px] text-sm font-medium text-[#F4F4EF]"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
