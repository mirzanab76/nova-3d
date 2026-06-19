const columns: ReadonlyArray<{ title: string; links: ReadonlyArray<string> }> = [
  { title: "Perusahaan", links: ["About", "Karier", "Berita", "Kontak"] },
  { title: "Teknologi", links: ["Fusi", "Orbital", "Grid", "R&D"] },
  { title: "Sumber Daya", links: ["Dokumentasi", "Riset", "Blog", "Press kit"] },
];

const socials: ReadonlyArray<string> = ["Twitter", "LinkedIn", "YouTube", "GitHub"];

const Footer = (): JSX.Element => {
  return (
    <footer className="relative border-t border-white/10 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl font-bold tracking-[0.2em]">
              NOVA<span className="text-cyan-300">.</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/55">
              Energi fusi & sistem aerospace untuk masa depan umat manusia.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <div className="text-sm font-semibold text-white">{column.title}</div>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/55 transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} NOVA Systems. All rights reserved.
          </p>
          <ul className="flex gap-5">
            {socials.map((social) => (
              <li key={social}>
                <a href="#" className="text-sm text-white/60 transition hover:text-white">
                  {social}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
