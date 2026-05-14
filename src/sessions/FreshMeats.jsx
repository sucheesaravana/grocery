import React from "react";
import "./FreshMeat.css";

import { Link } from "react-router-dom";

import y2 from "../assets/y2.webp";
import y4 from "../assets/y4.webp";
import q1 from "../assets/q1.webp";
import q2 from "../assets/q2.jpg";
import q3 from "../assets/q3.jpg";
import q4 from "../assets/q4.avif";
import q5 from "../assets/q5.webp";

const FreshMeat = () => {

  const meats = [

    {
      image: y2,
      name: "Fresh Meat",
      price: "$12.99",
    },

    {
      image: y4,
      name: "Fresh Chicken",
      price: "$15.99",
    },

    {
      image: q1,
      name: "Fresh Meat",
      price: "$12.99",
    },

    {
      image: q2,
      name: "Fresh Chicken",
      price: "$15.99",
    },

    {
      image: q3,
      name: "Fresh Meat",
      price: "$12.99",
    },

    {
      image: q4,
      name: "Fresh Chicken",
      price: "$15.99",
    },

    {
      image: q5,
      name: "Fresh Meat",
      price: "$12.99",
    },

    {
      image: y4,
      name: "Fresh Chicken",
      price: "$15.99",
    },

    {
      image: y2,
      name: "Fresh Meat",
      price: "$12.99",
    },

  ];

  return (

    <section className="meat-page">

      <h2>Fresh Meats</h2>

      <div className="meat-container">

        {meats.map((item, index) => (

          <div className="meat-card" key={index}>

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

export default FreshMeat;