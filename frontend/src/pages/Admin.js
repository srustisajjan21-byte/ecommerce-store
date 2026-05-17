import React, { useState } from "react";

function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Product Added: ${name} - $${price}`
    );

    setName("");
    setPrice("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Admin Panel 👨‍💼</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
          />

          <button type="submit">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default Admin;