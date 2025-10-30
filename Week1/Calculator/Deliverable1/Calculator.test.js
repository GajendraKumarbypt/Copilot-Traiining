// calculator.test.js
const {
  add,
  subtract,
  multiply,
  divide,
  factorial,
  sin,
  cos,
  tan,
  sqrt,
  log,
  power,
  PI,
} = require("./Calculator");

describe("Basic Arithmetic", () => {
  test("addition", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-2, 3)).toBe(1);
  });

  test("subtraction", () => {
    expect(subtract(5, 2)).toBe(3);
    expect(subtract(2, 5)).toBe(-3);
  });

  test("multiplication", () => {
    expect(multiply(3, 4)).toBe(12);
    expect(multiply(-3, 4)).toBe(-12);
  });

  test("division", () => {
    expect(divide(10, 2)).toBe(5);
    expect(() => divide(5, 0)).toThrow("Cannot divide by zero");
  });
});

describe("Factorial", () => {
  test("factorial of positive integer", () => {
    expect(factorial(5)).toBe(120);
  });
  test("factorial of 0", () => {
    expect(factorial(0)).toBe(1);
  });
  test("factorial of negative number", () => {
    expect(() => factorial(-3)).toThrow("Negative number");
  });
  test("factorial of non-integer", () => {
    expect(() => factorial(4.5)).toThrow("Factorial only valid for integers");
  });
});

describe("Scientific Functions", () => {
  test("sine", () => {
    expect(sin(0)).toBe(0);
    expect(sin(Math.PI / 2)).toBeCloseTo(1);
  });

  test("cosine", () => {
    expect(cos(0)).toBe(1);
    expect(cos(Math.PI)).toBeCloseTo(-1);
  });

  test("tangent", () => {
    expect(tan(0)).toBe(0);
    expect(tan(Math.PI / 4)).toBeCloseTo(1);
  });

  test("square root", () => {
    expect(sqrt(9)).toBe(3);
    expect(() => sqrt(-9)).toThrow(
      "Cannot take square root of negative number"
    );
  });

  test("logarithm", () => {
    expect(log(Math.E)).toBeCloseTo(1);
    expect(() => log(0)).toThrow("Logarithm only valid for positive numbers");
    expect(() => log(-5)).toThrow("Logarithm only valid for positive numbers");
  });

  test("power", () => {
    expect(power(2, 3)).toBe(8);
    expect(power(4, 0.5)).toBe(2);
  });

  test("PI constant", () => {
    expect(PI).toBeCloseTo(3.14159, 5);
  });
});
