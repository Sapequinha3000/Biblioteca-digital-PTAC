const ouvintes = new Set();

export function subscribe(fn) {
  ouvintes.add(fn);
  return () => ouvintes.delete(fn);
}

export function emit(texto) {
  ouvintes.forEach((fn) => fn(texto));
}