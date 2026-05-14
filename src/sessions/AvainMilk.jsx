import React from "react";
import { useNavigate } from "react-router-dom";
import "./AvainMilk.css";
import y3 from "../assets/y3.avif";
const AvainMilk = () => {
  const navigate = useNavigate();
  return (
    <div className="product-page">
      <div className="product-container">
        <div className="product-image-section">
          <img src={y3} alt="Milk" className="product-image" />
          <div className="rating">
            <span className="rating-number">4</span>
            <span className="star">★</span>
          </div>
        </div>
        <div className="product-content">
          <h1>Fresh Milk</h1>
          <h3>Avain milk</h3>
          <h2>$8.99</h2>
          <div className="button-group">
           <button
             className="cart-btn"
              onClick={() => navigate("/addcard")}
            >
              Add to Cart
            </button>
            <button
              className="buy-btn"
              onClick={() => navigate("/checkout")}
            >
              Buy Now
            </button>
          </div>
       </div>
      </div>
      <div className="details-section">
        <h3>Product Details</h3>
        <p>
          Fresh farm milk made with premium quality. Rich in calcium,
         protein and nutrients. Quantity: 1 litre.
        </p>
      </div>
      <div className="review-section">
       <h3>Review</h3>
        <div className="review-card">
          <div className="profile-circle"></div>
          <div>
           <h4>Maheshwari</h4>
           <p>The product was so fresh. It was received perfectly.</p>
            <div className="stars">★★★★</div>
          </div>
      </div>
        <div className="review-card">
        <div className="profile-circle"></div>
          <div>
           <h4>Maheshwari</h4>
            <p>The product was so fresh. It was received perfectly.</p>
           <div className="stars">★★★★</div>
          </div>
        </div>
     </div>
    </div>
);

};

export default AvainMilk;