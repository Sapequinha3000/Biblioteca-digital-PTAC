import { useState } from "react";
import { COR_POR_GENERO } from "../data/livros";

export default function BookCard({ livro }) {
  const [erroImagem, setErroImagem] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-amber-300/10">
      <div className="relative aspect-[2/3] overflow-hidden">
        {!erroImagem ? (
          <img
            src={`/capas/${livro.id}.jpg`}
            alt={`Capa do livro ${livro.title}`}
            onError={() => setErroImagem(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center font-titulo text-7xl font-bold text-white/90 ${COR_POR_GENERO[livro.genre]}`}
          >
            {livro.title.trim().charAt(0)}
          </div>
        )}

        <span
          className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur ${
            livro.available
              ? "bg-emerald-500/90 text-white"
              : "bg-red-600/90 text-white"
          }`}
        >
          {livro.available ? "Disponível" : "Indisponível"}
        </span>
      </div>

      <div className="space-y-1 p-4">
        <h3 className="font-titulo text-lg leading-snug text-amber-50">
          {livro.title.trim()}
        </h3>
        <p className="text-sm text-slate-300">{livro.author}</p>
        <p className="text-xs text-slate-400">
          {livro.genre} · {livro.pages} páginas
        </p>
      </div>
    </article>
  );
}