import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WorkArchiveClient } from "@/components/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Selected Work & Business Website Concepts",
  description:
    "Explore business website and operations dashboard concepts by Weblivo Studio for restaurants, clinics, gyms, and local service businesses.",
};

export default function WorkArchivePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <div className="studio-container space-y-12">
          <div className="space-y-6">
            <Link
              href="/#work"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to homepage</span>
            </Link>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
                  Selected Work
                </span>
                <h1 className="text-section-title text-[#F4F4EF]">
                  Business website concepts across industries.
                </h1>
              </div>

              <div className="lg:col-span-5 lg:text-right">
                <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-sm">
                  Self-initiated concept and demo projects created to help
                  business owners picture what their site or tool can look like.
                </p>
              </div>
            </div>
          </div>

          <WorkArchiveClient />

          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F4F4EF]">
                Want something tailored for your business?
              </h2>
              <p className="text-sm sm:text-base text-[#A1A69F]">
                Tell us what you run and we&apos;ll help shape the right online
                experience.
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
