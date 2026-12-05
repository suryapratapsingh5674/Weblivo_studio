"use client";

import { getCalApi } from "@calcom/embed-react";
import { ArrowUpRight, Calendar, Clock, Video } from "lucide-react";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";

export function CalBookingCard() {
  const calReadyRef = useRef(false);
  const { calLink, bookingUrl, durationLabel, title, description } =
    siteConfig.contact.cal;

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const cal = await getCalApi({ namespace: "15min" });
        if (!active) return;
        cal("ui", {
          theme: "dark",
          layout: "month_view",
          hideEventTypeDetails: false,
          cssVarsPerTheme: {
            dark: {
              "cal-brand": "#B7F36B",
              "cal-brand-emphasis": "#c8f789",
              "cal-brand-text": "#101210",
            },
            light: {
              "cal-brand": "#101210",
            },
          },
        });
        calReadyRef.current = true;
      } catch {
        calReadyRef.current = false;
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleOpenFallback = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (calReadyRef.current) {
      return;
    }
    event.preventDefault();
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-[#B7F36B]/30 bg-[#181B18] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#B7F36B]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#B7F36B]"
          />
          Free {durationLabel} Call
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A69F]">
          <Video className="h-3.5 w-3.5 text-[#B7F36B]" aria-hidden="true" />
          <span>Online / Cal.com</span>
        </span>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display text-lg sm:text-xl font-medium text-[#F4F4EF]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[#A1A69F]">{description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          data-cal-namespace="15min"
          data-cal-link={calLink}
          data-cal-config='{"layout":"month_view","theme":"dark"}'
          onClick={handleOpenFallback}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789] active:scale-[0.98]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Book 15-Min Call</span>
        </button>

        <a
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs sm:text-sm font-medium text-[#A1A69F] transition-colors hover:text-[#B7F36B]"
        >
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open calendar page</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
