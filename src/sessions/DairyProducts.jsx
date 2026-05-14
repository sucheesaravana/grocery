import React from "react";
import "./DairyProducts.css";

import { Link } from "react-router-dom";

import y3 from "../assets/y3.avif";
import y5 from "../assets/y5.png";
import w1 from "../assets/w1.png";
import w2 from "../assets/w2.png";
import w3 from "../assets/w3.png";
import w4 from "../assets/w4.png";
import w5 from "../assets/w5.png";

const DairyProducts = () => {

  const dairyProducts = [

    {
      image: y3,
      name: "Fresh Milk",
      price: "$8.99",
    },

    {
      image: y5,
      name: "Fresh Cheese",
      price: "$9.99",
    },

    {
      image: w1,
      name: "Fresh Milk",
      price: "$8.99",
    },

    {
      image: w2,
      name: "Fresh Cheese",
      price: "$9.99",
    },

    {
      image: w3,
      name: "Fresh Milk",
      price: "$8.99",
    },

    {
      image: w4,
      name: "Fresh Cheese",
      price: "$9.99",
    },

    {
      image: w5,
      name: "Fresh Milk",
      price: "$8.99",
    },

    {
      image: y5,
      name: "Fresh Cheese",
      price: "$9.99",
    },

    {
      image: y3,
      name: "Fresh Milk",
      price: "$8.99",
    },

  ];

  return (

    <section className="dairy-page">

      <h2>Dairy Products</h2>

      <div className="dairy-container">

        {dairyProducts.map((item, index) => (

          <div className="dairy-card" key={index}>

            <img
              src={item.image}
              alt={item.name}
            />

            <h3>{item.price}</h3>

            <h4>{item.name}</h4>

            <Link to="/avainMilk">
              <button>Buy Now</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
};

export default DairyProducts;