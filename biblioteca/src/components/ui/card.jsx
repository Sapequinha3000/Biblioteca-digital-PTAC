export function Card({ className = "", ...props }) {
  return (
    <div
      className={`flex flex-col rounded-xl border border-stone-300 bg-white shadow-sm dark:border-stone-700 dark:bg-neutral-900 ${className}`}
      {...props}
    />
  );
}