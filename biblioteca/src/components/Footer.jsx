export default function Footer() {
  return (
    <footer className="border-t border-stone-300 py-6 text-sm dark:border-stone-700">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:justify-between">
        <p>Seg a sex, 8h às 18h</p>
        <nav className="flex gap-4">
          <a href="#catalogo" className="hover:underline focus:underline">
            Catálogo
          </a>
          <a href="#reserva" className="hover:underline focus:underline">
            Reservas
          </a>
        </nav>
        <p>BibliNoiteca · IFMS · 2026</p>
      </div>
    </footer>
  );
}