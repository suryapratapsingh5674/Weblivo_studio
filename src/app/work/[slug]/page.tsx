import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectPreview } from "@/components/ProjectPreview";
import { getAllProjects, getProjectBySlug } from "@/config/projects";

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — ${project.category}`,
    description: project.shortDescription,
  };
}

async function ProjectDetailBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <article className="studio-container space-y-16">
      {/* Header & Breadcrumb */}
      <div className="space-y-8">
        <Link
          href="/work"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#B7F36B]/35 bg-[#B7F36B]/10 px-3.5 py-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#B7F36B]">
                {project.category}
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A1A69F]">
                {project.kind}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-[#F4F4EF]">
              {project.name}
            </h1>
            <p className="text-lg sm:text-xl text-[#F4F4EF]/85 font-medium">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 bg-[#181B18] px-5 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/60 hover:text-[#B7F36B]"
              >
                <span>Inspect Source</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <Link
              href="/#contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
            >
              <span>Build Something Similar</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Architectural UI Preview Stage */}
      <div className="rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-5 sm:p-8 lg:p-10">
        <ProjectPreview variant={project.previewVariant} detail />
      </div>

      {/* Overview & Metadata Grid */}
      <div className="grid grid-cols-1 gap-12 border-y border-[#F4F4EF]/12 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
              Overview
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#F4F4EF]/90">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-[#F4F4EF]/10 bg-[#181B18] p-5 space-y-2">
              <h3 className="font-display text-lg font-medium text-[#F4F4EF]">
                The Challenge
              </h3>
              <p className="text-sm leading-relaxed text-[#A1A69F]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-xl border border-[#F4F4EF]/10 bg-[#181B18] p-5 space-y-2">
              <h3 className="font-display text-lg font-medium text-[#F4F4EF]">
                Engineering Solution
              </h3>
              <p className="text-sm leading-relaxed text-[#A1A69F]">
                {project.solution}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A69F]">
              Deliverables
            </h2>
            <ul className="space-y-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[#F4F4EF]/85"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#B7F36B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A69F]">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#F4F4EF]/12 bg-[#181B18] px-3 py-1.5 font-mono-tech text-xs text-[#F4F4EF]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Technical Highlights */}
      <div className="space-y-6">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
          Key Engineering Decisions
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-3 rounded-xl border border-[#F4F4EF]/10 bg-[#181B18] p-5"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-[#F4F4EF]/90">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Project Navigation */}
      {nextProject && (
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-7 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A1A69F]">
              Next Independent Product
            </span>
            <h2 className="font-display text-2xl font-medium text-[#F4F4EF]">
              {nextProject.name}
            </h2>
            <p className="text-sm text-[#A1A69F]">{nextProject.subtitle}</p>
          </div>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 bg-[#101210] px-5 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/60 hover:text-[#B7F36B]"
          >
            <span>View {nextProject.name}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="studio-container space-y-12 animate-pulse">
      <div className="h-6 w-28 rounded bg-[#181B18]" />
      <div className="space-y-4">
        <div className="h-14 w-80 rounded bg-[#181B18]" />
        <div className="h-6 w-96 rounded bg-[#181B18]" />
      </div>
      <div className="h-72 w-full rounded-2xl bg-[#181B18]" />
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/work/[slug]">) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32 lg:pt-36">
        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetailBody params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
