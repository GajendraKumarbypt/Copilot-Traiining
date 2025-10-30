/**
 * Formats a full name from first and last name.
 * @param {string} firstName - The first name.
 * @param {string} lastName - The last name.
 * @returns {string} The formatted full name.
 */
export function formatFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}

/**
 * Formats a date into a readable string.
 * @param {string|Date} date - The date to format.
 * @returns {string} The formatted date string.
 */
export function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

/**
 * Formats a number as a currency string.
 * @param {number} amount - The amount to format.
 * @returns {string} The formatted currency string.
 */
export function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

/**
 * Calculates the total price of items.
 * @param {Array<{ price: number }>} items - The items to calculate the total for.
 * @returns {number} The total price.
 */
export function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
