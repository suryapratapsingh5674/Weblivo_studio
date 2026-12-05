"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CalBookingCard } from "@/components/CalBookingCard";
import { SectionReveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/config/site";

interface FormValues {
  name: string;
  businessName: string;
  contactInfo: string;
  need: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  contactInfo?: string;
  need?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  businessName: "",
  contactInfo: "",
  need: siteConfig.contact.needOptions[0],
  notes: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidContactInfo(value: string): boolean {
  const trimmed = value.trim();
  if (EMAIL_REGEX.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "delivered" | "mailto-ready" | "error"
  >("idle");
  const [statusError, setStatusError] = useState("");
  const [copiedSummary, setCopiedSummary] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleSelectType = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const chosenNeed = customEvent.detail;
      if (
        chosenNeed &&
        (siteConfig.contact.needOptions as readonly string[]).includes(
          chosenNeed
        )
      ) {
        setValues((prev) => ({ ...prev, need: chosenNeed }));
        setStatus("idle");
        window.setTimeout(() => {
          nameInputRef.current?.focus();
        }, 350);
      }
    };

    window.addEventListener("weblivo:select-project-type", handleSelectType);
    return () =>
      window.removeEventListener(
        "weblivo:select-project-type",
        handleSelectType
      );
  }, []);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!isValidContactInfo(form.contactInfo)) {
      nextErrors.contactInfo = "Please enter a valid email or phone number.";
    }
    if (!form.need.trim()) {
      nextErrors.need = "Please choose what you need.";
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = `[Weblivo Inquiry] ${values.need}${
      values.businessName.trim() ? ` — ${values.businessName.trim()}` : ""
    }`;
    const bodyLines = [
      `Name: ${values.name.trim()}`,
      values.businessName.trim()
        ? `Business: ${values.businessName.trim()}`
        : null,
      `Contact: ${values.contactInfo.trim()}`,
      `Need: ${values.need}`,
      values.notes.trim() ? `\nDetails:\n${values.notes.trim()}` : null,
    ].filter(Boolean);

    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const buildWhatsappHref = () => {
    const lines = [
      `Hi Weblivo Studio,`,
      `Name: ${values.name.trim()}`,
      values.businessName.trim()
        ? `Business: ${values.businessName.trim()}`
        : null,
      `Contact: ${values.contactInfo.trim()}`,
      `Looking for: ${values.need}`,
      values.notes.trim() ? `Details: ${values.notes.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const buildPlainSummary = () => {
    return [
      `To: ${siteConfig.contact.email}`,
      `Name: ${values.name.trim()}`,
      values.businessName.trim()
        ? `Business: ${values.businessName.trim()}`
        : null,
      `Contact: ${values.contactInfo.trim()}`,
      `What they need: ${values.need}`,
      values.notes.trim() ? `Notes: ${values.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusError("");

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (siteConfig.contact.formEndpoint) {
      try {
        setStatus("submitting");
        const response = await fetch(siteConfig.contact.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            businessName: values.businessName.trim(),
            contactInfo: values.contactInfo.trim(),
            need: values.need,
            notes: values.notes.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Could not submit right now. Please try email below.");
        }

        setStatus("delivered");
        setValues(INITIAL_VALUES);
      } catch (err) {
        setStatus("error");
        setStatusError(
          err instanceof Error
            ? err.message
            : "Could not send right now. Please email us directly."
        );
      }
      return;
    }

    setStatus("mailto-ready");
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-space border-b border-[#F4F4EF]/10"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left: Clear Conversion CTA & Cal.com 15-Min Booking Card */}
          <SectionReveal className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B7F36B]">
                Get Started
              </span>
              <h2
                id="contact-heading"
                className="text-section-title text-[#F4F4EF]"
              >
                {siteConfig.contact.heading}
              </h2>
              <p className="max-w-md text-base leading-relaxed text-[#A1A69F]">
                {siteConfig.contact.supportingText}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleFocusForm}
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F4F4EF] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-all duration-300 hover:bg-[#B7F36B] active:scale-[0.98]"
                >
                  <span>{siteConfig.contact.primaryCta}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#B7F36B]/50 bg-[#181B18] px-5 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B] hover:bg-[#1E221E] hover:text-[#B7F36B]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#B7F36B]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <CalBookingCard />
          </SectionReveal>

          {/* Right: Short 4-Field Business Inquiry Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7 flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-6 sm:p-8 lg:p-9">
              {status === "delivered" ? (
                <div
                  role="status"
                  className="space-y-5 rounded-xl border border-[#B7F36B]/40 bg-[#101210] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#B7F36B] text-[#101210]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#F4F4EF]">
                    Thanks — we received your note.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A69F]">
                    We&apos;ll follow up shortly with simple next steps for
                    your business.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#F4F4EF]/20 px-5 py-2.5 text-sm font-medium text-[#F4F4EF] hover:border-[#B7F36B]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#F4F4EF]"
                      >
                        Name <span className="text-[#B7F36B]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Your name"
                        className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="text-xs text-[#f87171]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-business"
                        className="block text-sm font-medium text-[#F4F4EF]"
                      >
                        Business name{" "}
                        <span className="text-xs font-normal text-[#A1A69F]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={values.businessName}
                        onChange={(e) =>
                          setValues({ ...values, businessName: e.target.value })
                        }
                        placeholder="Cafe, clinic, gym, or shop"
                        className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-info"
                      className="block text-sm font-medium text-[#F4F4EF]"
                    >
                      Email or phone number{" "}
                      <span className="text-[#B7F36B]">*</span>
                    </label>
                    <input
                      id="contact-info"
                      name="contactInfo"
                      type="text"
                      value={values.contactInfo}
                      onChange={(e) => {
                        setValues({ ...values, contactInfo: e.target.value });
                        if (errors.contactInfo)
                          setErrors({ ...errors, contactInfo: undefined });
                      }}
                      aria-invalid={Boolean(errors.contactInfo)}
                      aria-describedby={
                        errors.contactInfo ? "contact-info-error" : undefined
                      }
                      placeholder="you@yourbusiness.com or phone number"
                      className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                    />
                    {errors.contactInfo && (
                      <p
                        id="contact-info-error"
                        role="alert"
                        className="text-xs text-[#f87171]"
                      >
                        {errors.contactInfo}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <span className="block text-sm font-medium text-[#F4F4EF]">
                      What do you need? <span className="text-[#B7F36B]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="What do you need?"
                      className="flex flex-wrap gap-2"
                    >
                      {siteConfig.contact.needOptions.map((option) => {
                        const selected = values.need === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setValues({ ...values, need: option });
                              if (errors.need)
                                setErrors({ ...errors, need: undefined });
                            }}
                            className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              selected
                                ? "border-[#B7F36B] bg-[#B7F36B] text-[#101210]"
                                : "border-[#F4F4EF]/16 bg-[#101210] text-[#A1A69F] hover:border-[#F4F4EF]/35 hover:text-[#F4F4EF]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={3}
                      aria-label="Brief details about what you need"
                      value={values.notes}
                      onChange={(e) =>
                        setValues({ ...values, notes: e.target.value })
                      }
                      placeholder="Optional: Share a sentence about your business or timeline."
                      className="w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm leading-relaxed text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                    />
                  </div>

                  {status === "error" && statusError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#f87171]/40 bg-[#f87171]/10 p-4 text-sm text-[#fca5a5]"
                    >
                      {statusError}
                    </div>
                  )}

                  {status === "mailto-ready" && (
                    <div
                      role="status"
                      className="space-y-4 rounded-xl border border-[#B7F36B]/45 bg-[#101210] p-5"
                    >
                      <div className="space-y-1.5">
                        <div className="font-display text-base font-medium text-[#F4F4EF]">
                          Your message is ready to send.
                        </div>
                        <p className="text-xs leading-relaxed text-[#A1A69F]">
                          This preview isn&apos;t linked to an automated inbox
                          yet. Send your pre-filled inquiry directly on
                          WhatsApp, in your email app, or copy the details.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsappHref()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>Send on WhatsApp</span>
                        </a>

                        <a
                          href={buildMailtoHref()}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 px-4 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/50 hover:text-[#B7F36B]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4F4EF]/20 px-4 py-2.5 text-sm font-medium text-[#F4F4EF] transition-colors hover:border-[#B7F36B]/50"
                        >
                          {copiedSummary ? (
                            <>
                              <Check
                                className="h-4 w-4 text-[#B7F36B]"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Details</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#A1A69F]">
                      {siteConfig.contact.formEndpoint
                        ? "Sends directly to Weblivo Studio."
                        : "Prepares a pre-filled email draft you can send right away."}
                    </p>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4F4EF] px-7 py-3 text-sm font-semibold text-[#101210] transition-all duration-300 hover:bg-[#B7F36B] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === "submitting"
                          ? "Sending..."
                          : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>

        {/* Direct Email, Phone & WhatsApp Strip */}
        <SectionReveal delay={0.12} className="mt-6">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18]/70 p-5 sm:grid-cols-3 sm:items-center">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:text-[#B7F36B]"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A69F]">
                  Email
                </div>
                <div className="truncate font-display text-sm sm:text-base font-medium text-[#F4F4EF]">
                  {siteConfig.contact.email}
                </div>
              </div>
            </a>

            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:text-[#B7F36B] sm:border-x sm:border-[#F4F4EF]/10 sm:px-5"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A69F]">
                  Call Directly
                </div>
                <div className="font-display text-sm sm:text-base font-medium text-[#F4F4EF]">
                  {siteConfig.contact.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 transition-colors hover:text-[#B7F36B] sm:pl-4"
            >
              <div className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#B7F36B]" />
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A69F]">
                    WhatsApp
                  </div>
                  <div className="font-display text-sm sm:text-base font-medium text-[#F4F4EF]">
                    Direct WhatsApp Chat
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#B7F36B]"
                aria-hidden="true"
              />
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
