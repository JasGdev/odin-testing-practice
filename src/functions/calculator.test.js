test("adding", () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test("adding negative values", () => {
  expect(calculator.add(3, -2)).toBe(1);
});

test("adding 0", () => {
  expect(calculator.add(0, 0)).toBe(0);
});

test("subtracting", () => {
  expect(calculator.subtract(1, 2)).toBe(-1);
});

test("divide", () => {
  expect(calculator.divide(5, 2)).toBe(2.5);
});

test("multiply", () => {
  expect(calculator.multiply(5, 2)).toBe(10);
});

const calculator = {
  add: function (x, y) {
    return x + y;
  },
  subtract: function (x, y) {
    return x - y;
  },
  divide: function (x, y) {
    return x / y;
  },
  multiply: function (x, y) {
    return x * y;
  },
};
