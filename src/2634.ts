type Fn = (n: number, i: number) => any;

function filter(arr: number[], fn: Fn) {
  let transformedArray = [];
  for (let index = 0; index < arr.length; index++) {
    const value = arr[index];

    if (fn(value, index)) {
      // Cannot use index method here. array.push is the ultimate way

      transformedArray.push(value);
    }
  }
  return transformedArray;
}

const arr = [0, 10, 20, 30];

let func = function greaterThan10(n: number): boolean {
  return n > 10;
};

const newArray = filter(arr, func);
console.log(newArray);
