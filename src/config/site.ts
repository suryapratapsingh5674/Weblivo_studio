export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "globe" | "layout" | "sparkles";
}

export interface ProblemItem {
  problem: string;
  solution: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "Weblivo Studio",
    shortName: "Weblivo",
    tagline: "Build. Evolve. Grow.",
    description:
      "Modern websites, custom business web tools, and practical AI solutions that help businesses earn trust and grow online.",
  },
  navigation: [
    { label: "Services", href: "/#services", sectionId: "services" },
    { label: "Work", href: "/#work", sectionId: "work" },
    { label: "Process", href: "/#process", sectionId: "process" },
    { label: "About", href: "/#about", sectionId: "about" },
  ] satisfies NavItem[],
  hero: {
    headline: "Your Business Deserves a Better Website.",
    supportingText:
      "We build modern websites that help businesses earn trust, attract customers and grow online.",
    primaryCta: "Let's Talk",
    secondaryCta: "Explore Our Work",
  },
  services: [
    {
      id: "website-development",
      number: "01",
      title: "Website Development",
      description:
        "Professional websites for businesses that want to build trust, showcase their services and attract more customers.",
      icon: "globe",
    },
    {
      id: "web-application-development",
      number: "02",
      title: "Web Application Development",
      description:
        "Custom business tools that simplify daily operations and make work easier.",
      icon: "layout",
    },
    {
      id: "ai-business-automation",
      number: "03",
      title: "AI & Business Automation",
      description:
        "Practical AI-powered solutions that reduce repetitive work and improve business workflows.",
      icon: "sparkles",
    },
  ] satisfies ServiceItem[],
  problems: [
    {
      problem: "Customers can't find your business online?",
      solution:
        "Give local customers a clear, reliable presence with your services, opening hours, and directions in seconds.",
    },
    {
      problem: "Still sharing menus and service details manually?",
      solution:
        "Keep menus, pricing guides, and treatment details in one clean page anyone can browse on their phone.",
    },
    {
      problem: "Losing enquiries because customers cannot contact you easily?",
      solution:
        "Make booking a table, requesting an appointment, or calling your team one tap away.",
    },
    {
      problem: "Spending too much time on repetitive tasks?",
      solution:
        "Use simple web tools and practical AI workflows to automate routine follow-ups and everyday admin.",
    },
  ] satisfies ProblemItem[],
  processSteps: [
    {
      number: "01",
      title: "Understand",
      description: "Learn your business, goals, and what your customers need.",
    },
    {
      number: "02",
      title: "Plan",
      description: "Map a clear structure, layout, and practical feature set.",
    },
    {
      number: "03",
      title: "Build",
      description: "Craft a fast, approachable, mobile-ready experience.",
    },
    {
      number: "04",
      title: "Launch",
      description: "Go live smoothly and evolve alongside your business.",
    },
  ] satisfies ProcessStep[],
  founder: {
    name: "Surya Tomar",
    role: "Founder, Weblivo Studio",
    heading: "Built by a founder who cares about clear outcomes.",
    bio: "Weblivo Studio is led independently by Surya Tomar — combining thoughtful design and modern engineering to give growing businesses an online presence they feel proud to share.",
    portfolioLabel: "View Founder's Technical Portfolio",
    portfolioUrl:
      process.env.NEXT_PUBLIC_FOUNDER_PORTFOLIO_URL ||
      "https://portfolio-inky-one-tirikojxbc.vercel.app/",
  },
  contact: {
    heading: "Ready to take your business online?",
    supportingText:
      "Tell us briefly what your business needs. We'll get back to you with straightforward next steps.",
    primaryCta: "Start a Project",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello.weblivo@gmail.com",
    phoneDisplay: "+91 95579 66553",
    phoneHref: "tel:+919557966553",
    whatsappNumber: "919557966553",
    whatsappUrl:
      "https://wa.me/919557966553?text=Hi%20Weblivo%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    cal: {
      calLink: "weblivostudio-hc9ro7/15min",
      bookingUrl: "https://cal.com/weblivostudio-hc9ro7/15min",
      durationLabel: "15 min",
      title: "Book a 15-Min Discovery Call",
      description:
        "Pick a time that works for you to talk through your website, goals, and timeline directly.",
    },
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
    needOptions: [
      "Business Website",
      "Website Redesign",
      "Custom Business Tool",
      "AI & Automation",
      "Not Sure Yet",
    ],
  },
  /**
   * Add real social URLs here when live (e.g. "https://instagram.com/weblivo").
   * Empty entries are omitted automatically so no dead links appear.
   */
  socialLinks: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "X / Twitter", href: "" },
  ] satisfies SocialLink[],
} as const;
