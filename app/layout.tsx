import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import JsonLd from "./components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#163a52" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.seoDescription,
  applicationName: site.name,
  keywords: [
    "Flavus Capital",
    "real estate Dubai",
    "real estate UAE",
    "buy property Dubai",
    "sell property Dubai",
    "rent out property UAE",
    "off-plan Dubai",
    "resale property UAE",
    "Property Health Check",
    "Dubai real estate agency",
    "Abu Dhabi property",
  ],
  authors: [
    { name: site.name, url: site.url },
    { name: site.creator.name, url: site.creator.url },
  ],
  creator: site.creator.name,
  publisher: site.name,
  category: "Real Estate",
  classification: "Real Estate Agency",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [{ url: "/llms.txt", title: "llms.txt" }],
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    title: `${site.name} — ${site.tagline}`,
    description: site.seoDescription,
    siteName: site.name,
    countryName: "United Arab Emirates",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.seoDescription,
  },
  appleWebApp: {
    capable: true,
    title: site.name,
    statusBarStyle: "default",
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="author" href="/humans.txt" />
        <link rel="describedby" href="/llms.txt" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM index" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM full summary"
        />
      </head>
      <body className={`${syne.variable} ${manrope.variable} antialiased`}>
        <JsonLd />
        <div className="site-grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
