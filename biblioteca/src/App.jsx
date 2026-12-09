import { useState } from "react";
import { livros, generos } from "@/data/livros";
import { emit } from "@/lib/eventBus";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";

export default function App() {
  const [busca, setBusca] = useState("");
  const [genero, setGenero] = useState("Todos");
  const [somenteDisponiveis, setSomenteDisponiveis] = useState(false);
  const [emprestimos, setEmprestimos] = useState([]);
  const [escuro, setEscuro] = useState(true);
  const [painelAberto, setPainelAberto] = useState(true);

  const visiveis = livros.filter((livro) => {
    const texto = busca.toLowerCase();
    const bateBusca =
      livro.title.toLowerCase().includes(texto) ||
      livro.author.toLowerCase().includes(texto);
    const bateGenero = genero === "Todos" || livro.genre === genero;
    const bateDisponivel = !somenteDisponiveis || livro.available;
    return bateBusca && bateGenero && bateDisponivel;
  });

  function filtrar(g) {
    if (g === genero) return;
    setGenero(g);
    emit(`Filtro aplicado: ${g}`);
  }

  function emprestar(livro) {
    if (!livro.available || emprestimos.some((e) => e.id === livro.id)) return;
    setEmprestimos((antes) => [...antes, livro]);
    emit(`Livro emprestado: ${livro.title}`);
  }

  function devolver(id) {
    const book = emprestimos.find((e) => e.id === id);
    setEmprestimos((antes) => antes.filter((e) => e.id !== id));
    emit(`Livro devolvido: ${book.title}`);
  }

  return (
    <div className={escuro ? "dark" : ""}>
      <div className="flex min-h-screen flex-col bg-stone-100 text-stone-900 dark:bg-black dark:text-stone-100">
        <Header
          total={emprestimos.length}
          escuro={escuro}
          onTema={() => setEscuro(!escuro)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8">
          <h2
            id="catalogo"
            className="text-2xl font-bold text-emerald-700 dark:text-emerald-400"
          >
            Catálogo
          </h2>

          <input
            type="text"
            aria-label="Buscar por título ou autor"
            placeholder="Busque pelos títulos ou autores..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-stone-700 dark:bg-neutral-900"
          />

          <div className="flex flex-wrap items-center gap-2">
            <FilterBar generos={generos} genero={genero} onChange={filtrar} />
            <label className="ml-auto flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={somenteDisponiveis}
                onChange={(e) => setSomenteDisponiveis(e.target.checked)}
              />
              Somente disponíveis
            </label>
          </div>

          <p className="text-sm">{visiveis.length} livro(s) encontrado(s)</p>

          <BookGrid books={visiveis} emprestimos={emprestimos} onEmprestar={emprestar} />

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPainelAberto(!painelAberto)}
              >
                {painelAberto ? "Ocultar atividade" : "Mostrar atividade"}
              </Button>
              {painelAberto && <ActivityPanel />}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}