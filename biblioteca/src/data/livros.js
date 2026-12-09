export const livros = [

  { id: 1, title: "Dom Casmurro", author: "Machado de Assis", genre: "Romance", pages: 256, available: true },
  { id: 2, title: "Memórias Póstumas de Brás Cubas", author: "Machado de Assis", genre: "Romance", pages: 240, available: true },
  { id: 3, title: "O Cortiço", author: "Aluísio Azevedo", genre: "Romance", pages: 288, available: true },
  { id: 4, title: "Orgulho e Preconceito", author: "Jane Austen", genre: "Romance", pages: 424, available: false },
  { id: 5, title: "É Assim que Acaba", author: "Colleen Hoover", genre: "Romance", pages: 368, available: true },
  { id: 26, title: "Capitães da Areia", author: "Jorge Amado", genre: "Romance", pages: 280, available: true },
  { id: 27, title: "A Hora da Estrela", author: "Clarice Lispector", genre: "Romance", pages: 88, available: true },
  { id: 28, title: "Jane Eyre", author: "Charlotte Brontë", genre: "Romance", pages: 532, available: false },

  { id: 6, title: "Frankenstein", author: "Mary Shelley", genre: "Ficção Científica", pages: 280, available: false },
  { id: 7, title: "A Guerra dos Mundos", author: "H. G. Wells", genre: "Ficção Científica", pages: 240, available: true },
  { id: 8, title: "1984", author: "George Orwell", genre: "Ficção Científica", pages: 416, available: true },
  { id: 9, title: "Duna", author: "Frank Herbert", genre: "Ficção Científica", pages: 680, available: false },
  { id: 10, title: "Fundação", author: "Isaac Asimov", genre: "Ficção Científica", pages: 240, available: true },
  { id: 29, title: "Admirável Mundo Novo", author: "Aldous Huxley", genre: "Ficção Científica", pages: 312, available: true },
  { id: 30, title: "Fahrenheit 451", author: "Ray Bradbury", genre: "Ficção Científica", pages: 216, available: true },
  { id: 31, title: "Neuromancer", author: "William Gibson", genre: "Ficção Científica", pages: 320, available: false },

  { id: 11, title: "Alice no País das Maravilhas", author: "Lewis Carroll", genre: "Fantasia", pages: 200, available: false },
  { id: 12, title: "Peter Pan", author: "J. M. Barrie", genre: "Fantasia", pages: 190, available: true },
  { id: 13, title: "O Hobbit", author: "J.R.R. Tolkien", genre: "Fantasia", pages: 336, available: false },
  { id: 14, title: "O Nome do Vento", author: "Patrick Rothfuss", genre: "Fantasia", pages: 656, available: true },
  { id: 15, title: "A Guerra dos Tronos", author: "George R.R. Martin", genre: "Fantasia", pages: 592, available: true },
  { id: 32, title: "Harry Potter e a Pedra Filosofal", author: "J.K. Rowling", genre: "Fantasia", pages: 264, available: true },
  { id: 33, title: "O Leão, a Feiticeira e o Guarda-Roupa", author: "C.S. Lewis", genre: "Fantasia", pages: 208, available: true },
  { id: 34, title: "Percy Jackson e o Ladrão de Raios", author: "Rick Riordan", genre: "Fantasia", pages: 400, available: false },

  { id: 16, title: "Dias Perfeitos", author: "Raphael Montes", genre: "Suspense", pages: 280, available: true },
  { id: 17, title: "A Paciente Silenciosa", author: "Alex Michaelides", genre: "Suspense", pages: 364, available: false },
  { id: 18, title: "Garota Exemplar", author: "Gillian Flynn", genre: "Suspense", pages: 448, available: true },
  { id: 19, title: "A Garota no Trem", author: "Paula Hawkins", genre: "Suspense", pages: 378, available: false },
  { id: 20, title: "Os Homens que Não Amavam as Mulheres", author: "Stieg Larsson", genre: "Suspense", pages: 528, available: true },
  { id: 35, title: "O Código Da Vinci", author: "Dan Brown", genre: "Suspense", pages: 480, available: true },
  { id: 36, title: "Jantar Secreto", author: "Raphael Montes", genre: "Suspense", pages: 368, available: false },
  { id: 37, title: "Verity", author: "Colleen Hoover", genre: "Suspense", pages: 320, available: true },

  { id: 21, title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", genre: "Infantil", pages: 96, available: true },
  { id: 22, title: "O Menino Maluquinho", author: "Ziraldo", genre: "Infantil", pages: 80, available: true },
  { id: 23, title: "Diário de Um Banana", author: "Jeff Kinney", genre: "Infantil", pages: 224, available: true },
  { id: 24, title: "O Grúfalo", author: "Julia Donaldson", genre: "Infantil", pages: 32, available: false },
  { id: 25, title: "Matilda", author: "Roald Dahl", genre: "Infantil", pages: 240, available: true },
  { id: 38, title: "Reinações de Narizinho", author: "Monteiro Lobato", genre: "Infantil", pages: 328, available: true },
  { id: 39, title: "A Bolsa Amarela", author: "Lygia Bojunga", genre: "Infantil", pages: 136, available: false },
  { id: 40, title: "O Meu Pé de Laranja Lima", author: "José Mauro de Vasconcelos", genre: "Infantil", pages: 192, available: false },
];

export const COR_POR_GENERO = {
  Romance: "bg-rose-600",
  "Ficção Científica": "bg-sky-700",
  Fantasia: "bg-violet-600",
  Suspense: "bg-amber-600",
  Infantil: "bg-emerald-600",
};

export const generos = ["Todos", "Romance", "Ficção Científica", "Fantasia", "Suspense", "Infantil"];
