import "./globals.css";
import { bricolage, dmSans, jetbrainsMono } from "../utils/fonts";
import BackToTop from "./components/BackToTop";
import EasterEggs from "./components/EasterEggs";
import type { Metadata, Viewport } from "next";
import {
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  twitterHandle,
} from "../utils/site";

export const viewport: Viewport = {
  themeColor: "#fff5f8",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "Frontend Developer",
    "Angular Developer",
    "React Developer",
    "TypeScript",
    "JavaScript",
    "Web Development",
    "Sports Data Visualization",
  ],
  authors: [{ name: "Yuval Shalom" }],
  creator: "Yuval Shalom",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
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
      data-theme="portfolio-light"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="bg-paper font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        <BackToTop />
        <EasterEggs />
        {children}
      </body>
    </html>
  );
}
