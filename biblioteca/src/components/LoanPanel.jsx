import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card className="gap-3 p-4">
      <h3 className="font-semibold">Meus empréstimos ({emprestimos.length})</h3>
      {emprestimos.length === 0 && (
        <p className="text-sm">Nenhum livro emprestado.</p>
      )}
      <ul className="space-y-2">
        {emprestimos.map((book) => (
          <li key={book.id} className="flex items-center justify-between text-sm">
            {book.title}
            <Button variant="outline" size="sm" onClick={() => onDevolver(book.id)}>
              Devolver
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}