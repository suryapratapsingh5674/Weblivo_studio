"use client";

import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionReveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

interface FormValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  projectType: siteConfig.contact.projectTypes[0],
  description: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "delivered" | "mailto-ready" | "error"
  >("idle");
  const [statusError, setStatusError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Listen for pre-selected service inquiries from Services or Footer links
  useEffect(() => {
    const handleSelectType = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const chosenType = customEvent.detail;
      if (
        chosenType &&
        (siteConfig.contact.projectTypes as readonly string[]).includes(
          chosenType
        )
      ) {
        setValues((prev) => ({ ...prev, projectType: chosenType }));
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
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.projectType.trim()) {
      nextErrors.projectType = "Please choose a project type.";
    }
    if (form.description.trim().length < 15) {
      nextErrors.description =
        "Please share a brief project outline (at least 15 characters).";
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = `[Weblivo Inquiry] ${values.projectType} — ${values.name.trim()}`;
    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Project Type: ${values.projectType}`,
      "",
      "Project Description:",
      values.description.trim(),
    ].filter(Boolean);

    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const buildPlainSummary = () => {
    return [
      `To: ${siteConfig.contact.email}`,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Project Type: ${values.projectType}`,
      `Description: ${values.description.trim()}`,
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

    // If a live backend/form endpoint is configured via NEXT_PUBLIC_CONTACT_ENDPOINT, submit to it.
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
            email: values.email.trim(),
            company: values.company.trim(),
            projectType: values.projectType,
            description: values.description.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Unable to submit inquiry to the configured endpoint.");
        }

        setStatus("delivered");
        setValues(INITIAL_VALUES);
      } catch (err) {
        setStatus("error");
        setStatusError(
          err instanceof Error
            ? err.message
            : "Something went wrong sending your message. You can still open your inquiry via email below."
        );
      }
      return;
    }

    // Honest fallback when no backend mail integration is connected:
    setStatus("mailto-ready");
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: CTA & Direct Contact Info */}
          <SectionReveal className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <span className="inline-block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#B7F36B]">
                LET&apos;S TALK
              </span>
              <h2
                id="contact-heading"
                className="text-section-title text-[#F4F4EF]"
              >
                Have something in mind? Let&apos;s build it.
              </h2>
              <p className="max-w-md text-base leading-relaxed text-[#A1A69F]">
                Whether you&apos;re starting with an idea or ready to improve an
                existing digital product, let&apos;s talk.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleFocusForm}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B7F36B] px-6 py-3 text-[0.9375rem] font-semibold text-[#101210] transition-all duration-300 hover:bg-[#c8f789] active:scale-[0.98]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F4F4EF]/10 bg-[#181B18] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[0.7rem] uppercase tracking-[0.15em] text-[#A1A69F]">
                  Direct Email
                </span>
                <span className="font-mono-tech text-[0.68rem] text-[#A1A69F]/80">
                  Direct studio inbox
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 font-display text-lg font-medium text-[#F4F4EF] transition-colors hover:text-[#B7F36B]"
                >
                  <Mail className="h-4 w-4 text-[#B7F36B]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#F4F4EF]/15 px-3 py-1.5 text-xs font-medium text-[#A1A69F] transition-colors hover:border-[#B7F36B]/50 hover:text-[#F4F4EF]"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#B7F36B]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionReveal>

          {/* Right Side: Validated Contact Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F4F4EF]/12 bg-[#181B18] p-6 sm:p-8 lg:p-10">
              {status === "delivered" ? (
                <div
                  role="status"
                  className="space-y-5 rounded-xl border border-[#B7F36B]/40 bg-[#101210] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#B7F36B] text-[#101210]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#F4F4EF]">
                    Inquiry received.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A1A69F]">
                    Thank you for reaching out to Weblivo Studio. Your inquiry
                    was submitted to the configured contact endpoint.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#F4F4EF]/20 px-5 py-2.5 text-sm font-medium text-[#F4F4EF] hover:border-[#B7F36B]"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#F4F4EF]"
                      >
                        Email <span className="text-[#B7F36B]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="you@company.com"
                        className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="text-xs text-[#f87171]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[#F4F4EF]"
                      >
                        Company{" "}
                        <span className="text-xs font-normal text-[#A1A69F]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) =>
                          setValues({ ...values, company: e.target.value })
                        }
                        placeholder="Company or venture name"
                        className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-project-type"
                        className="block text-sm font-medium text-[#F4F4EF]"
                      >
                        Project type <span className="text-[#B7F36B]">*</span>
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={values.projectType}
                        onChange={(e) => {
                          setValues({ ...values, projectType: e.target.value });
                          if (errors.projectType)
                            setErrors({ ...errors, projectType: undefined });
                        }}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={
                          errors.projectType
                            ? "contact-project-type-error"
                            : undefined
                        }
                        className="min-h-[48px] w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm text-[#F4F4EF] transition-colors focus:border-[#B7F36B] focus:outline-none"
                      >
                        {siteConfig.contact.projectTypes.map((type) => (
                          <option
                            key={type}
                            value={type}
                            className="bg-[#101210] text-[#F4F4EF]"
                          >
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p
                          id="contact-project-type-error"
                          role="alert"
                          className="text-xs text-[#f87171]"
                        >
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-description"
                      className="block text-sm font-medium text-[#F4F4EF]"
                    >
                      Project description{" "}
                      <span className="text-[#B7F36B]">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      value={values.description}
                      onChange={(e) => {
                        setValues({ ...values, description: e.target.value });
                        if (errors.description)
                          setErrors({ ...errors, description: undefined });
                      }}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description
                          ? "contact-description-error"
                          : undefined
                      }
                      placeholder="Tell us what you are looking to build or improve, key goals, and any timeline you have in mind."
                      className="w-full rounded-xl border border-[#F4F4EF]/14 bg-[#101210] px-4 py-3 text-sm leading-relaxed text-[#F4F4EF] placeholder:text-[#A1A69F]/60 transition-colors focus:border-[#B7F36B] focus:outline-none"
                    />
                    {errors.description && (
                      <p
                        id="contact-description-error"
                        role="alert"
                        className="text-xs text-[#f87171]"
                      >
                        {errors.description}
                      </p>
                    )}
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
                          Your project brief is validated and ready to send.
                        </div>
                        <p className="text-xs leading-relaxed text-[#A1A69F]">
                          No automated email backend is connected in this
                          environment yet — nothing was silently sent in the
                          background. Open your pre-filled email draft or copy
                          your inquiry summary below.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B7F36B] px-5 py-2.5 text-sm font-semibold text-[#101210] transition-colors hover:bg-[#c8f789]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email App</span>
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
                              <span>Summary Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Inquiry Details</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#A1A69F]">
                      {siteConfig.contact.formEndpoint
                        ? "Submits directly to our configured studio inbox."
                        : "Prepares a validated, pre-filled email draft in your mail app."}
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
                          : "Prepare Project Inquiry"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
