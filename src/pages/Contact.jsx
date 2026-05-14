import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">

      <h2>Contact Us</h2>

      <div className="contact-card">

        <h3>Contact Us</h3>

        <h4>Let's get in touch</h4>

        <form className="contact-form">
          <input type="text" placeholder="Enter your name" />

          <input type="email" placeholder="Enter your email" />

          <textarea
            rows="5"
            placeholder="Write your message"
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

      </div>

    </div>
  );
};

export default Contact;