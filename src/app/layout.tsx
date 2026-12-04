import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Weblivo Studio — Websites & Digital Tools for Growing Businesses",
    template: "%s | Weblivo Studio",
  },
  description:
    "Weblivo Studio builds modern websites, custom business web applications, and practical AI automation that help businesses earn trust, attract customers, and grow online.",
  keywords: [
    "Weblivo Studio",
    "business website design",
    "small business websites",
    "restaurant website design",
    "clinic website design",
    "custom business web apps",
    "AI business automation",
  ],
  authors: [{ name: "Surya Tomar — Weblivo Studio" }],
  creator: "Weblivo Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Weblivo Studio — Your Business Deserves a Better Website",
    description:
      "We build modern websites, custom business tools, and practical AI solutions that help businesses earn trust, attract customers, and grow online.",
    siteName: "Weblivo Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weblivo Studio — Your Business Deserves a Better Website",
    description:
      "Modern websites, custom business web applications, and practical AI solutions for growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#101210",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#101210] text-[#F4F4EF] font-sans flex flex-col"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#B7F36B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101210]"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
