import { Button } from "@/components/ui/button";

export default function Header({ total, escuro, onTema }) {
  return (
    <header className="bg-emerald-600 text-white dark:bg-emerald-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">BibliNoiteca</h1>
          <p className="hidden text-sm sm:inline">
            Biblioteca digital - livros para ler à noite
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-300 px-3 py-1 text-sm font-semibold text-black">
            {`Empréstimos (${total})`}
          </span>
          <Button variant="secondary" size="sm" onClick={onTema}>
            {escuro ? "Tema escuro" : "Tema claro"}
          </Button>
        </div>
      </div>
    </header>
  );
}