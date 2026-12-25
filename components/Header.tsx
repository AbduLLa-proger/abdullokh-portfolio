const navItems = [
  { label: "Портфолио", href: "#projects" },
  { label: "Обо мне", href: "#about" },
  { label: "Опыт", href: "#experience" },
];

export const Header = () => {
  return (
    <header id="top">
      <div className="portfolio-container grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-rule pt-2 sm:min-h-[clamp(3.75rem,6.75vw,5rem)] sm:grid-cols-[1fr_auto_1fr] sm:pt-0">
        <a
          href="#top"
          aria-label="Абдуллох Бойбеков, в начало страницы"
          className="flex h-11 w-fit items-center gap-1 rounded-sm px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
        >
          <span aria-hidden="true" className="pr-0.5 text-[clamp(1.8rem,3.7vw,2.5rem)] leading-none font-extrabold tracking-[-0.14em] italic">
            AB
          </span>
          <span aria-hidden="true" className="mt-[0.55em] size-[0.46rem] rounded-full bg-lavender" />
        </a>

        <nav
          aria-label="Основная навигация"
          className="order-last col-span-2 flex min-h-11 flex-wrap items-center justify-between gap-x-4 text-sm sm:order-0 sm:col-span-1 sm:justify-center sm:gap-x-[clamp(1.25rem,4.35vw,3.75rem)] sm:text-[clamp(0.875rem,1.9vw,1.125rem)]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-sm hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex min-h-9 items-center gap-1.5 justify-self-end rounded-full border border-foreground/75 px-3.5 text-sm whitespace-nowrap hover:border-lavender hover:text-lavender focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lavender sm:px-4 sm:text-[clamp(0.875rem,1.7vw,1.0625rem)]"
        >
          Связаться <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
};
