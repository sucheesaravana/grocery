import React from "react";
import "./Footer.css";

import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShoppingBag,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}

        <div className="footer-box">
          <div className="footer-logo">
            <FaShoppingBag className="footer-logo-icon" />
            <h2>GroCo</h2>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Earum alias voluptas labore est dolorem tenetur.
          </p>

          {/* Social Icons */}

          <div className="social-icons">
            <FaFacebookF className="social-icon" />
            <FaTwitter className="social-icon" />
            <FaInstagram className="social-icon" />
            <FaLinkedinIn className="social-icon" />
          </div>
        </div>

        {/* Contact Info */}

        <div className="footer-box">
          <h3>Contact Info</h3>
          <p>
            <FaPhone className="footer-small-icon" />
            +123-456-789
          </p>
          <p>
            <FaPhone className="footer-small-icon" />
            +111-222-333
          </p>
          <p>
            <FaEnvelope className="footer-small-icon" />
            grocery@gmail.com
          </p>
          <p>
            <FaMapMarkerAlt className="footer-small-icon" />
            Mumbai, India - 400001
          </p>
        </div>

        {/* Quick Links */}

        <div className="footer-box">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Newsletter */}

        <div className="footer-box">
          <h3>Newsletter</h3>
          <p>Subscribe For Latest Updates</p>
          <input type="email" placeholder="Enter Your Email" />
          <button>Subscribe</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;