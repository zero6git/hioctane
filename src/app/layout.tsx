import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "HiOctane | AI Automation for Marketing Agencies";
const siteDescription =
  "Double your client delivery in 30 days with AI agents, workflow automation, and scalable delivery systems—built for marketing agencies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "AI automation",
    "marketing agency",
    "workflow automation",
    "AI agents",
    "delivery systems",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "HiOctane",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${outfit.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="relative min-h-full overflow-x-hidden bg-[#030712] text-slate-100"
      >
        <div
          className="pointer-events-none fixed inset-0 -z-10 hio-animated-gradient opacity-90"
          aria-hidden
        />
        {children}
      </body>
    </html>
  );
}
