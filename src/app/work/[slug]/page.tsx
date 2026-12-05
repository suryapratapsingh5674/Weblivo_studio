import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectPreview } from "@/components/ProjectPreview";
import { getAllConcepts, getConceptBySlug } from "@/config/projects";

export async function generateStaticParams() {
  return getAllConcepts().map((concept) => ({
    slug: concept.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);

  if (!concept) {
    return {
      title: "Concept Not Found",
    };
  }

  return {
    title: `${concept.name} — ${concept.category}`,
    description: concept.shortDescription,
  };
}

async function ConceptDetailBody({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);

  if (!concept) {
    notFound();
  }

  const allConcepts = getAllConcepts();
  const currentIndex = allConcepts.findIndex((c) => c.slug === concept.slug);
  const nextConcept = allConcepts[(currentIndex + 1) % allConcepts.length];

  return (
    <article className="studio-container space-y-14">
      <div className="space-y-6">
        <Link
          href="/work"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Concepts</span>
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
                {concept.category}
              </span>
              <span className="rounded-full border border-[#F4F4EF]/14 bg-[#181B18] px-3 py-0.5 text-xs font-medium text-[#A1A69F]">
                {concept.label}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-[#F4F4EF]">
              {concept.name}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A69F]">
              {concept.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            {concept.liveUrl && (
              <a
                href={concept.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B7F36B]/55 bg-[#181B18] px-5 py-3 text-sm font-semibold text-[#B7F36B] transition-colors hover:border-[#B7F36B] hover:bg-[#1E221E]"
              >
                <span>Visit Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <Link
              href="/#contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B7F36B] px-6 py-3 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
            >
              <span>Request a Similar Website</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Large Clean Website Mockup Showcase */}
      <div className="rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-4 sm:p-7">
        <div className="mx-auto max-w-4xl">
          <ProjectPreview concept={concept} priority detail />
        </div>
      </div>

      {/* Business Goal & Practical Features */}
      <div className="grid grid-cols-1 gap-10 border-y border-[#F4F4EF]/12 py-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
            Why This Works
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#F4F4EF]/90">
            {concept.goalSummary}
          </p>
          <p className="pt-2 text-sm text-[#A1A69F]">
            <strong className="font-medium text-[#F4F4EF]">Ideal for:</strong>{" "}
            {concept.audienceFit}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A69F]">
            What&apos;s Included in This Concept
          </h2>
          <ul className="grid grid-cols-1 gap-3">
            {concept.includedFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-[#F4F4EF]/10 bg-[#181B18] p-4"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F36B]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#F4F4EF]/90">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Next Concept */}
      {nextConcept && (
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-7 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#A1A69F]">
              Next Concept · {nextConcept.category}
            </span>
            <h2 className="font-display text-2xl font-medium text-[#F4F4EF]">
              {nextConcept.name}
            </h2>
          </div>
          <Link
            href={`/work/${nextConcept.slug}`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 bg-[#101210] px-5 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/60 hover:text-[#B7F36B]"
          >
            <span>Explore {nextConcept.name}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  );
}

function ConceptDetailSkeleton() {
  return (
    <div className="studio-container space-y-10 animate-pulse">
      <div className="h-6 w-28 rounded bg-[#181B18]" />
      <div className="space-y-4">
        <div className="h-14 w-80 rounded bg-[#181B18]" />
        <div className="h-6 w-96 rounded bg-[#181B18]" />
      </div>
      <div className="h-80 w-full rounded-2xl bg-[#181B18]" />
    </div>
  );
}

export default function ConceptDetailPage({
  params,
}: PageProps<"/work/[slug]">) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <Suspense fallback={<ConceptDetailSkeleton />}>
          <ConceptDetailBody params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
