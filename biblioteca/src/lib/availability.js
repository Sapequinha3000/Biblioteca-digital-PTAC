export function consultar(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 800);
  });
}

export function mostrarOrdem() {
  setTimeout(() => console.log("macrotask"), 0);
  Promise.resolve().then(() => console.log("microtask"));
  console.log("sincrono");
}