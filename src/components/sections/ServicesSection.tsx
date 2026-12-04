"use client";

import { ArrowUpRight, Globe, LayoutGrid, Sparkles } from "lucide-react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig, type ServiceItem } from "@/config/site";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const classes = "h-5 w-5 text-[#B7F36B]";
  switch (icon) {
    case "globe":
      return <Globe className={classes} aria-hidden="true" />;
    case "layout":
      return <LayoutGrid className={classes} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={classes} aria-hidden="true" />;
  }
}

const SERVICE_TO_NEED: Record<string, string> = {
  "Website Development": "Business Website",
  "Web Application Development": "Custom Business Tool",
  "AI & Business Automation": "AI & Automation",
};

export function ServicesSection() {
  const handleSelectService = (serviceTitle: string) => {
    const mappedNeed = SERVICE_TO_NEED[serviceTitle] || "Not Sure Yet";
    window.dispatchEvent(
      new CustomEvent("weblivo:select-project-type", { detail: mappedNeed })
    );
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <SectionReveal className="mb-12 max-w-2xl space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
            Services
          </span>
          <h2 id="services-heading" className="text-section-title text-[#F4F4EF]">
            What we build for your business.
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <SectionReveal key={service.id} delay={0.06 * index}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-7 transition-all duration-300 hover:border-[#B7F36B]/45 hover:bg-[#1E221E]">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F4F4EF]/12 bg-[#101210]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="text-xs font-medium text-[#A1A69F] group-hover:text-[#B7F36B] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F4EF]">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-[#A1A69F]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#F4F4EF]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.title)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F4F4EF] transition-colors hover:text-[#B7F36B]"
                  >
                    <span>Discuss {service.title.toLowerCase()}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
