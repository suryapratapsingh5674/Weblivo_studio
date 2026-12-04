import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Selected Work & Independent Products",
  description:
    "Explore independently developed digital products by Weblivo Studio spanning developer tooling, multi-tenant SaaS dashboards, and AI knowledge systems.",
};

export default function WorkArchivePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32 lg:pt-36">
        <div className="studio-container space-y-14">
          <div className="space-y-6">
            <Link
              href="/#work"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to overview</span>
            </Link>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
                  WORK ARCHIVE
                </span>
                <h1 className="text-section-title text-[#F4F4EF]">
                  Independent products and studio builds.
                </h1>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-[22rem]">
                  Every product below is an independently engineered system —
                  documented openly with its architecture and stack.
                </p>
              </div>
            </div>
          </div>

          <WorkArchiveClient />

          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F4F4EF]">
                Have a product or platform in mind?
              </h2>
              <p className="text-sm sm:text-base text-[#A1A69F]">
                Let&apos;s explore how thoughtful design and engineering can
                move your idea forward.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#B7F36B] px-6 py-3 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
