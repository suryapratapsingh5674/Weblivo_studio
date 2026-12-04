"use client";

import { ArrowUpRight, Compass, Cpu, Globe, Layers } from "lucide-react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig, type ServiceItem } from "@/config/site";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const classes = "h-5 w-5 text-[#B7F36B]";
  switch (icon) {
    case "globe":
      return <Globe className={classes} aria-hidden="true" />;
    case "layers":
      return <Layers className={classes} aria-hidden="true" />;
    case "compass":
      return <Compass className={classes} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={classes} aria-hidden="true" />;
  }
}

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  "Website Development": "Website Development",
  "Web Applications": "Custom Web Application",
  "UI/UX & Digital Design": "UI/UX & Digital Design",
  "AI & Automation": "AI & Automation",
};

export function ServicesSection() {
  const handleSelectService = (serviceTitle: string) => {
    const projectType = SERVICE_TO_PROJECT_TYPE[serviceTitle] || serviceTitle;
    window.dispatchEvent(
      new CustomEvent("weblivo:select-project-type", { detail: projectType })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <SectionReveal className="lg:col-span-8 space-y-4">
            <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
              WHAT WE DO
            </span>
            <h2
              id="services-heading"
              className="text-section-title text-[#F4F4EF]"
            >
              Everything you need to build your digital presence.
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#A1A69F] lg:ml-auto lg:max-w-xs">
              Focused capabilities spanning brand websites, full-stack
              applications, interface systems, and applied AI.
            </p>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteConfig.services.map((service, index) => (
            <SectionReveal key={service.id} delay={0.05 * index}>
              <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-7 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#B7F36B]/45 hover:bg-[#1E221E]">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F4F4EF]/12 bg-[#101210] transition-colors duration-300 group-hover:border-[#B7F36B]/45">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="font-mono-tech text-xs tracking-[0.14em] text-[#A1A69F] transition-colors group-hover:text-[#B7F36B]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="text-subsection-title text-[#F4F4EF]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[0.9375rem] leading-relaxed text-[#A1A69F]">
                    {service.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#F4F4EF]/10 pt-5 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center gap-2 text-sm text-[#F4F4EF]/85"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B7F36B]/85"
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#F4F4EF]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.title)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F4F4EF] transition-colors hover:text-[#B7F36B]"
                  >
                    <span>Inquire about {service.title}</span>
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
