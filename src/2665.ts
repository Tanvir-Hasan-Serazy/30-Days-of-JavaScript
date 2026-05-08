type Counter = {
  increment: () => number;
  decrement: () => number;
  reset: () => number;
};

function createCounter(init: number): Counter {
  let count = init;
  return {
    increment: () => {
      //Tried two different approach
      count = count + 1;
      return count;
    },

    decrement: () => --count,

    reset: () => {
      return (count = init);
    },
  };
}

const counter = createCounter(5);

console.log(counter.increment());
console.log(counter.reset());
console.log(counter.decrement());
