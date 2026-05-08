type MultiDimensionalArray = (number | MultiDimensionalArray)[];

let flat = function (
  arr: MultiDimensionalArray,
  n: number,
): MultiDimensionalArray {
  const res: any = [];

  function helper(arr: any, depth: number) {
    for (const val of arr) {
      if (typeof val === "object" && depth < n) {
        helper(val, depth + 1);
      } else {
        res.push(val);
      }
    }
    return res;
  }
  return helper(arr, 0);
};

// var flat = function (
//   arr: MultiDimensionalArray,
//   n: number,
// ): MultiDimensionalArray {
//   if (n === 0) return arr;
//   const res: MultiDimensionalArray = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (Array.isArray(arr[i]) && n > 0) {
//       res.push(...flat(arr[i] as MultiDimensionalArray, n - 1));
//     } else {
//       res.push(arr[i]);
//     }
//   }
//   return res;
// };
