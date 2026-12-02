import { useState } from "react";
import { livros } from "./data/livros";
import Header from "./components/Header";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";

export default function App() {
  const [busca, setBusca] = useState("");
  const [genero, setGenero] = useState("Todos");
  const [somenteDisponiveis, setSomenteDisponiveis] = useState(false);

  const generos = ["Todos", ...new Set(livros.map((l) => l.genre))];

  const livrosFiltrados = livros.filter((livro) => {
    const texto = busca.toLowerCase();
    const bateBusca =
      livro.title.toLowerCase().includes(texto) ||
      livro.author.toLowerCase().includes(texto);
    const bateGenero = genero === "Todos" || livro.genre === genero;
    const bateDisponivel = !somenteDisponiveis || livro.available;

    return bateBusca && bateGenero && bateDisponivel;
  });

  return (
    <div className="flex min-h-screen flex-col bg-black text-stone-100">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8">
        <h2 className="font-titulo text-2xl text-emerald-400">Catálogo</h2>

        <div className="space-y-4 rounded-2xl border border-white/10 bg-neutral-900 p-4">
          <input
            type="text"
            placeholder="🔎 Buscar por título ou autor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black px-4 py-2.5 text-stone-100 placeholder-stone-500 outline-none focus:border-emerald-500"
          />

          <div className="flex flex-wrap items-center gap-2">
            {generos.map((g) => (
              <button
                key={g}
                onClick={() => setGenero(g)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  genero === g
                    ? "bg-emerald-600 text-white shadow"
                    : "border border-white/10 bg-neutral-800 text-stone-300 hover:bg-neutral-700"
                }`}
              >
                {g}
              </button>
            ))}

            <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-stone-300">
              <input
                type="checkbox"
                checked={somenteDisponiveis}
                onChange={(e) => setSomenteDisponiveis(e.target.checked)}
                className="h-4 w-4 accent-emerald-500"
              />
              Somente disponíveis
            </label>
          </div>
        </div>

        <p className="text-sm text-stone-400">
          {livrosFiltrados.length} livro(s) encontrado(s)
        </p>

        {livrosFiltrados.length > 0 ? (
          <BookGrid livros={livrosFiltrados} />
        ) : (
          <p className="py-12 text-center text-stone-500">
            Nenhum livro encontrado.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}