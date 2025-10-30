import React, { useState } from "react";
import {
  formatFullName,
  formatDate,
  formatCurrency,
  calculateTotal,
} from "./utils/helpers";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [items, setItems] = useState([{ price: 0 }]);

  const handleAddItem = () => {
    setItems([...items, { price: 0 }]);
  };

  const handleItemChange = (index, value) => {
    const updatedItems = [...items];
    updatedItems[index].price = parseFloat(value) || 0;
    setItems(updatedItems);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>Utility Functions Demo</h1>

      {/* Full Name Formatter */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Format Full Name</h2>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <p>
          <strong>Formatted Name:</strong> {formatFullName(firstName, lastName)}
        </p>
      </div>

      {/* Date Formatter */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Format Date</h2>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: "5px" }}
        />
        <p>
          <strong>Formatted Date:</strong> {date ? formatDate(date) : "N/A"}
        </p>
      </div>

      {/* Currency Formatter */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Format Currency</h2>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: "5px" }}
        />
        <p>
          <strong>Formatted Currency:</strong>{" "}
          {amount ? formatCurrency(parseFloat(amount)) : "N/A"}
        </p>
      </div>

      {/* Calculate Total */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Calculate Total</h2>
        {items.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <input
              type="number"
              placeholder={`Item ${index + 1} Price`}
              value={item.price}
              onChange={(e) => handleItemChange(index, e.target.value)}
              style={{ padding: "5px" }}
            />
          </div>
        ))}
        <button onClick={handleAddItem} style={{ padding: "5px 10px" }}>
          Add Item
        </button>
        <p>
          <strong>Total:</strong> {formatCurrency(calculateTotal(items))}
        </p>
      </div>
    </div>
  );
}

export default App;
