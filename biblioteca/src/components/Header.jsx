import { useState } from "react";

export default function Header() {
  const [semLogo, setSemLogo] = useState(false);

  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 text-white shadow-lg shadow-black/50">
      <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6">
        <div className="flex items-center gap-4">
          <svg
            viewBox="0 0 24 24"
            className="h-11 w-11 shrink-0 text-amber-300"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          <div>
            <h1 className="font-titulo text-3xl font-bold sm:text-4xl">
              BibliNoiteca
            </h1>
            <p className="mt-1 text-sm text-emerald-100">
              Biblioteca digital · livros para ler à noite
            </p>
          </div>
        </div>

        {!semLogo && (
          <div className="rounded-xl bg-white px-3 py-2 shadow">
            <img
              src="/logo-ifms.png"
              alt="Logo do IFMS"
              onError={() => setSemLogo(true)}
              className="h-30 w-auto sm:h-30"
            />
          </div>
        )}
      </div>
    </header>
  );
}