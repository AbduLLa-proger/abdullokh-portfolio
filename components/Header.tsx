const navItems = [
  { label: "Обо мне", href: "#about" },
  { label: "Навыки", href: "#skills" },
  { label: "Портфолио", href: "#projects" },
  { label: "Опыт", href: "#experience" },
  { label: "Контакты", href: "#contact" },
];

export const Header = () => {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#" className="text-2xl font-bold">
          <span className="text-violet-400">A</span>B
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          Связаться
        </a>
      </div>
    </header>
  );
};
