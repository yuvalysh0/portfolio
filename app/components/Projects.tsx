import Image from "next/image";
import { featuredProject, workItems } from "@/utils/work";
import Chip from "./Chip";
import SectionHeading from "./SectionHeading";
import AnimatedSection from "./layout/AnimatedSection";

const linkCardHover =
  "transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_var(--color-ink)]";

const Projects = () => (
  <section id="work" className="border-y-2 border-ink bg-white">
    <AnimatedSection className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pt-24 pb-28 md:px-8">
      <SectionHeading eyebrow="02 — Selected work" title="Things I've built" />

      <a
        href={featuredProject.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`panel flex flex-wrap items-center gap-8 bg-blush p-6 md:p-8 ${linkCardHover}`}
      >
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <Chip className="self-start">{featuredProject.badge}</Chip>
          <h3 className="font-display text-4xl leading-[1.05] font-extrabold md:text-[40px]">
            {featuredProject.title}
          </h3>
          <p className="text-lg leading-[1.55] text-ink-soft">
            {featuredProject.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {featuredProject.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </div>
          <span className="text-[17px] font-bold">{featuredProject.cta}</span>
        </div>
        <Image
          src={featuredProject.image.src}
          alt={featuredProject.image.alt}
          width={1708}
          height={1267}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="aspect-[4/3] w-full min-w-0 flex-[1_1_440px] rotate-[1.5deg] rounded-[20px] border-2 border-ink object-cover"
        />
      </a>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        {workItems.map(({ eyebrow, title, description, tags, href, cta, color }) => {
          const content = (
            <>
              <span className="eyebrow text-ink-soft">{eyebrow}</span>
              <h3 className="font-display text-[26px] leading-[1.1] font-extrabold">
                {title}
              </h3>
              <p className="leading-[1.55]">{description}</p>
              {tags && (
                <div className="mt-auto flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
              )}
              {cta && <span className="mt-auto font-bold">{cta}</span>}
            </>
          );
          const className = `panel flex flex-col gap-3.5 p-7 ${color}`;

          return href ? (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${className} ${linkCardHover}`}
            >
              {content}
            </a>
          ) : (
            <div key={title} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </AnimatedSection>
  </section>
);

export default Projects;
