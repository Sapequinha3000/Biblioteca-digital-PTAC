const variantes = {
  default: "bg-emerald-600 text-white hover:bg-emerald-700",
  outline: "border border-stone-400 bg-transparent hover:bg-stone-200 dark:hover:bg-neutral-800",
  secondary: "bg-white text-emerald-800 hover:bg-stone-100",
};
const tamanhos = {
  default: "px-4 py-2 text-sm",
  sm: "px-3 py-1.5 text-xs",
};

export function Button({ variant = "default", size = "default", className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantes[variant]} ${tamanhos[size]} ${className}`}
      {...props}
    />
  );
}