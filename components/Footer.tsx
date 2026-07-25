export const Footer = () => {
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Абдуллох Бойбеков. Все права защищены.</p>

        <a
          href="#"
          className="transition hover:text-white"
          aria-label="Вернуться наверх"
        >
          Наверх ↑
        </a>
      </div>
    </footer>
  );
};
