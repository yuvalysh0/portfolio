const Footer = () => (
  <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-7 pt-8 pb-16 text-sm text-ink-muted md:px-9">
    <span>© {new Date().getFullYear()} Yuval Shalom</span>
    <span className="eyebrow">Built with Next.js · fuelled by coffee</span>
  </footer>
);

export default Footer;
