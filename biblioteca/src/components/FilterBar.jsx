export default function FilterBar({ generos, genero, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {generos.map((g) => (
        <button
          key={g}
          aria-pressed={genero === g}
          onClick={() => onChange(g)}
          className={`rounded-full px-4 py-1.5 text-sm hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
            genero === g
              ? "bg-emerald-600 text-white"
              : "bg-stone-200 dark:bg-neutral-800"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}