function map(arr: number[], fn: (n: number, i: number) => number) {
  let transformedArr = [];
  for (let index = 0; index < arr.length; index++) {
    transformedArr[index] = fn(arr[index], index);
  }
  return transformedArr;
}

// Array push method

// function map(arr: number[], fn: (n: number, i: number) => number) {
//   let transformedArr = [];
//   for (let index = 0; index < arr.length; index++) {
//     // const element = arr[index];
//     transformedArr.push(fn(arr[index], index));
//   }
//   return transformedArr;
// }

// let fn = function plusone(n: number, ) {
//   return n + 1;
// };
let fn = function plusI(n: number, i: number) {
  return n + i;
};
// let fn = function constant() {
//   return 42;
// };

const array = [1, 2, 3];
const newArray = map(array, fn);

console.log(newArray);
