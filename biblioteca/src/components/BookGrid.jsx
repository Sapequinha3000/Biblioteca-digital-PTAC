import BookCard from "./BookCard";

export default function BookGrid({ books, emprestimos, onEmprestar }) {
  if (books.length == 0) {
    return <p className="py-8 text-center">Nenhum livro encontrado.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((e) => e.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  );
}