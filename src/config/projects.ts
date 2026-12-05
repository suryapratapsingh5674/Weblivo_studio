export type ConceptCategory =
  | "Restaurants & Cafes"
  | "Clinics & Health"
  | "Gyms & Fitness"
  | "Local Business"
  | "Business Tools";

export interface BusinessConcept {
  slug: string;
  name: string;
  category: ConceptCategory;
  label: "Concept Project" | "Demo Project";
  featured: boolean;
  shortDescription: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  detailScreenshot?: string;
  detailScreenshotAlt?: string;
  mockup: {
    domain: string;
    brandMark: string;
    navLinks: string[];
    heroHeadline: string;
    heroSubline: string;
    primaryButton: string;
    secondaryInfo: string;
    themeAccent: string;
    layout: "photo-website" | "dashboard" | "screenshot";
  };
  goalSummary: string;
  includedFeatures: string[];
  audienceFit: string;
}

export const businessConcepts: BusinessConcept[] = [
  {
    slug: "amrit-zayka",
    name: "Amrit Zayka",
    category: "Restaurants & Cafes",
    label: "Demo Project",
    featured: true,
    shortDescription:
      "Live restaurant demo website featuring a searchable 50+ item menu, direct WhatsApp ordering, and Google Maps directions.",
    liveUrl: "https://amritzayka.vercel.app/",
    image: "/images/concepts/restaurant.jpg",
    imageAlt:
      "Warm restaurant dining cover showcasing the Amrit Zayka demo concept",
    detailScreenshot: "/images/concepts/amrit-zayka.png",
    detailScreenshotAlt:
      "Live screenshot of the Amrit Zayka Punjabi vegetarian restaurant website",
    mockup: {
      domain: "amritzayka.vercel.app",
      brandMark: "Amrit Zayka",
      navLinks: ["Specialties", "Menu", "Visit Us"],
      heroHeadline: "Dil Punjabi. Bhookh Bhi.",
      heroSubline: "Pure vegetarian Punjabi cafe in Bhopal with 50+ dishes.",
      primaryButton: "Explore Menu",
      secondaryInfo: "Ayodhya Bypass, Bhopal · Pure Veg",
      themeAccent: "#F5C928",
      layout: "photo-website",
    },
    goalSummary:
      "A live restaurant demo crafted for a pure-vegetarian Punjabi cafe in Bhopal — pairing inviting food photography with a searchable menu, clear pricing, direct WhatsApp ordering, and Google Maps directions.",
    includedFeatures: [
      "Searchable menu with category filters and clear pricing across 50+ items",
      "Direct WhatsApp and click-to-call actions built for mobile guests",
      "Embedded Google Maps location and one-tap directions",
      "Fast, appetizing hero and signature dish showcase",
    ],
    audienceFit: "Restaurants, cafes, bakeries, and local hospitality venues",
  },
  {
    slug: "cedarwood-clinic",
    name: "Cedarwood Dental & Wellness",
    category: "Clinics & Health",
    label: "Concept Project",
    featured: true,
    shortDescription:
      "Calm, reassuring clinic website with clear treatment guides and effortless appointment requests.",
    image: "/images/concepts/clinic.jpg",
    imageAlt:
      "Calm modern dental and wellness clinic lounge with natural oak wood and soft daylight",
    mockup: {
      domain: "cedarwoodclinic.example",
      brandMark: "Cedarwood Clinic",
      navLinks: ["Treatments", "Doctors", "Contact"],
      heroHeadline: "Gentle care for every visit.",
      heroSubline: "Preventive dentistry and family appointments made simple.",
      primaryButton: "Book Appointment",
      secondaryInfo: "Same-week visits · Friendly front desk",
      themeAccent: "#7CD4B2",
      layout: "photo-website",
    },
    goalSummary:
      "Built around what patients actually check before booking: clean clinic atmosphere, transparent service explanations, approachable practitioner info, and simple appointment scheduling.",
    includedFeatures: [
      "Plain-language treatment pages that build confidence",
      "Doctor and care team introductions",
      "Fast appointment request form for mobile visitors",
      "Clear clinic hours, directions, and emergency contact",
    ],
    audienceFit: "Dental clinics, physiotherapy studios, and private practices",
  },
  {
    slug: "ironline-fitness",
    name: "Ironline Fitness Club",
    category: "Gyms & Fitness",
    label: "Concept Project",
    featured: true,
    shortDescription:
      "High-clarity gym website presenting class timetables, coaching plans, and free trial sign-ups.",
    image: "/images/concepts/gym.jpg",
    imageAlt:
      "Modern strength and conditioning gym studio with kettlebells and warm architectural lighting",
    mockup: {
      domain: "ironlineclub.example",
      brandMark: "IRONLINE",
      navLinks: ["Classes", "Coaching", "Join"],
      heroHeadline: "Train stronger, on your schedule.",
      heroSubline: "Small-group strength classes and personal coaching.",
      primaryButton: "Claim Free Trial",
      secondaryInfo: "Morning & evening sessions · All levels",
      themeAccent: "#B7F36B",
      layout: "photo-website",
    },
    goalSummary:
      "Structured to turn local searches into trial visitors by showing real studio atmosphere, transparent membership tiers, and an instant trial pass sign-up.",
    includedFeatures: [
      "Scannable daily class schedule on mobile",
      "Simple membership comparison without hidden fine print",
      "One-step free trial and coach consultation form",
      "Trainer highlights and facility overview",
    ],
    audienceFit: "Gyms, Pilates studios, martial arts, and personal trainers",
  },
  {
    slug: "tableflow-hub",
    name: "TableFlow Operations Hub",
    category: "Business Tools",
    label: "Concept Project",
    featured: true,
    shortDescription:
      "A clean, everyday operations dashboard keeping customer bookings, requests, and schedules in one place.",
    mockup: {
      domain: "app.tableflow.example",
      brandMark: "TableFlow",
      navLinks: ["Bookings", "Customers", "Team"],
      heroHeadline: "Today's schedule at a glance.",
      heroSubline: "Manage enquiries, confirmations, and daily staff notes.",
      primaryButton: "New Booking",
      secondaryInfo: "Built for non-technical managers & front desks",
      themeAccent: "#B7F36B",
      layout: "dashboard",
    },
    goalSummary:
      "Shows how custom web applications replace messy spreadsheets and scattered chat messages with one calm workspace tailored to your team's daily routine.",
    includedFeatures: [
      "Daily booking and customer request calendar",
      "Automated confirmation and follow-up reminders",
      "Clear status labels so anyone on staff can step in",
      "Works seamlessly on reception tablets and phones",
    ],
    audienceFit: "Service businesses, clinics, hospitality teams, and studios",
  },
  {
    slug: "kestrel-roastery",
    name: "Kestrel Coffee & Bakehouse",
    category: "Local Business",
    label: "Demo Project",
    featured: false,
    shortDescription:
      "Approachable neighborhood shop website built to showcase daily bakes, locations, and wholesale enquiries.",
    image: "/images/concepts/local-shop.jpg",
    imageAlt:
      "Warm neighborhood specialty coffee counter and artisan bakery display in soft daylight",
    mockup: {
      domain: "kestrelbakehouse.example",
      brandMark: "Kestrel",
      navLinks: ["Our Bakes", "Locations", "Catering"],
      heroHeadline: "Freshly roasted, baked every morning.",
      heroSubline: "Neighborhood coffee bar, pastries, and office catering.",
      primaryButton: "Order Catering",
      secondaryInfo: "Open daily from 7:00 AM",
      themeAccent: "#E7BA78",
      layout: "photo-website",
    },
    goalSummary:
      "Gives local specialty shops and bakeries a polished online storefront to showcase signature items, answer visitor questions, and capture catering or bulk orders.",
    includedFeatures: [
      "Highlight reel of daily bakes and seasonal drinks",
      "Storefront hours and quick directions link",
      "Simple catering and bulk order request form",
      "Clean, inviting photography-first presentation",
    ],
    audienceFit: "Local shops, bakeries, salons, and neighborhood services",
  },
];

export function getFeaturedConcepts(): BusinessConcept[] {
  return businessConcepts.filter((item) => item.featured);
}

export function getAllConcepts(): BusinessConcept[] {
  return businessConcepts;
}

export function getConceptBySlug(slug: string): BusinessConcept | undefined {
  return businessConcepts.find((item) => item.slug === slug);
}

export function getConceptCategories(): ("All" | ConceptCategory)[] {
  return [
    "All",
    "Restaurants & Cafes",
    "Clinics & Health",
    "Gyms & Fitness",
    "Local Business",
    "Business Tools",
  ];
}
