type Fn = (accum: number, curr: number) => number;

function reduce(nums: number[], fn: Fn, init: number) {
  let res = init;
  for (let index = 0; index < nums.length; index++) {
    res = fn(res, nums[index]);
  }
  return res;
}

const nums = [1, 2, 3, 4];
let fn = function sum(accum: number, curr: number) {
  return accum + curr;
};
const init = 0;

console.log(reduce(nums, fn, init));
