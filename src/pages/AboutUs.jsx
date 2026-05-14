import React from "react";
import "./AboutUs.css";

import x74 from "../assets/x74.avif";

const AboutUs = () => {
  return (
    <section className="about-section">

      <h1 className="about-title">About Us</h1>

      <div className="about-image">
        <img src={x74} alt="trolley"/>
      </div>
      
      <div className="about-content">

        <p>
          We are a modern fashion brand focused on creating stylish,
          comfortable, and high-quality clothing for everyday life.
          Our goal is to offer designs that are both trendy and timeless,
          giving customers confidence in every outfit they wear.
        </p>

        <p>
          We believe in using good materials, sustainable practices,
          and thoughtful craftsmanship. Every piece we create is made
          with attention to detail and a passion for fashion.
        </p>

        <p>
          Our team brings together creativity, experience, and fresh
          ideas to deliver the best for our customers. We’re committed
          to offering a smooth shopping experience and products that
          inspire your personal style.
        </p>

        <p>
          Thank you for being a part of our journey. Together,
          we continue to shape a better and more stylish future.
        </p>

      </div>

    </section>
  );
};

export default AboutUs;