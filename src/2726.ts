class Calculator {
  constructor(private value: number) {}

  add = (value: number) => ((this.value += value), this);

  subtract = (value: number) => ((this.value -= value), this);

  multiply = (value: number) => ((this.value *= value), this);

  power = (value: number) => ((this.value **= value), this);

  divide(value: number) {
    if (!value) throw Error("Division by zero is not allowed");
    return ((this.value /= value), this);
  }

  getResult = () => this.value;
}
