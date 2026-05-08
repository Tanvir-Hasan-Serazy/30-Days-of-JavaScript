interface MemoizedFunction {
  (...args: any[]): any;
  getCallCount(): number;
}

function memoize(fn: Function): MemoizedFunction {
  const cache = new Map();
  let callCount = 0;

  const memoized = function (...args: any[]) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    callCount++;
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };

  return Object.assign(memoized, {
    getCallCount: () => callCount,
  }) as MemoizedFunction;
}

const sum = (a: number, b: number) => a + b;
const fib = (n: number): number => (n <= 1 ? 1 : fib(n - 1) + fib(n - 2));
const factorial = (n: number): number => (n <= 1 ? 1 : factorial(n - 1) * n);

// Test Case 1: sum function
console.log("=== Test Case 1: sum ===");
const memoizedSum = memoize(sum);
console.log(memoizedSum(2, 2)); // 4, callCount: 1
console.log(memoizedSum(2, 2)); // 4, callCount: 1 (cached)
console.log(memoizedSum.getCallCount()); // 1
console.log(memoizedSum(1, 2)); // 3, callCount: 2
console.log(memoizedSum.getCallCount()); // 2
console.log(memoizedSum(2, 1)); // 3, callCount: 3 (different order!)
console.log(memoizedSum.getCallCount()); // 3
