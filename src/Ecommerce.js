import React, { useState } from "react"
import OrderTracking1 from './OrderTracking1'
import "./Ecommerce.css";

function Ecommerce() {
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
    
  };

  return (
    <div className="dashboard-container">

      <div className="sidebar">
        <h2>Admin Panel</h2>
        <a href="#">Dashboard</a><br/>
        <a href="#">Products</a><br/>
        <a href="#">Orders</a><br/>
        <a href="#">Settings</a>
      </div>
      <div className="content-area">
        <h2>Add New Product</h2>

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            
            <label>Product Name</label>
            <input type="text" name="name" placeholder="MacBook Air M2" value={product.name}onChange={handleChange} />
            <input type="text" name="name" placeholder="iphone 18 pro" value={product.name}onChange={handleChange} />
            <label>Price</label>
            <input type="number" name="price" placeholder="120000" value={product.price} onChange={handleChange} />
            <input type="number" name="price" placeholder="130000" value={product.price} onChange={handleChange} />

            <label>Rating</label>
            <input type="number" name="rating" placeholder="4.8" value={product.rating} onChange={handleChange} />
            <input type="number" name="rating" placeholder="4.7" value={product.rating} onChange={handleChange} />

            <label>Description</label>
             <textarea name="description" rows="4" placeholder="Lightweight laptop with M2 chip..." value={product.description} onChange={handleChange}></textarea>
              <textarea name="description" rows="4" placeholder="Super camera quality" value={product.description} onChange={handleChange}></textarea>

            <button type="submit">Add Product</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Ecommerce;