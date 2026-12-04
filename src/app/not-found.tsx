import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 items-center justify-center py-32"
      >
        <div className="studio-container max-w-2xl space-y-6 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#B7F36B]">
            404 — Page Not Found
          </span>
          <h1 className="text-section-title text-[#F4F4EF]">
            This page doesn&apos;t exist yet.
          </h1>
          <p className="text-base leading-relaxed text-[#A1A69F]">
            The route you requested could not be found. Return to the main
            studio page or browse our independent projects.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B7F36B] px-6 py-3 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-[46px] items-center rounded-full border border-[#F4F4EF]/20 px-6 py-3 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/55"
            >
              Browse Concepts
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
