import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import type { BusinessConcept } from "@/config/projects";

export function ProjectPreview({
  concept,
  priority = false,
  detail = false,
}: {
  concept: BusinessConcept;
  priority?: boolean;
  detail?: boolean;
}) {
  const imageSizes = detail
    ? "(max-width: 1024px) 100vw, 896px"
    : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px";

  if (concept.mockup.layout === "dashboard") {
    return <BusinessDashboardMockup concept={concept} />;
  }

  const useScreenshot =
    concept.mockup.layout === "screenshot" ||
    (detail && Boolean(concept.detailScreenshot));

  if (useScreenshot) {
    const screenshotSrc = detail
      ? concept.detailScreenshot ?? concept.image
      : concept.image;
    const screenshotAlt = detail
      ? concept.detailScreenshotAlt ?? concept.imageAlt ?? concept.name
      : concept.imageAlt ?? concept.name;

    return (
      <div className="overflow-hidden rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
        <div className="flex items-center justify-between gap-2 border-b border-[#F4F4EF]/10 bg-[#151815] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
            <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          </div>
          <span className="rounded-full bg-[#101210] px-3 py-0.5 text-[11px] text-[#B7F36B] truncate max-w-[200px]">
            {concept.mockup.domain}
          </span>
          <span className="text-[10px] font-medium text-[#A1A69F] whitespace-nowrap shrink-0">
            {concept.label}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF9ED]">
          {screenshotSrc && (
            <Image
              src={screenshotSrc}
              alt={screenshotAlt}
              fill
              priority={priority}
              sizes={imageSizes}
              className="hover-scale-preview object-cover object-top"
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="@container overflow-hidden rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
      {/* Browser Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#F4F4EF]/10 bg-[#151815] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
        </div>
        <span className="rounded-full bg-[#101210] px-3 py-0.5 text-[11px] text-[#A1A69F] truncate max-w-[180px]">
          {concept.mockup.domain}
        </span>
        <span className="text-[10px] font-medium text-[#A1A69F] whitespace-nowrap shrink-0">
          {concept.label}
        </span>
      </div>

      {/* Visual Website Canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {concept.image && (
          <Image
            src={concept.image}
            alt={concept.imageAlt ?? concept.name}
            fill
            priority={priority}
            sizes={imageSizes}
            className="hover-scale-preview object-cover"
          />
        )}

        {/* Dual-edge gradient for crisp top nav & bottom headline readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-[#101210]"
        />

        {/* Container-responsive mini navbar inside mockup */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 py-3 sm:px-5">
          <span className="font-display text-xs sm:text-sm font-semibold text-[#F4F4EF] whitespace-nowrap shrink-0">
            {concept.mockup.brandMark}
          </span>
          <div className="hidden @[430px]:flex items-center gap-4 text-[11px] font-medium text-[#F4F4EF]/90 whitespace-nowrap">
            {concept.mockup.navLinks.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <span
            className="whitespace-nowrap shrink-0 rounded-full px-3 py-1 text-[10.5px] font-semibold text-[#101210]"
            style={{ backgroundColor: concept.mockup.themeAccent }}
          >
            {concept.mockup.primaryButton}
          </span>
        </div>

        {/* Bottom Copy Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1.5">
          <p className="font-display text-base sm:text-xl font-semibold leading-tight text-[#F4F4EF]">
            {concept.mockup.heroHeadline}
          </p>
          <p className="text-xs sm:text-[13px] text-[#F4F4EF]/85 line-clamp-1">
            {concept.mockup.heroSubline}
          </p>
          <div className="pt-1 flex items-center gap-1.5 text-[11px] text-[#F4F4EF]/75">
            <MapPin
              className="h-3 w-3 text-[#B7F36B] shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{concept.mockup.secondaryInfo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BusinessDashboardMockup({ concept }: { concept: BusinessConcept }) {
  const bookings = [
    {
      customer: "Maya Patel",
      detail: "Table for 4 · Courtyard",
      time: "7:30 PM",
      status: "Confirmed",
    },
    {
      customer: "Liam Brooks",
      detail: "Dental Consultation",
      time: "10:15 AM",
      status: "Confirmed",
    },
    {
      customer: "Nora Chen",
      detail: "Trial Session Request",
      time: "5:00 PM",
      status: "Needs Reply",
    },
  ];

  return (
    <div className="@container overflow-hidden rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
      {/* App Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[#F4F4EF]/10 bg-[#151815] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
          <span className="h-2 w-2 rounded-full bg-[#F4F4EF]/20" />
        </div>
        <span className="rounded-full bg-[#101210] px-3 py-0.5 text-[11px] text-[#A1A69F] truncate max-w-[180px]">
          {concept.mockup.domain}
        </span>
        <span className="text-[10px] font-medium text-[#A1A69F] whitespace-nowrap shrink-0">
          {concept.label}
        </span>
      </div>

      {/* Matches 16:10 photo frame on desktop (lg+) for symmetric row heights */}
      <div className="hover-scale-preview flex flex-col justify-between gap-3.5 p-4 sm:p-5 bg-[#121512] lg:aspect-[16/10] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-display text-sm font-semibold text-[#F4F4EF] truncate">
              {concept.mockup.heroHeadline}
            </div>
            <div className="text-xs text-[#A1A69F] truncate">
              {concept.mockup.heroSubline}
            </div>
          </div>
          <span className="whitespace-nowrap shrink-0 rounded-full bg-[#B7F36B] px-3 py-1 text-[11px] font-semibold text-[#101210]">
            {concept.mockup.primaryButton}
          </span>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-2 @[430px]:p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-[#A1A69F]">
              <Calendar
                className="h-3 w-3 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <span className="truncate">Today</span>
            </div>
            <div className="mt-0.5 font-display text-xs @[430px]:text-sm font-semibold text-[#F4F4EF] truncate">
              Bookings
            </div>
          </div>
          <div className="rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-2 @[430px]:p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-[#A1A69F]">
              <Clock
                className="h-3 w-3 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <span className="truncate">Inbox</span>
            </div>
            <div className="mt-0.5 font-display text-xs @[430px]:text-sm font-semibold text-[#F4F4EF] truncate">
              Enquiries
            </div>
          </div>
          <div className="rounded-lg border border-[#F4F4EF]/10 bg-[#181B18] p-2 @[430px]:p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-[#A1A69F]">
              <CheckCircle2
                className="h-3 w-3 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <span className="truncate">Staff</span>
            </div>
            <div className="mt-0.5 font-display text-xs @[430px]:text-sm font-semibold text-[#F4F4EF] truncate">
              Schedule
            </div>
          </div>
        </div>

        {/* Clean Daily List */}
        <div className="divide-y divide-[#F4F4EF]/10 rounded-lg border border-[#F4F4EF]/10 bg-[#181B18]">
          {bookings.map((row) => (
            <div
              key={row.customer}
              className="flex items-center justify-between gap-2 px-3 py-1.5 @[430px]:py-2 text-xs"
            >
              <div className="min-w-0 truncate">
                <span className="font-medium text-[#F4F4EF]">
                  {row.customer}
                </span>
                <span className="hidden @[380px]:inline text-[#A1A69F]">
                  {" "}
                  · {row.detail}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden @[430px]:inline text-[11px] text-[#A1A69F]">
                  {row.time}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${
                    row.status === "Confirmed"
                      ? "bg-[#B7F36B]/15 text-[#B7F36B]"
                      : "bg-[#F4F4EF]/10 text-[#F4F4EF]"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
