"use client";

import { ArrowUp, ArrowUpRight, Calendar } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { WeblivoLogo } from "./WeblivoLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

function useCurrentYear(): string {
  return useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear().toString(),
    () => "2026"
  );
}

const SERVICE_TO_NEED: Record<string, string> = {
  "Website Development": "Business Website",
  "Web Application Development": "Custom Business Tool",
  "AI & Business Automation": "AI & Automation",
};

export function Footer() {
  const year = useCurrentYear();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const configuredSocials = siteConfig.socialLinks.filter(
    (link) => link.href.trim().length > 0
  );

  const handleServiceJump = (serviceTitle: string) => {
    const mappedNeed = SERVICE_TO_NEED[serviceTitle] || "Not Sure Yet";
    if (isHome) {
      window.dispatchEvent(
        new CustomEvent("weblivo:select-project-type", { detail: mappedNeed })
      );
      const servicesSection = document.getElementById("services");
      servicesSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#101210] pt-16 pb-8 overflow-hidden">
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F4F4EF]/12 pb-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <WeblivoLogo size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A69F]">
              {siteConfig.brand.description}
            </p>
            <p className="font-display text-base font-medium text-[#B7F36B]">
              {siteConfig.brand.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A69F]">
              Explore
            </h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-[#F4F4EF]/85 transition-colors hover:text-[#B7F36B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/work"
                  className="inline-flex min-h-[36px] items-center text-[#F4F4EF]/85 transition-colors hover:text-[#B7F36B]"
                >
                  All Concepts
                </Link>
              </li>
            </ul>
          </div>

          {/* 3 Services */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A69F]">
              Services
            </h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    onClick={() => handleServiceJump(service.title)}
                    className="inline-flex min-h-[36px] items-center text-[#F4F4EF]/85 transition-colors hover:text-[#B7F36B]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A69F]">
              Contact
            </h2>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={siteConfig.contact.cal.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book 15-Min Call</span>
                </a>

                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B7F36B]/45 bg-[#181B18] px-4 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B] hover:text-[#B7F36B]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#B7F36B]" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <div className="space-y-1.5">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="block text-sm text-[#A1A69F] transition-colors hover:text-[#F4F4EF] break-all"
                >
                  {siteConfig.contact.email}
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="block text-sm text-[#A1A69F] transition-colors hover:text-[#F4F4EF]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            {configuredSocials.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-sm">
                {configuredSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F4F4EF]/85 transition-colors hover:text-[#B7F36B]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Back-to-top Bar */}
        <div className="flex flex-col-reverse items-start justify-between gap-4 pt-6 text-xs text-[#A1A69F] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brand.name}. {siteConfig.brand.tagline}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F4F4EF]/14 px-4 py-2 text-xs font-medium text-[#F4F4EF]/85 transition-colors hover:border-[#B7F36B]/50 hover:text-[#B7F36B]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
