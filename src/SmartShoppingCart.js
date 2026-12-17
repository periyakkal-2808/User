import React from 'react'
import  { useState } from 'react';
import "./SmartShoppingCart.css";

function SmartShoppingCart() {
  const [cartItem, setCartItem] = useState({
    id: 1,
    title: "Wireless Mouse",
    price: 500,
    qty: 1
  });

  const [isMember, setIsMember] = useState(false);
  const { title, price, qty } = cartItem;
  const increaseQty = () => {
    setCartItem({
      ...cartItem,
      qty: cartItem.qty + 1
    });
  };
  const decreaseQty = () => {
    if (cartItem.qty > 1) {
      setCartItem({
        ...cartItem,
        qty: cartItem.qty - 1
      });
    }
  };
  const toggleMembership = () => {
    setIsMember(!isMember);
  };

  return (
    <div className="card">
      <h2>{title}</h2>
      <p>
        Price: ₹
        {isMember ? (price * 0.9).toFixed(2) : price}
      </p>
      <div className="controls">
        <button onClick={decreaseQty}>-</button>
        <span>{qty}</span>
        <button onClick={increaseQty}>+</button>
      </div>
      {qty > 5 && <p className="badge">Free Shipping!</p>}

      <button className="memberBtn" onClick={toggleMembership}>
        Toggle Membership
      </button>
    </div>
  );
}

export default SmartShoppingCart;