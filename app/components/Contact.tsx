import { FaEnvelope } from "react-icons/fa";
import { contactEmail, socialItems } from "@/utils/socialItems";
import AnimatedSection from "./layout/AnimatedSection";

const Contact = () => (
  <section id="contact" className="mx-auto max-w-[1200px] px-6 md:px-8">
    <AnimatedSection className="panel flex flex-wrap items-center justify-between gap-8 bg-accent px-6 py-12 md:px-10 md:py-14">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
        <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.02em] md:text-[56px]">
          Let&apos;s build something nice.
        </h2>
        <p className="text-lg leading-normal md:text-[19px]">
          Hiring for frontend, or just want to talk Angular, state management or
          football? My inbox is open.
        </p>
      </div>
      <div className="flex flex-[0_1_340px] flex-col gap-3">
        <a
          href={`mailto:${contactEmail}`}
          className="flex items-center justify-center gap-2.5 rounded-full bg-ink p-4.5 text-lg font-bold text-white"
        >
          <FaEnvelope aria-hidden="true" className="size-5" />
          Email me
        </a>
        <div className="flex gap-2.5">
          {socialItems.map(({ label, link }) => (
            <a
              key={label}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full border-2 border-ink bg-white p-3.5 text-center font-bold hover:text-grape"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </AnimatedSection>
  </section>
);

export default Contact;
