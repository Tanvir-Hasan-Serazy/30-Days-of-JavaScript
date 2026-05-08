interface ArrayWrapper {
  nums: number[];
}

class ArrayWrapper {
  constructor(nums: number[]) {
    this.nums = nums;
  }

  valueOf(): number {
    return [...this.nums].reduce((num1, num2) => num1 + num2, 0);
  }

  toString(): string {
    return `[${this.nums.join(",")}]`;
  }
}
