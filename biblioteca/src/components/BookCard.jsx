import { COR_POR_GENERO } from "../data/livros";

export default function BookCard({ livro }) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      <div
        className={`flex h-32 items-center justify-center text-5xl font-bold text-white ${COR_POR_GENERO[livro.genre]}`}
      >
        {livro.title.charAt(0)}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="font-semibold">{livro.title}</h3>
        <p className="text-sm text-stone-600">{livro.author}</p>
        <p className="text-xs text-stone-500">
          {livro.genre} · {livro.pages} páginas
        </p>
      </div>
    </article>
  );
}