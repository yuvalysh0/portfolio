import Image from "next/image";
import Chip from "./Chip";

const Hero = () => (
  <section
    id="top"
    className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-12 pb-20 md:px-8"
  >
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
      <div className="hidden flex-wrap gap-2.5 sm:flex">
        <Chip color="bg-mint">
          <span className="mr-2 size-2 rounded-full bg-mint-deep" />
          Frontend Developer @ LSports
        </Chip>
        <Chip>5 yrs · Angular · TypeScript</Chip>
      </div>
      <h1 className="font-display text-[44px] leading-[0.98] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[76px]">
        Hi, I&apos;m Yuval. I build{" "}
        <span className="rounded-[18px] border-2 border-ink bg-accent px-3.5 whitespace-nowrap">
          real-time
        </span>{" "}
        interfaces that stay calm under pressure.
      </h1>
      <p className="max-w-[560px] text-lg leading-[1.55] text-ink-soft md:text-xl">
        Frontend developer working on DEFEND, a live risk-management platform.
        I care about clean architecture, fast screens, and UIs people actually
        enjoy using. Off the clock: football, running, and three very loud
        kittens.
      </p>
      <div className="flex flex-wrap gap-3.5">
        <a
          href="#work"
          className="rounded-full border-2 border-ink bg-ink px-7 py-4 text-[17px] font-bold text-white shadow-[4px_4px_0_var(--color-accent)]"
        >
          See my work
        </a>
        <a
          href="#contact"
          className="rounded-full border-2 border-ink bg-white px-7 py-4 text-[17px] font-bold hover:text-grape"
        >
          Say hi
        </a>
      </div>
    </div>

    <div className="relative min-w-[280px] flex-[0_1_420px] p-6">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 left-[30px] rounded-[48%_52%_44%_56%/52%_44%_56%_48%] border-2 border-ink bg-lilac"
      />
      <Image
        src="/assets/images/yuval-hero.jpg"
        alt="Yuval Shalom"
        width={1067}
        height={1600}
        sizes="(min-width: 1024px) 372px, 90vw"
        loading="eager"
        fetchPriority="high"
        className="relative block aspect-[4/5] w-full rounded-[200px_200px_32px_32px] border-2 border-ink object-cover object-[50%_8%]"
      />
      <Chip
        color="bg-accent"
        className="absolute -right-3 bottom-[90px] rotate-6 shadow-[3px_3px_0_var(--color-ink)]"
      >
        Hapoel Tel Aviv ♥
      </Chip>
      <Chip className="absolute bottom-5 left-5 -rotate-3 shadow-[3px_3px_0_var(--color-ink)]">
        10K runner
      </Chip>
    </div>
  </section>
);

export default Hero;
