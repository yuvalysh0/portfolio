import AboutMe from "./components/AboutMe";
import AtAGlance from "./components/AtAGlance";
import Contact from "./components/Contact";
import CurrentRole from "./components/CurrentRole";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/layout/Footer";
import NavBar from "./components/layout/NavBar";
import type { Metadata } from "next";
import { siteDescription, siteName, siteUrl } from "../utils/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: siteName,
    jobTitle: "Frontend Developer",
    description: siteDescription,
    url: siteUrl,
    image: `${siteUrl}/assets/images/yuval-hero.jpg`,
    sameAs: [
      "https://www.linkedin.com/in/yuvalshalom/",
      "https://x.com/yuvalysh0",
      "https://github.com/yuvalysh0",
    ],
    knowsAbout: [
      "Frontend Development",
      "Angular",
      "React",
      "TypeScript",
      "JavaScript",
      "NgRx",
      "RxJS",
      "Nx Monorepo",
      "Frontend Architecture",
      "Real-time Data Applications",
      "Sports Data Visualization",
      "Web Development",
    ],
    worksFor: {
      "@type": "Organization",
      name: "LSports",
    },
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <div className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NavBar />
      <main>
        <Hero />
        <AtAGlance />
        <CurrentRole />
        <Projects />
        <Experience />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
