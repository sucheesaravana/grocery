import React from "react";
import "./Categories.css";

import { FaHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import y1 from "../assets/y1.jpg";
import y2 from "../assets/y2.webp";
import y3 from "../assets/y3.avif";
import y4 from "../assets/y4.webp";
import y5 from "../assets/y5.png";
import x55 from "../assets/x55.png";
import x58 from "../assets/x58.webp";
import x60 from "../assets/x60.png";
import x4 from "../assets/x4.png";

const Categories = () => {
  const navigate = useNavigate();
  const handleCategoryChange = (e) => {
    const value = e.target.value;

    if (value === "Vegetables") {
      navigate("/vegetables");
    }

    if (value === "Fruits") {
      navigate("/fruits");
    }

    if (value === "Dairy Products") {
      navigate("/dairy");
    }

    if (value === "Fresh Meats") {
      navigate("/meats");
    }
  };

  const products = [
    {
      image: y3,
      name: "Fresh Milk",
      category: "Avain milk",
      price: "$8.99",
    },

    {
      image: x55,
      name: "Fresh Orange",
      category: "Fruits",
      price: "$8.99",
    },

    {
      image: y1,
      name: "Fresh Garlic",
      category: "Vegetables",
      price: "$8.99",
    },

    {
      image: y2,
      name: "Fresh Meat",
      category: "Fresh Meats",
      price: "$8.99",
    },

    {
      image: x4,
      name: "Fresh Potato",
      category: "Vegetables",
      price: "$8.99",
    },

    {
      image: x58,
      name: "Fresh Watermelon",
      category: "Fruits",
      price: "$8.99",
    },

    {
      image: x60,
      name: "Fresh Carrot",
      category: "Vegetables",
      price: "$8.99",
    },

    {
      image: y5,
      name: "Fresh Cheese",
      category: "Dairy Products",
      price: "$8.99",
    },

    {
      image: y4,
      name: "Fresh Chicken",
      category: "Fresh Meats",
      price: "$8.99",
    },
  ];

  return (

    <section className="categories-page">

      {/* LEFT SIDE */}

      <div className="category-sidebar">

        <h2>Categories</h2>

        <select onChange={handleCategoryChange}>

          <option>Select Category</option>
          <option>Vegetables</option>
          <option>Fruits</option>
          <option>Dairy Products</option>
          <option>Fresh Meats</option>

        </select>

      </div>

      {/* RIGHT SIDE */}

      <div className="category-products">

        {products.map((item, index) => (

          <div className="category-card" key={index}>

            <FaHeart className="heart-icon" />

            <img
              src={item.image}
              alt={item.name}
            />

            <h3>{item.price}</h3>
            <h4>{item.name}</h4>
            <p>{item.category}</p>

            <Link to="/avainMilk">
              <button>Buy Now</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Categories;