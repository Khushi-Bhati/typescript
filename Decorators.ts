function classLoger(constructor: Function) {
  console.log(constructor.name);
}

@classLoger
class customMaths {
  value: number;
  value2: number;

  constructor(x: number, y: number) {
    this.value = x;
    this.value2 = y;
  }
}
