/*
 Diff of Changes
src/utils/helpers.js (new file)
+ export function formatFullName(firstName, lastName) { ... }
+ export function formatDate(date) { ... }
+ export function formatCurrency(amount) { ... }
+ export function calculateTotal(items) { ... }
*/

import React from "react";

function TransactionHistory({ transactions }) {
  const formattedTransactions = transactions.map((transaction) => ({
    ...transaction,
    formattedDate: new Date(transaction.date).toLocaleDateString(),
    formattedAmount: `$${transaction.amount.toFixed(2)}`,
  }));

  return (
    <div>
      <h1>Transaction History</h1>
      <ul>
        {formattedTransactions.map((transaction, index) => (
          <li key={index}>
            {transaction.formattedDate} - {transaction.description} -{" "}
            {transaction.formattedAmount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionHistory;

// import React from "react";
// import { formatDate, formatCurrency } from "../utils/helpers";

// function TransactionHistory({ transactions }) {
//   const formattedTransactions = transactions.map((transaction) => ({
//     ...transaction,
//     formattedDate: formatDate(transaction.date),
//     formattedAmount: formatCurrency(transaction.amount),
//   }));

//   return (
//     <div>
//       <h1>Transaction History</h1>
//       <ul>
//         {formattedTransactions.map((transaction, index) => (
//           <li key={index}>
//             {transaction.formattedDate} - {transaction.description} -{" "}
//             {transaction.formattedAmount}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default TransactionHistory;
