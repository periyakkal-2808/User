import React, { useState } from "react";
import "./AdminPage.css";

function AdminDashboard() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    rating: "",
    description: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Product Added:\n" + JSON.stringify(product, null, 2));
  };

  return (
    <div className="dashboard-container">

      
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <a href="#">Dashboard</a>
        <a href="#">Products</a>
        <a href="#">Orders</a>
        <a href="#">Settings</a>
      </div>

      
      <div className="content-area">
        <h2>Add New Product</h2>

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="MacBook Air M2"
              value={product.name}
              onChange={handleChange}
            />

            <label>Price</label>
            <input
              type="number"
              name="price"
              placeholder="120000"
              value={product.price}
              onChange={handleChange}
            />

            <label>Rating</label>
            <input
              type="number"
              name="rating"
              placeholder="4.8"
              value={product.rating}
              onChange={handleChange}
            />

            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              placeholder="Lightweight laptop with M2 chip..."
              value={product.description}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Add Product</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;