function createHelloWorld() {
  return function (...args: any[]): string {
    const str = "Hello World";
    return str;
  };
}

const f = createHelloWorld();
console.log(f({}, null, 42));
