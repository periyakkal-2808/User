import React from "react";
import "./OrderTracking1.css";

const OrderTracking1 = () => {
  const order = {
    orderId: 102,
    orderStatus: "Active",
    orderLocation: "Chennai",
    orderPayment: "Failed",
    orderPrice: "100000",
    orderName: "Shoe",
    orderContact: "987654321",
    orderDate: "12/08/2023",
    shippedDate: "14/08/2023",
    shippedTime: "18:09:33",
    deliverDate: "24/08/2023",
    deliverTime: "01:09:44",
    shippedLocation: "Salem",
    transiDate: "13/08/2023",
    transiLocation: "Madurai",
    orderProduct: "iPhone 18 Pro"
  };

  const timeline = [
    { stage: "Order Placed", date: order.orderDate },
    { stage: "In Transit", date: order.transiDate, location: order.transiLocation },
    { stage: "Shipped", date: order.shippedDate, location: order.shippedLocation },
    { stage: "Out for Delivery", date: order.deliverDate },
    { stage: "Delivered", date: order.deliverDate }
  ];

  return (
    <div className="track-container">
      <h2 className="track-title">Order Tracking</h2>

      <div className="order-info-card">
        <h3>{order.orderProduct}</h3>
        <p><strong>Order ID:</strong> {order.orderId}</p>
        <p><strong>Price:</strong> ₹{order.orderPrice}</p>
        <p><strong>Payment:</strong> {order.orderPayment}</p>
        <p><strong>Customer Contact:</strong> {order.orderContact}</p>
        <p><strong>Order Location:</strong> {order.orderLocation}</p>

        <span className={`status-tag ${order.orderPayment === "Failed" ? "failed" : "active"}`}>
          {order.orderStatus}
        </span>
      </div>

      <div className="timeline-card">
        <h3>Order Timeline</h3>

        {timeline.map((item, index) => (
          <div key={index} className="timeline-row">
            <div className="dot"></div>
            <div className="timeline-content">
              <p className="stage">{item.stage}</p>
              <p className="date">{item.date}</p>
              {item.location && <p className="location">📍 {item.location}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderTracking1;