"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { WeblivoLogo } from "./WeblivoLogo";

function useCurrentYear(): string {
  return useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear().toString(),
    () => "2026"
  );
}

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  "Website Development": "Website Development",
  "Web Applications": "Custom Web Application",
  "UI/UX & Digital Design": "UI/UX & Digital Design",
  "AI & Automation": "AI & Automation",
};

export function Footer() {
  const year = useCurrentYear();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const configuredSocials = siteConfig.socialLinks.filter(
    (link) => link.href.trim().length > 0
  );

  const handleServiceJump = (serviceTitle: string) => {
    const mappedType = SERVICE_TO_PROJECT_TYPE[serviceTitle] || serviceTitle;
    if (isHome) {
      window.dispatchEvent(
        new CustomEvent("weblivo:select-project-type", { detail: mappedType })
      );
      const servicesSection = document.getElementById("services");
      servicesSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#101210] pt-16 sm:pt-20 pb-8 overflow-hidden">
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F4F4EF]/12 pb-14 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-5">
            <WeblivoLogo size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A69F]">
              {siteConfig.brand.description}
            </p>
            <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#B7F36B]">
              {siteConfig.brand.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[#A1A69F]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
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
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[#A1A69F]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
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

          {/* Contact CTA & Configured Socials */}
          <div className="lg:col-span-2 space-y-5">
            <h2 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[#A1A69F]">
              Connect
            </h2>

            <div className="space-y-3">
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-[#A1A69F] transition-colors hover:text-[#F4F4EF]"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            {configuredSocials.length > 0 && (
              <ul className="space-y-2 pt-2 text-sm">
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

        {/* Monumental Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="select-none py-8 sm:py-10 overflow-hidden"
        >
          <div className="font-display text-[clamp(3.75rem,17vw,14.5rem)] font-semibold leading-[0.84] tracking-[-0.045em] text-[#F4F4EF]/[0.055] text-center whitespace-nowrap">
            WEBLIVO
          </div>
        </div>

        {/* Bottom Copyright & Back-to-top Bar */}
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-[#F4F4EF]/10 pt-6 text-xs text-[#A1A69F] sm:flex-row sm:items-center">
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
