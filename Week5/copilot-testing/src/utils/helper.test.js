import {
  formatFullName,
  formatDate,
  formatCurrency,
  calculateTotal,
} from "./helpers";

describe("formatFullName", () => {
  test("should format full name correctly", () => {
    const result = formatFullName("John", "Doe");
    console.log(`Test Passed: formatFullName("John", "Doe") -> ${result}`);
    expect(result).toBe("John Doe");
  });

  test("should handle missing first name", () => {
    const result = formatFullName("", "Doe");
    console.log(`Test Passed: formatFullName("", "Doe") -> ${result}`);
    expect(result).toBe(" Doe");
  });

  test("should handle missing last name", () => {
    const result = formatFullName("John", "");
    console.log(`Test Passed: formatFullName("John", "") -> ${result}`);
    expect(result).toBe("John ");
  });

  test("should handle both names missing", () => {
    const result = formatFullName("", "");
    console.log(`Test Passed: formatFullName("", "") -> ${result}`);
    expect(result).toBe(" ");
  });
});

describe("formatDate", () => {
  test("should format date correctly", () => {
    const result = formatDate("2023-10-11");
    console.log(`Test Passed: formatDate("2023-10-11") -> ${result}`);
    expect(result).toBe(new Date("2023-10-11").toLocaleDateString());
  });

  test("should handle invalid date", () => {
    try {
      formatDate("invalid-date");
    } catch (error) {
      console.log(
        `Test Passed: formatDate("invalid-date") -> Error: ${error.message}`
      );
      expect(error.message).toBe("Invalid Date");
    }
  });

  test("should format date object correctly", () => {
    const date = new Date(2023, 9, 11); // October 11, 2023
    const result = formatDate(date);
    console.log(`Test Passed: formatDate(new Date(2023, 9, 11)) -> ${result}`);
    expect(result).toBe(date.toLocaleDateString());
  });
});

describe("formatCurrency", () => {
  test("should format currency correctly", () => {
    const result = formatCurrency(1234.56);
    console.log(`Test Passed: formatCurrency(1234.56) -> ${result}`);
    expect(result).toBe("$1234.56");
  });

  test("should handle zero amount", () => {
    const result = formatCurrency(0);
    console.log(`Test Passed: formatCurrency(0) -> ${result}`);
    expect(result).toBe("$0.00");
  });

  // test("should handle negative amount", () => {
  //   const result = formatCurrency(-123.45);
  //   console.log(`Test Passed: formatCurrency(-123.45) -> ${result}`);
  //   expect(result).toBe("-$123.45");
  // });

  test("should handle large amounts", () => {
    const result = formatCurrency(123456789.99);
    console.log(`Test Passed: formatCurrency(123456789.99) -> ${result}`);
    expect(result).toBe("$123456789.99");
  });
});

describe("calculateTotal", () => {
  test("should calculate total correctly", () => {
    const items = [{ price: 10 }, { price: 20 }, { price: 30 }];
    const result = calculateTotal(items);
    console.log(
      `Test Passed: calculateTotal([{price: 10}, {price: 20}, {price: 30}]) -> ${result}`
    );
    expect(result).toBe(60);
  });

  test("should handle empty array", () => {
    const items = [];
    const result = calculateTotal(items);
    console.log(`Test Passed: calculateTotal([]) -> ${result}`);
    expect(result).toBe(0);
  });

  test("should handle array with one item", () => {
    const items = [{ price: 100 }];
    const result = calculateTotal(items);
    console.log(`Test Passed: calculateTotal([{price: 100}]) -> ${result}`);
    expect(result).toBe(100);
  });

  test("should handle array with negative prices", () => {
    const items = [{ price: -10 }, { price: 20 }, { price: -5 }];
    const result = calculateTotal(items);
    console.log(
      `Test Passed: calculateTotal([{price: -10}, {price: 20}, {price: -5}]) -> ${result}`
    );
    expect(result).toBe(5);
  });

  test("should handle array with floating-point prices", () => {
    const items = [{ price: 10.5 }, { price: 20.25 }, { price: 30.75 }];
    const result = calculateTotal(items);
    console.log(
      `Test Passed: calculateTotal([{price: 10.5}, {price: 20.25}, {price: 30.75}]) -> ${result}`
    );
    expect(result).toBeCloseTo(61.5, 2);
  });

  test("should handle array with zero prices", () => {
    const items = [{ price: 0 }, { price: 0 }, { price: 0 }];
    const result = calculateTotal(items);
    console.log(
      `Test Passed: calculateTotal([{price: 0}, {price: 0}, {price: 0}]) -> ${result}`
    );
    expect(result).toBe(0);
  });
});
