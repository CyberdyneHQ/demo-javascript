const x = 1;
let y = { a: 1, b: 2, c: 3 };

function add(a, b) {
  return a + b;
}

const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(function (n) {
  return n % 2 == 0;
});

const greet = (name) => {
  console.log("hello " + name);
};

class Sample {
  constructor(name, count) {
    this.name = name;
    this.count = count;
  }
  describe() {
    return `${this.name} has ${this.count} items`;
  }
}

module.exports = { add, greet, Sample, evens };

function mul(a, b) {
  return a * b;
}
