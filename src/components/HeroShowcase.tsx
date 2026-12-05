"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { businessConcepts } from "@/config/projects";

const SHOWCASE_SLUGS = [
  "amrit-zayka",
  "cedarwood-clinic",
  "ironline-fitness",
] as const;

const TAB_LABELS: Record<(typeof SHOWCASE_SLUGS)[number], string> = {
  "amrit-zayka": "Restaurant",
  "cedarwood-clinic": "Clinic",
  "ironline-fitness": "Fitness",
};

export function HeroShowcase() {
  const concepts = SHOWCASE_SLUGS.map((slug) =>
    businessConcepts.find((c) => c.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [activeIndex, setActiveIndex] = useState(0);
  const current = concepts[activeIndex] ?? concepts[0];

  if (!current) return null;

  const isScreenshot = current.mockup.layout === "screenshot";

  return (
    <div className="rounded-2xl border border-[#F4F4EF]/14 bg-[#181B18] p-3.5 sm:p-4 shadow-2xl shadow-black/30">
      {/* Simple Industry Switcher */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs font-medium text-[#A1A69F]">
          Example website styles
        </span>
        <div
          role="tablist"
          aria-label="Preview business website styles"
          className="flex items-center gap-1 rounded-full border border-[#F4F4EF]/12 bg-[#101210] p-1"
        >
          {concepts.map((concept, index) => {
            const selected = index === activeIndex;
            const slug = concept.slug as (typeof SHOWCASE_SLUGS)[number];
            return (
              <button
                key={concept.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(index)}
                className={`min-h-[34px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors duration-200 ${
                  selected
                    ? "bg-[#B7F36B] text-[#101210]"
                    : "text-[#A1A69F] hover:text-[#F4F4EF]"
                }`}
              >
                {TAB_LABELS[slug] ?? concept.category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Realistic Browser Mockup Frame */}
      <div className="overflow-hidden rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-[#F4F4EF]/10 bg-[#151815] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          </div>
          <span
            className={`rounded-full bg-[#101210] px-3 py-0.5 text-[11px] truncate max-w-[190px] ${
              current.liveUrl ? "text-[#B7F36B]" : "text-[#A1A69F]"
            }`}
          >
            {current.mockup.domain}
          </span>
          <span className="rounded-full border border-[#F4F4EF]/14 px-2 py-0.5 text-[10px] font-medium text-[#F4F4EF]/80 whitespace-nowrap shrink-0">
            {current.label}
          </span>
        </div>

        {/* Simulated Website Interior or Live Screenshot */}
        <div className="@container relative aspect-[16/10] w-full overflow-hidden">
          {current.image && (
            <Image
              src={current.image}
              alt={current.imageAlt ?? current.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isScreenshot ? "object-top" : ""
              }`}
            />
          )}

          {!isScreenshot && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-[#101210]"
              />

              {/* Simulated Site Navigation */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
                <span className="font-display text-sm font-semibold tracking-tight text-[#F4F4EF] whitespace-nowrap shrink-0">
                  {current.mockup.brandMark}
                </span>
                <div className="hidden @[430px]:flex items-center gap-4 text-[11px] font-medium text-[#F4F4EF]/90 whitespace-nowrap">
                  {current.mockup.navLinks.map((nav) => (
                    <span key={nav}>{nav}</span>
                  ))}
                </div>
                <span
                  className="whitespace-nowrap shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold text-[#101210]"
                  style={{ backgroundColor: current.mockup.themeAccent }}
                >
                  {current.mockup.primaryButton}
                </span>
              </div>

              {/* Simulated Site Hero Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1">
                <p className="font-display text-lg sm:text-xl font-semibold leading-tight text-[#F4F4EF]">
                  {current.mockup.heroHeadline}
                </p>
                <p className="text-xs sm:text-[13px] text-[#F4F4EF]/85">
                  {current.mockup.heroSubline}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Consistent Footer Caption Bar across all 3 showcase tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F4EF]/10 bg-[#151815] px-4 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#F4F4EF]/85 font-medium truncate">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#B7F36B]"
              aria-hidden="true"
            />
            <span className="truncate">
              {current.name} · {current.mockup.secondaryInfo}
            </span>
          </span>
          <div className="flex items-center gap-4 shrink-0">
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#B7F36B] hover:underline"
              >
                <span>Visit Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <Link
              href={`/work/${current.slug}`}
              className="inline-flex items-center gap-1 font-medium text-[#F4F4EF]/80 hover:text-[#B7F36B]"
            >
              <span>{current.liveUrl ? "Details" : "View concept"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
