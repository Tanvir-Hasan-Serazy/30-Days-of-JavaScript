function createCounter(n: number): () => number {
  let count = n;
  return () => count++;
}

const counter = createCounter(10);

console.log(counter());
console.log(counter());
console.log(counter());
