const links: ReadonlyArray<{ label: string; href: string }> = [
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#services" },
  { label: "Technology", href: "#showcase" },
  { label: "Milestones", href: "#timeline" },
];

const Navbar = (): JSX.Element => {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-4">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full glass px-6 py-3">
        <a href="#hero" className="font-display text-xl font-bold tracking-[0.2em]">
          NOVA<span className="text-cyan-300">.</span>
        </a>
        <ul className="hidden gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/70 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#cta"
          className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-[#05010f] transition hover:bg-cyan-300 glow"
        >
          Get started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
