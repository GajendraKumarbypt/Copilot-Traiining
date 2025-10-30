/**
 * Extracts all numbers from a given string.
 * @param {string} str - The input string.
 * @returns {number[]} An array of numbers extracted from the string.
 */
export function extractNumbers(str) {
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Calculates the factorial of a number.
 * @param {number} n - The number to calculate the factorial for.
 * @throws {Error} If the number is negative or not an integer.
 * @returns {number} The factorial of the number.
 */
export function factorial(n) {
  if (n < 0) throw new Error("Factorial is not defined for negative numbers");
  if (!Number.isInteger(n))
    throw new Error("Factorial is only defined for integers");
  return n === 0 ? 1 : n * factorial(n - 1);
}

/**
 * Fetches data from a mock API.
 * @param {string} url - The API endpoint.
 * @returns {Promise<object>} The JSON response from the API.
 */
export async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API call failed with status ${response.status}`);
  }
  return response.json();
}
