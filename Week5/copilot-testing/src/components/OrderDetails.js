/*
Diff of Changes
// src/components/OrderDetails.js
- const fullName = `${order.customer.firstName} ${order.customer.lastName}`;
- const formattedOrderDate = new Date(order.orderDate).toLocaleDateString();
- const totalAmount = order.items.reduce((sum, item) => sum + item.price, 0);
+ import { formatFullName, formatDate, formatCurrency, calculateTotal } from '../utils/helpers';
+ const fullName = formatFullName(order.customer.firstName, order.customer.lastName);
+ const formattedOrderDate = formatDate(order.orderDate);
+ const totalAmount = calculateTotal(order.items);
 */

import React from "react";

function OrderDetails({ order }) {
  const fullName = `${order.customer.firstName} ${order.customer.lastName}`;
  const formattedOrderDate = new Date(order.orderDate).toLocaleDateString();
  const totalAmount = order.items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h1>Order for: {fullName}</h1>
      <p>Order Date: {formattedOrderDate}</p>
      <p>Total Amount: ${totalAmount.toFixed(2)}</p>
    </div>
  );
}

export default OrderDetails;

// import React from "react";
// import {
//   formatFullName,
//   formatDate,
//   formatCurrency,
//   calculateTotal,
// } from "../utils/helpers";

// function OrderDetails({ order }) {
//   const fullName = formatFullName(
//     order.customer.firstName,
//     order.customer.lastName
//   );
//   const formattedOrderDate = formatDate(order.orderDate);
//   const totalAmount = calculateTotal(order.items);

//   return (
//     <div>
//       <h1>Order for: {fullName}</h1>
//       <p>Order Date: {formattedOrderDate}</p>
//       <p>Total Amount: {formatCurrency(totalAmount)}</p>
//     </div>
//   );
// }

// export default OrderDetails;

/*
Diff of Changes
// src/components/OrderDetails.js
- const fullName = `${order.customer.firstName} ${order.customer.lastName}`;
- const formattedOrderDate = new Date(order.orderDate).toLocaleDateString();
- const totalAmount = order.items.reduce((sum, item) => sum + item.price, 0);
+ import { formatFullName, formatDate, formatCurrency, calculateTotal } from '../utils/helpers';
+ const fullName = formatFullName(order.customer.firstName, order.customer.lastName);
+ const formattedOrderDate = formatDate(order.orderDate);
+ const totalAmount = calculateTotal(order.items);
 */
