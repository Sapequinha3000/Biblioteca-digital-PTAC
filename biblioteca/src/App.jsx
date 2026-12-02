import { livros } from "./data/livros";
import Header from "./components/Header";
import BookGrid from "./components/BookGrid";
import Footer from "./components/Footer";
import BookCard from "./components/BookCard";

export default function App() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <Header />
      <main className="mx-auto max-w-6xl space-y-4 px-4 py-8">
        <h2 className="text-xl font-semibold">Catálogo</h2>
        <BookGrid livros={livros} />
      </main>
      <Footer />
    </div>
  );
}