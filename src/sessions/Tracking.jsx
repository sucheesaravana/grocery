import React from "react";
import "./Tracking.css";

import {
  FaTruck,
  FaCheckCircle,
  FaBox,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

const Tracking = () => {
  return (
    <div className="tracking-page">
      <h2 className="tracking-title">Order Tracking</h2>

      {/* Delivery Card */}
      <div className="delivery-card">
        <h4>Estimated Delivery</h4>

        <div className="delivery-box">
          <div>
            <p>Your order is expected to arrive by</p>
            <h2>Thursday, July 4, 2024</h2>
          </div>

          <FaTruck className="truck-icon" />
        </div>
      </div>

      {/* Order Status */}
      <div className="status-card">
        <h4>Order Status</h4>

        <div className="progress-wrapper">
          <div className="progress-bar"></div>
          <span>70% Complete</span>
        </div>

        <div className="timeline">

          <div className="timeline-item active">
            <div className="icon-circle">
              <FaCheckCircle />
            </div>

            <div className="timeline-content">
              <h5>Order Placed</h5>
              <p>We received your order on June 25, 2024.</p>
            </div>
          </div>

          <div className="timeline-item active">
            <div className="icon-circle">
              <FaBox />
            </div>

            <div className="timeline-content">
              <h5>Processing</h5>
              <p>Your order is being prepared for shipment.</p>
            </div>
          </div>

          <div className="timeline-item active">
            <div className="icon-circle">
              <FaShippingFast />
            </div>

            <div className="timeline-content">
              <h5>Shipped</h5>
              <p>Your package has left the warehouse.</p>
            </div>
          </div>

          <div className="timeline-item pending">
            <div className="icon-circle">
              <span>•</span>
            </div>

            <div className="timeline-content">
              <h5>Out for Delivery</h5>
              <p>Your package is on the way to your address.</p>
            </div>
          </div>

          <div className="timeline-item pending">
            <div className="icon-circle">
              <span>•</span>
            </div>

            <div className="timeline-content">
              <h5>Delivered</h5>
              <p>Your package has been delivered.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Card */}
      <div className="support-card">
        <div>
          <h4>Need Help?</h4>
          <p>
            If you have any questions about your order, our support team
            is here to help.
          </p>
        </div>

        <button>
          <FaHeadset />
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default Tracking;