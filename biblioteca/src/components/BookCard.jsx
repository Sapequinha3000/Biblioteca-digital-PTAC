import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { COR_POR_GENERO } from "@/data/livros";
import { consultar } from "@/lib/availability";
import { emit } from "@/lib/eventBus";

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { id, title, author, genre, pages, available } = book;
  const [semCapa, setSemCapa] = useState(false);
  const [consulta, setConsulta] = useState("");

  async function handleConsultar() {
    setConsulta("Consultando...");
    const ok = await consultar(book);
    const texto = ok ? "Disponível para empréstimo" : "Indisponível no momento";
    setConsulta(texto);
    emit(`Consulta concluída: ${title} - ${texto}`);
  }

  let rotulo = "Emprestar";
  if (emprestado) rotulo = "Emprestado";
  else if (!available) rotulo = "Indisponível";

  return (
    <Card className="group gap-0 overflow-hidden py-0 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[2/3] overflow-hidden">
        {semCapa ? (
          <div
            className={`flex h-full items-center justify-center text-6xl font-bold text-white ${COR_POR_GENERO[genre]}`}
          >
            {title.charAt(0)}
          </div>
        ) : (
          <img
            src={`/capas/${id}.jpg`}
            alt={title}
            onError={() => setSemCapa(true)}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        )}
      </div>

      <div className="space-y-1 p-4">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-stone-600 dark:text-stone-300">{author}</p>
        <p className="text-xs text-stone-500">
          {genre} · {pages} páginas
        </p>
        {consulta && (
          <p className="text-sm text-emerald-600 dark:text-emerald-400">{consulta}</p>
        )}
        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <Button
            variant="outline"
            size="sm"
            onClick={handleConsultar}
            disabled={consulta === "Consultando..."}
          >
            Consultar disponibilidade
          </Button>
          <Button
            size="sm"
            onClick={() => onEmprestar(book)}
            disabled={!available || emprestado}
          >
            {rotulo}
          </Button>
        </div>
      </div>
    </Card>
  );
}