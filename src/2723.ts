type P = Promise<number>;

async function addTwoPromises(promise1: P, promise2: P): P {
  const [value1, value2] = await Promise.all([promise1, promise2]);
  return value1 + value2;
}

let promise1 = new Promise<number>((resolve) =>
  setTimeout(() => resolve(2), 20),
);
let promise2 = new Promise<number>((resolve) =>
  setTimeout(() => resolve(5), 60),
);
// addTwoPromises(Promise.resolve(2), Promise.resolve(2)).then(console.log); // 4
addTwoPromises(promise1, promise2).then(console.log);
