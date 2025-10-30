import { extractNumbers, factorial, fetchData } from "./utils";

// Mock the fetch function for API testing
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ data: "Mock API Response" }),
  })
);

describe("extractNumbers", () => {
  test("should extract numbers from a string", () => {
    expect(extractNumbers("abc123def456")).toEqual([123, 456]);
  });

  test("should return an empty array if no numbers are present", () => {
    expect(extractNumbers("no numbers here")).toEqual([]);
  });

  test("should handle edge case with mixed characters", () => {
    expect(extractNumbers("12abc34!56")).toEqual([12, 34, 56]);
  });
});

describe("factorial", () => {
  test("should calculate the factorial of a positive integer", () => {
    expect(factorial(5)).toBe(120);
  });

  test("should return 1 for factorial of 0", () => {
    expect(factorial(0)).toBe(1);
  });

  test("should throw an error for negative numbers", () => {
    expect(() => factorial(-1)).toThrow(
      "Factorial is not defined for negative numbers"
    );
  });

  test("should throw an error for non-integer values", () => {
    expect(() => factorial(2.5)).toThrow(
      "Factorial is only defined for integers"
    );
  });
});

describe("fetchData", () => {
  test("should fetch data from the API", async () => {
    const data = await fetchData("https://mockapi.com/data");
    expect(data).toEqual({ data: "Mock API Response" });
  });

  test("should throw an error for a failed API call", async () => {
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        status: 404,
      })
    );
    await expect(fetchData("https://mockapi.com/data")).rejects.toThrow(
      "API call failed with status 404"
    );
  });
});
