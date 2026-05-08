type F = (x: number) => number;

function compose(functions: F[]): F {
  if (functions.length === 0) {
    return function (x) {
      return x;
    };
  }

  return functions.reduceRight((prevFn, nextFn): F => {
    return function (x: number) {
      return nextFn(prevFn(x));
    };
  });
}

const fn = compose([(x) => 10 * x, (x) => 10 * x, (x) => 10 * x]);

console.log(fn(1));
