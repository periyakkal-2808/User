import React, { useEffect, useState } from "react";
import axios from "axios";

const User = () => {
  const [product, setProduct] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [trackId, setTrackId] = useState("");
  const [trackData, setTrackData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/addProduct")
      .then((res) => setProduct(res.data));
  }, []);

  const orderNow = (item) => {
    const data = {
      orderId: orderId,
      productName: item.name,
      price: item.price,
      status: "Order Placed",
    };
    axios.post("http://localhost:5000/order", data)
      .then((res) => console.log(res.data));
  };

  const trackOrder = (e) => {
    e.preventDefault();
    axios.get(`http://localhost:5000/order/${trackId}`)
      .then((res) => setTrackData(res.data));
  };

  return (
    <>
      <h3>Product</h3>
      <label>Order ID</label>
      <input value={orderId} onChange={(e) => setOrderId(e.target.value)} />

      {product.map((item) => (
        <div className="card" key={item.id}>
          <p><b>{item.name}</b> - ₹{item.price}</p>
          <p>{item.desc}</p>
          <button onClick={() => orderNow(item)}>Order</button>
        </div>
      ))}

      <hr />

      <h3>Track Order</h3>
      <form onSubmit={trackOrder}>
        <input value={trackId} onChange={(e) => setTrackId(e.target.value)} />
        <button type="submit">Track</button>
      </form>

      {trackData && (
        <div className="track-box">
          <p>Order ID: {trackData.orderId}</p>
          <p>Product: {trackData.productName}</p>
          <p>Price: ₹{trackData.price}</p>
          <p>Status: {trackData.status}</p>
        </div>
      )}
    </>
  );
};

export default User;