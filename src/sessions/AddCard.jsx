import React from "react";

import { useNavigate } from "react-router-dom";

import "./AddCard.css";
import x55 from "../assets/x55.png";
import x57 from "../assets/x57.webp";
import x60 from "../assets/x60.png";
const AddCard = () => {

  const navigate = useNavigate();

  const cartItems = [
    {
      id: 1,
      name: "Carrot",
      price: "$4.999",
      qty: 1,
      image: x60,
    },

    {
      id: 2,
      name: "Orange",
      price: "$4.999",
      qty: 1,
      image: x55,
    },
    {
      id: 3,
      name: "Green Apple",
      price: "$4.999",
      qty: 1,
      image: x57,
    },
  ];
  return (
    <div className="addcard-container">
      <h2 className="card-title">+ Card</h2>
      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} className="product-img" />
            <div className="product-info">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>
            <div className="qty">Qty: {item.qty}</div>
            <button className="delete-btn">🗑️</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="total">
          <span>Total :</span>
          <strong>$4.999</strong>
        </div>
        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Checkout
        </button>
      </div>
      <div className="coupon-section">
        <input type="text" placeholder="Coupon Code" />
        <button>Apply Coupon</button>
      </div>
      <button
        className="back-btn"
        onClick={() => navigate("/categories")}
      >
        ← Back To Shopping
      </button>
    </div>
  );

};

export default AddCard;