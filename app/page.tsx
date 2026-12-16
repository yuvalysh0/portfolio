import AboutMe from "./components/AboutMe";
import AtAGlance from "./components/AtAGlance";
import Contact from "./components/Contact";
import CurrentRole from "./components/CurrentRole";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/layout/Footer";
import NavBar from "./components/layout/NavBar";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yuval Shalom",
    jobTitle: "Frontend Developer",
    description:
      "Frontend Developer with 5 years of experience building real-time risk-management platforms, sports data dashboards, and web applications.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://yuvalshalom.com",
    image: `${
      process.env.NEXT_PUBLIC_SITE_URL || "https://yuvalshalom.com"
    }/assets/images/profile-picture.jpg`,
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
