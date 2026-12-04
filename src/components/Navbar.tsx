"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { WeblivoLogo } from "./WeblivoLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Sentinel observer for crisp transparent -> scrolled backdrop transition
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Track visible homepage section deterministically for nav underline state
  useEffect(() => {
    if (!isHome) return;

    const trackedIds = ["services", "work", "problems", "process", "about", "contact"];
    const navIds = new Set(siteConfig.navigation.map((item) => item.sectionId));

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      if (scrollTop < 180) {
        setActiveSection("");
        return;
      }

      const focalY = window.innerHeight * 0.36;
      let matched = "";

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom >= focalY) {
          matched = navIds.has(id) ? id : "";
          break;
        }
      }

      setActiveSection(matched);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    rafId = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isHome]);

  const currentSection = isHome ? activeSection : "";

  // Lock root scroll and handle Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    }
  };

  const handleContactClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById("contact");
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", "/#contact");
      }
    }
  };

  return (
    <>
      {/* 12px top sentinel triggers header surface transition */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3 w-px"
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled || mobileOpen
            ? "bg-[#101210]/92 backdrop-blur-md border-b border-[#F4F4EF]/12"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="studio-container flex h-16 md:h-[72px] items-center justify-between gap-6">
          <div className="shrink-0">
            <WeblivoLogo />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {siteConfig.navigation.map((item) => {
              const isActive =
                (item.sectionId === "work" && pathname.startsWith("/work")) ||
                (isHome && currentSection === item.sectionId);

              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  aria-current={
                    item.sectionId === "work" && pathname.startsWith("/work")
                      ? "page"
                      : undefined
                  }
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className="nav-link-sweep text-[0.9375rem] font-medium tracking-[-0.01em] text-[#F4F4EF]/88 transition-colors hover:text-[#F4F4EF]"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={handleContactClick}
              className="group hidden md:inline-flex items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-[0.875rem] font-semibold tracking-[-0.01em] text-[#101210] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#c8f789] active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#F4F4EF]/16 bg-[#181B18]/85 px-4 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/50"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              <span
                aria-hidden="true"
                className="relative flex h-3 w-3.5 flex-col justify-between"
              >
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Precision Scroll Progress Hairline */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="h-[1.5px] w-full origin-left bg-[#B7F36B]/80"
          />
        )}
      </header>

      {/* Mobile Full-Height Curtain Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0.96 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0.96 }
            }
            transition={{ duration: 0.45, ease: EXPO_EASE }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-[#101210] px-6 py-8 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col">
              {siteConfig.navigation.map((item, idx) => (
                <motion.div
                  key={item.sectionId}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + idx * 0.05,
                    ease: EXPO_EASE,
                  }}
                  className="border-b border-[#F4F4EF]/12"
                >
                  <Link
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className="flex min-h-[68px] items-center justify-between py-4 font-display text-[2.25rem] font-medium tracking-[-0.03em] text-[#F4F4EF] transition-colors active:text-[#B7F36B]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-medium text-[#A1A69F]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-5 border-t border-[#F4F4EF]/12 pt-6">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A69F]">
                  Direct Contact
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-base font-medium text-[#F4F4EF] underline decoration-[#F4F4EF]/30 underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-sm font-medium text-[#A1A69F] hover:text-[#F4F4EF]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#B7F36B]/55 bg-[#181B18] px-6 py-3 text-base font-medium text-[#F4F4EF]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#B7F36B]" />
                  <span>Chat on WhatsApp</span>
                </a>

                <Link
                  href="/#contact"
                  onClick={handleContactClick}
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#B7F36B] px-6 py-3.5 text-base font-semibold text-[#101210]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
