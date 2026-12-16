interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

const SectionHeading = ({ eyebrow, title }: SectionHeadingProps) => (
  <div className="flex flex-col gap-2.5">
    <span className="eyebrow text-ink-muted">{eyebrow}</span>
    <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.02em] md:text-[52px]">
      {title}
    </h2>
  </div>
);

export default SectionHeading;
