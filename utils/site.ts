// Production serves from www; the apex domain redirects to it.
// Keep this in sync with the primary domain in the Vercel project settings.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.yuvalshalom.com"
).replace(/\/$/, "");

export const siteName = "Yuval Shalom";
export const siteTitle = "Yuval Shalom - Frontend Developer | Angular & React";
export const siteDescription =
  "Frontend developer at LSports building real-time, data-heavy interfaces. 5 years of Angular, React and Next.js, from risk-management platforms to sports data.";
export const twitterHandle = "@yuvalysh0";

// Generated from app/opengraph-image.jpg; child routes that define their own
// openGraph/twitter metadata must reference it explicitly.
export const socialImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Yuval Shalom, frontend developer at LSports building real-time interfaces with Angular, React and Next.js",
};
