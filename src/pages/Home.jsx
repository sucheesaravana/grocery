import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

import x2 from "../assets/x2.png";
import x52 from "../assets/x52.avif";
import x51 from "../assets/x51.png";
import x73 from "../assets/x73.jpg";
import x54 from "../assets/x54.avif";
import x72 from "../assets/x72.avif";

import x55 from "../assets/x55.png";
import x56 from "../assets/x56.jpg";
import x57 from "../assets/x57.webp";
import x58 from "../assets/x58.webp";
import x59 from "../assets/x59.webp";
import x60 from "../assets/x60.png";

import x61 from "../assets/x61.webp";
import x62 from "../assets/x62.webp";
import x63 from "../assets/x63.webp";

import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";

import x65 from "../assets/x65.jpg";
import x66 from "../assets/x66.webp";
import x67 from "../assets/x67.jpg";

import {
  FaStar,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();
  // HERO BUTTON
  const handleShopNow = () => {
    navigate("/categories");
  };

  // ADD TO CART BUTTON

  const handleAddToCart = () => {
    navigate("/addcard");
  };

  // CATEGORY BUTTONS

  const handleVegetables = () => {
    navigate("/vegetables");
  };

  const handleDairyProducts = () => {
   navigate("/dairy");
  };

  const handleFruits = () => {
    navigate("/fruits");
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="home-hero-section"
        style={{
          backgroundImage: `url(${x2})`,
        }}
      >
        <div className="home-hero-content">
          <h1>
           Fresh and <span>Organic</span> Products For You
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Fuga, molestiae.
          </p>
          <button onClick={handleShopNow}>
            Shop Now
          </button>
        </div>
      </section>

      {/* FEATURES */}

      <section className="home-common-section">
        <h2 className="home-main-title">
          Our <span>Features</span>
        </h2>
        <div className="home-grid-layout">
          <div className="home-feature-box">
            <img src={x51} alt="" />
            <h3>Fresh and Organic</h3>
            <p>Lorem ipsum dolor sit amet.</p>
            <button>Read More</button>
          </div>
          <div className="home-feature-box">
            <img src={x73} alt="" />
            <h3>Free Delivery</h3>
            <p>Lorem ipsum dolor sit amet.</p>
            <button>Read More</button>
          </div>
          <div className="home-feature-box">
            <img src={x54} alt="" />
            <h3>Easy Payments</h3>
            <p>Lorem ipsum dolor sit amet.</p>
            <button>Read More</button>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="home-common-section">
        <h2 className="home-main-title">
         Our <span>Products</span>
        </h2>
        <div className="home-product-grid">
          {[
            {
              image: x56,
              name: "Fresh Onion",
            },

            {
              image: x55,
              name: "Fresh Oranges",
            },

            {
              image: x60,
              name: "Fresh Carrot",
            },

            {
              image: x57,
              name: "Fresh Green Apple",
            },

            {
              image: x58,
              name: "Fresh Watermelon",
            },

            {
              image: x59,
              name: "Fresh Brinjal",
            },

          ].map((item, index) => (
            <div className="home-product-box" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <div className="home-star-icons">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <h4>$4.99 - $10.99</h4>
              <button onClick={handleAddToCart}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}

      <section className="home-common-section">
        <h2 className="home-main-title">
          Our <span>Categories</span>
        </h2>
        <div className="home-grid-layout">
          {/* VEGETABLES */}
          <div className="home-category-box">
            <img src={x62} alt="" />
            <h3>Vegetables</h3>
            <p>Upto 45% Off</p>
            <button onClick={handleVegetables}>
             Shop Now
           </button>
          </div>
          {/* DAIRY PRODUCTS */}
          <div className="home-category-box">
            <img src={x63} alt="" />
            <h3>Dairy Products</h3>
            <p>Upto 30% Off</p>
            <button onClick={handleDairyProducts}>
             Shop Now
           </button>
          </div>
          {/* FRUITS */}
          <div className="home-category-box">
            <img src={x61} alt="" />
            <h3>Fresh Fruits</h3>
           <p>Upto 25% Off</p>
            <button onClick={handleFruits}>
             Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}

      <section className="home-common-section">
        <h2 className="home-main-title">
         Customer's <span>Review</span>
        </h2>
        <div className="home-grid-layout">
          {[
            {
              image: p3,
              name: "Jhon Deo",
            },

            {
              image: p4,
              name: "Celine",
            },

            {
              image: p2,
              name: "Sophia Alex",
            },

          ].map((item, index) => (
            <div className="home-review-box" key={index}>
              <img src={item.image} alt={item.name} />
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Cumque laborum.
              </p>
              <h3>{item.name}</h3>
              <div className="home-star-icons">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}

      <section className="home-common-section">
        <h2 className="home-main-title">
         Our <span>Blog</span>
        </h2>
        <div className="home-grid-layout">
         {[
            {
              image: x65,
              title: "Fresh And Organic Vegetables",
            },

            {
              image: x66,
              title: "Fresh And Organic Vegetables",
            },

            {
              image: x67,
              title: "Fresh And Organic Vegetables",
            },

          ].map((item, index) => (
            <div className="home-blog-box" key={index}>
              <img src={item.image} alt={item.title} />
              <div className="home-blog-content">
                <h3>{item.title}</h3>
                <p>
                 Lorem ipsum dolor sit amet consectetur adipisicing elit.
               </p>
                <button>Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </>
  );
};

export default Home;