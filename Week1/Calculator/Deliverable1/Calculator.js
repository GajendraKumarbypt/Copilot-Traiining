// calculator.js

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

function factorial(n) {
  if (n < 0) throw new Error("Negative number");
  if (!Number.isInteger(n))
    throw new Error("Factorial only valid for integers");
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function sin(x) {
  return Math.sin(x);
}

function cos(x) {
  return Math.cos(x);
}

function tan(x) {
  return Math.tan(x);
}

function sqrt(x) {
  if (x < 0) throw new Error("Cannot take square root of negative number");
  return Math.sqrt(x);
}

function log(x) {
  if (x <= 0) throw new Error("Logarithm only valid for positive numbers");
  return Math.log(x);
}

function power(base, exp) {
  return Math.pow(base, exp);
}

const PI = Math.PI;

module.exports = {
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
};
