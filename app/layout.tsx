import "./globals.css";
import { bricolage, dmSans, jetbrainsMono } from "../utils/fonts";
import BackToTop from "./components/BackToTop";
import EasterEggs from "./components/EasterEggs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://yuvalshalom.com"
  ),
  title: {
    default: "Yuval Shalom - Frontend Developer",
    template: "%s | Yuval Shalom",
  },
  description:
    "Frontend Developer with 5 years of experience building sports data dashboards, payment systems, and web applications. Specialized in Angular, NgRx, React, and real-time data applications.",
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
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://yuvalshalom.com",
    title: "Yuval Shalom - Frontend Developer",
    description:
      "Frontend Developer specializing in Angular, React, and sports data visualization. Building high-performance web applications with modern technologies.",
    siteName: "Yuval Shalom Portfolio",
    images: [
      {
        url: "/assets/images/profile-picture.jpg",
        width: 1200,
        height: 630,
        alt: "Yuval Shalom - Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuval Shalom - Frontend Developer",
    description:
      "Frontend Developer specializing in Angular, React, and sports data visualization.",
    images: ["/assets/images/profile-picture.jpg"],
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
