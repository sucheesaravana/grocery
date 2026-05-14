import React from "react";
import "./Vegetables.css";

import { Link } from "react-router-dom";

import x60 from "../assets/x60.png";
import x4 from "../assets/x4.png";
import y1 from "../assets/y1.jpg";
import x58 from "../assets/x58.webp";
import x55 from "../assets/x55.png";

const Vegetables = () => {

  const vegetables = [

    {
      image: x60,
      name: "Fresh Carrot",
      price: "$8.99",
    },

    {
      image: x4,
      name: "Fresh Potato",
      price: "$7.99",
    },

    {
      image: y1,
      name: "Fresh Garlic",
      price: "$6.99",
    },

    {
      image: x58,
      name: "Fresh Watermelon",
      price: "$10.99",
    },

    {
      image: x55,
      name: "Fresh Orange",
      price: "$9.99",
    },

    {
      image: x60,
      name: "Fresh Carrot",
      price: "$8.99",
    },

    {
      image: x4,
      name: "Fresh Potato",
      price: "$7.99",
    },

    {
      image: y1,
      name: "Fresh Garlic",
      price: "$6.99",
    },

    {
      image: x55,
      name: "Fresh Orange",
      price: "$9.99",
    },

  ];

  return (

    <section className="vegetables-page">

      <h2>Vegetables</h2>

      <div className="vegetables-container">

        {vegetables.map((item, index) => (

          <div className="vegetable-card" key={index}>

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

export default Vegetables;