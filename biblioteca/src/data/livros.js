
export const livros = [
  
  { id: 1, title: "Dom Casmurro", author: "Machado de Assis", genre: "Romance", pages: 256, available: true },
  { id: 2, title: "Memórias Póstumas de Brás Cubas", author: "Machado de Assis", genre: "Romance", pages: 240, available: true },
  { id: 3, title: "O Cortiço", author: "Aluísio Azevedo", genre: "Romance", pages: 288, available: true },
  { id: 4, title: "Orgulho e Preconceito", author: "Jane Austen", genre: "Romance", pages: 424, available: false },
  { id: 5, title: "É Assim que Acaba", author: "Colleen Hoover", genre: "Romance", pages: 368, available: true },

  { id: 6, title: "Frankenstein", author: "Mary Shelley", genre: "Ficção Científica", pages: 280, available: false },
  { id: 7, title: "A Guerra dos Mundos", author: "H. G. Wells", genre: "Ficção Científica", pages: 240, available: true },
  { id: 8, title: "1984", author: "George Orwell", genre: "Ficção Científica", pages: 416, available: true },
  { id: 9, title: "Duna", author: "Frank Herbert", genre: "Ficção Científica", pages: 680, available: false },
  { id: 10, title: "Fundação", author: "Isaac Asimov", genre: "Ficção Científica", pages: 240, available: true },

  
  { id: 11, title: "Alice no País das Maravilhas", author: "Lewis Carroll", genre: "Fantasia", pages: 200, available: false },
  { id: 12, title: "Peter Pan", author: "J. M. Barrie", genre: "Fantasia", pages: 190, available: true },
  { id: 13, title: "O Hobbit", author: "J.R.R. Tolkien", genre: "Fantasia", pages: 336, available: false },
  { id: 14, title: "O Nome do Vento", author: "Patrick Rothfuss", genre: "Fantasia", pages: 656, available: true },
  { id: 15, title: "A Guerra dos Tronos", author: "George R.R. Martin", genre: "Fantasia", pages: 592, available: true },

  
  { id: 16, title: "Dias Perfeitos", author: "Raphael Montes", genre: "Suspense", pages: 280, available: true },
  { id: 17, title: "A Paciente Silenciosa", author: "Alex Michaelides", genre: "Suspense", pages: 364, available: true },
  { id: 18, title: "Garota Exemplar", author: "Gillian Flynn", genre: "Suspense", pages: 448, available: true },
  { id: 19, title: "A Garota no Trem", author: "Paula Hawkins", genre: "Suspense", pages: 378, available: false },
  { id: 20, title: "Os Homens que Não Amavam as Mulheres", author: "Stieg Larsson", genre: "Suspense", pages: 528, available: true },


  { id: 21, title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", genre: "Infantil", pages: 96, available: true },
  { id: 22, title: "O Menino Maluquinho", author: "Ziraldo", genre: "Infantil", pages: 80, available: true },
  { id: 23, title: "Diário de Um Banana", author: "Jeff Kinney", genre: "Infantil", pages: 224, available: true },
  { id: 24, title: "O Grúfalo", author: "Julia Donaldson", genre: "Infantil", pages: 32, available: false },
  { id: 25, title: "Matilda", author: "Roald Dahl", genre: "Infantil", pages: 240, available: true },   
];

export const COR_POR_GENERO = {
  Romance: "bg-rose-600",
  "Ficção Científica": "bg-sky-700",
  Fantasia: "bg-violet-600",
  Suspense: "bg-amber-600",
  Infantil: "bg-emerald-600",
};

export const generos = ["Todos", "Romance", "Ficção Científica", "Fantasia", "Suspense", "Infantil"];