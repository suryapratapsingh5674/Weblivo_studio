"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SectionReveal } from "@/components/Reveal";
import { getAllProjects, getFeaturedProjects } from "@/config/projects";

export function SelectedWorkSection() {
  const featured = getFeaturedProjects();
  const totalCount = getAllProjects().length;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <SectionReveal className="lg:col-span-7 space-y-4">
            <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
              SELECTED PROJECTS
            </span>
            <h2 id="work-heading" className="text-section-title text-[#F4F4EF]">
              Some things we&apos;ve been building.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-sm">
              Independently developed products exploring developer tooling, AI
              knowledge systems, and multi-tenant web software.
            </p>
          </SectionReveal>
        </div>

        {/* Featured Editorial Case-Study Grid */}
        <div className="space-y-6">
          {featured.map((project, index) => {
            const isHeroFeature = index === 0;

            return (
              <SectionReveal key={project.slug} delay={0.06 * index}>
                <article className="group rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-5 sm:p-7 lg:p-8 transition-colors duration-500 hover:border-[#B7F36B]/40">
                  <div
                    className={`grid grid-cols-1 gap-7 lg:items-center lg:gap-10 ${
                      isHeroFeature ? "lg:grid-cols-12" : "lg:grid-cols-12"
                    }`}
                  >
                    {/* Preview Composition */}
                    <div
                      className={
                        isHeroFeature
                          ? "lg:col-span-7"
                          : index % 2 === 1
                            ? "lg:col-span-6 lg:order-2"
                            : "lg:col-span-6"
                      }
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        aria-label={`View ${project.name} case study`}
                        className="block focus-visible:outline-none"
                      >
                        <ProjectPreview variant={project.previewVariant} />
                      </Link>
                    </div>

                    {/* Case-Study Details */}
                    <div
                      className={`flex flex-col justify-between space-y-6 ${
                        isHeroFeature
                          ? "lg:col-span-5"
                          : index % 2 === 1
                            ? "lg:col-span-6 lg:order-1"
                            : "lg:col-span-6"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full border border-[#B7F36B]/35 bg-[#B7F36B]/10 px-3 py-1 font-mono-tech text-[0.7rem] uppercase tracking-[0.12em] text-[#B7F36B]">
                            {project.category}
                          </span>
                          <span className="font-mono-tech text-[0.7rem] uppercase tracking-[0.12em] text-[#A1A69F]">
                            {project.kind}
                          </span>
                        </div>

                        <div>
                          <h3 className="hover-shift-right font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#F4F4EF]">
                            <Link
                              href={`/work/${project.slug}`}
                              className="transition-colors hover:text-[#B7F36B]"
                            >
                              {project.name}
                            </Link>
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#F4F4EF]/75">
                            {project.subtitle}
                          </p>
                        </div>

                        <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-[#A1A69F]">
                          {project.shortDescription}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.technologies.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[#F4F4EF]/10 bg-[#101210] px-2.5 py-1 font-mono-tech text-[0.72rem] text-[#F4F4EF]/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 border-t border-[#F4F4EF]/10 pt-5">
                        <Link
                          href={`/work/${project.slug}`}
                          className="editorial-link min-h-[44px] text-sm font-medium text-[#F4F4EF]"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>

                        {project.repositoryUrl && (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
                          >
                            <span>Source Repo</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* View All Projects CTA */}
        <SectionReveal
          delay={0.1}
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F4F4EF]/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[#A1A69F]">
            Showing {featured.length} featured studio products out of{" "}
            {totalCount} documented builds.
          </p>
          <Link
            href="/work"
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#F4F4EF]/20 bg-[#181B18] px-6 py-3 text-sm font-medium text-[#F4F4EF] transition-all duration-300 hover:border-[#B7F36B]/60 hover:text-[#B7F36B]"
          >
            <span>View All Projects ({totalCount})</span>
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
