import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaymentDetails.css";

const PaymentDetails = () => {
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value,
    });
  };

  // PAY NOW FUNCTION
  const handlePayNow = () => {
    const {
      cardHolder,
      cardNumber,
      expiry,
      cvv,
    } = paymentData;
    // CHECK EMPTY FIELDS
    if (
      !cardHolder ||
      !cardNumber ||
      !expiry ||
      !cvv
    ) {
      alert("Please fill all payment details");
      return;
    }
    // NAVIGATE TO CONFIRM PAGE
    navigate("/paymentconfirmed");

  };

  // BACK BUTTON

  const handleBack = () => {
    navigate("/checkout");
  };
  return (

    <div className="payment-page">
      {/* PAYMENT STEPS */}
      <div className="payment-steps">
        <span>1 Shipping</span>
        <span className="active-step">2 Payment</span>
        <span>3 Confirm</span>
      </div>
      {/* PAYMENT BOX */}
      <div className="payment-box">
        <h1>Payment details</h1>
        <div className="payment-content">
          {/* CARD PREVIEW */}
          <div className="card-preview">
            <div className="card">
             <p className="card-number">
               {paymentData.cardNumber || "1234 5678 1234 5678"}
              </p>
              <div className="card-bottom">
                <span>
                  {paymentData.cardHolder || "SUCHEE S"}
                </span>
                <span>
                  {paymentData.expiry || "12/30"}
                </span>
              </div>
            </div>
            {/* PAYMENT AMOUNT */}
            <div className="amount">
              <h2>Payment amount</h2>
              <span>Rs.460</span>
            </div>
         </div>
         {/* PAYMENT FORM */}
          <div className="payment-form">
            {/* CARD HOLDER */}
            <label>Card holder name</label>
            <input
              type="text"
              name="cardHolder"
              placeholder="Enter Name"
              value={paymentData.cardHolder}
              onChange={handleChange}
            />
            {/* CARD NUMBER */}
            <label>Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="xxxx xxxx xxxx xxxx"
              value={paymentData.cardNumber}
              onChange={handleChange}
            />
            {/* ROW */}
            <div className="row">
              {/* EXPIRY */}
              <div>
                <label>Expiry date</label>
                <input
                  type="text"
                  name="expiry"
                  placeholder="mm/yy"
                  value={paymentData.expiry}
                  onChange={handleChange}
                />
              </div>
              {/* CVV */}
              <div>
                <label>CVV</label>
                <input
                  type="password"
                  name="cvv"
                  placeholder="123"
                  value={paymentData.cvv}
                  onChange={handleChange}
                />
              </div>
            </div>
            {/* BUTTONS */}
            <div className="btn-group">
             <button
               className="cancel-btn"
                onClick={handleBack}
              >
                Cancel

             </button>
              <button
                className="pay-btn"
                onClick={handlePayNow}
              >
                Pay Now
              </button>

           </div>
          </div>
        </div>
      </div>
      {/* BACK BUTTON */}
      <button
       className="back-btn"
       onClick={handleBack}
      >
        ← Back
      </button>
    </div>
  );
};

export default PaymentDetails;