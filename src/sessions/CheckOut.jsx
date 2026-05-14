import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CheckOut.css";

import x58 from "../assets/x58.webp";
import x60 from "../assets/x60.png";

const CheckOut = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    payment: "card",
    promo: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // VALIDATION

  const handlePayment = () => {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zip,
      country
    } = formData;

    // CHECK EMPTY FIELDS
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !zip ||
      !country
    ) {

      alert("Please fill all the fields");
      return;
    }

    // NAVIGATE

    navigate("/paymentdetails");
  };

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Check Out</h2>
      <div className="checkout-container">
        {/* LEFT SECTION */}
        <div className="checkout-form">
          <div className="steps">
            <span className="active-step">1 Shipping</span>
            <span>2 Payment</span>
            <span>3 Confirm</span>
          </div>
          <h3>Delivery Information</h3>
          <div className="row">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={formData.address}
            onChange={handleChange}
          />
          <div className="row">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />
            <input
              type="text"
              name="state"
              placeholder="State / Province"
              value={formData.state}
              onChange={handleChange}
            />
            <input
              type="text"
              name="zip"
              placeholder="ZIP / Postal Code"
              value={formData.zip}
              onChange={handleChange}
            />

         </div>
         <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
          />
          {/* PAYMENT OPTIONS */}
          <h3>Payment Options</h3>
          <div className="payment-options">
            <label>
             <input
                type="radio"
                name="payment"
                value="card"
                checked={formData.payment === "card"}
                onChange={handleChange}
              />
              Card
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={formData.payment === "upi"}
                onChange={handleChange}
              />
              UPI
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="netbanking"
                checked={formData.payment === "netbanking"}
                onChange={handleChange}
              />
              Netbanking
            </label>
          </div>

          {/* PROMO CODE */}
          <h3>Promo Code</h3>
          <div className="promo-box">
            <input
              type="text"
              name="promo"
              placeholder="Enter Promo Code"
              value={formData.promo}
              onChange={handleChange}
            />
            <button>Apply</button>
          </div>

          {/* CONTINUE BUTTON */}
          <button
            className="continue-btn"
            onClick={handlePayment}
          >
            Continue to Payment
          </button>
        </div>
        {/* RIGHT SECTION */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="product">
            <img
              src={x58}
              alt="Watermelon"
            />
            <div>
              <p>Product Name 1</p>
              <span>Qty: 1</span>
            </div>
            <strong>$29.99</strong>
          </div>
          <div className="product">
            <img
              src={x60}
              alt="Food"
            />
            <div>
              <p>Product Name 2</p>
              <span>Qty: 2</span>
            </div>
            <strong>$49.98</strong>
          </div>
          <div className="summary-total">
            <p>Subtotal: $79.97</p>
            <p>Shipping: $5.00</p>
            <h4>Total: $84.97</h4>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CheckOut;