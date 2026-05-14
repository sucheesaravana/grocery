import React from "react";

import { useNavigate } from "react-router-dom";

import "./PaymentConfirmed.css";
import x58 from "../assets/x58.webp";
import x60 from "../assets/x60.png";

const PaymentConfirmed = () => {

  const navigate = useNavigate();

  return (

    <div className="confirmed-page">
      <h2 className="thank-you">Thank You!</h2>
      {/* Steps */}

      <div className="steps">
        <span>1 Shipping</span>
        <span>2 Payment</span>
        <span className="active">3 Confirm</span>

      </div>

      <div className="confirmed-box">
        <div className="success-icon">✔️</div>
        <h1>Payment Confirmed</h1>
        <p className="message">
          Thank you for your purchase! Your order has been successfully processed.
        </p>

        {/* Order Summary */}

        <div className="summary-box">
          <h3>Order Summary</h3>
          <div className="product">

            <img
              src={x58}
              alt="Watermelon"
            />

            <div>
              <h4>Watermelon</h4>
              <p>Quantity: 1</p>
            </div>
            <span>$99.99</span>
          </div>
          <div className="product">
            <img
              src={x60}
              alt="Carrot"
            />

            <div>
              <h4>Carrot</h4>
              <p>Quantity: 1</p>
            </div>
            <span>$149.99</span>
          </div>

          <div className="totals">
            <p>Subtotal <span>$249.98</span></p>
            <p>Shipping <span>$15.00</span></p>
            <h4>Total <span>$264.98</span></h4>
          </div>

        </div>

        {/* Next Steps */}

        <div className="next-steps">
          <h3>Next Steps</h3>
          <p>
            You will receive an email confirmation shortly with your order
            details and tracking information.
          </p>
          <p>
            If you have any questions, please contact our support team.
          </p>
        </div>

        {/* Buttons */}

        <div className="button-group">
          <button
            className="shopping-btn"
            onClick={() => navigate("/categories")}
          >
            Continue Shopping
          </button>
          <button
            className="tracking-btn"
            onClick={() => navigate("/tracking")}
          >
            View Tracking Details
          </button>
        </div>
      </div>
    </div>

  );

};

export default PaymentConfirmed;