import React from "react";
import "./Fruits.css";

import { Link } from "react-router-dom";

import x55 from "../assets/x55.png";
import x58 from "../assets/x58.webp";
import z1 from "../assets/z1.png";
import z2 from "../assets/z2.png";
import z3 from "../assets/z3.png";
import z4 from "../assets/z4.png";
import z5 from "../assets/z5.png";

const Fruits = () => {

  const fruits = [

    {
      image: x55,
      name: "Fresh Orange",
      price: "$8.99",
    },

    {
      image: x58,
      name: "Fresh Watermelon",
      price: "$10.99",
    },

    {
      image: z1,
      name: "Fresh Orange",
      price: "$8.99",
    },

    {
      image: z2,
      name: "Fresh Watermelon",
      price: "$10.99",
    },

    {
      image: z3,
      name: "Fresh Orange",
      price: "$8.99",
    },

    {
      image: z4,
      name: "Fresh Watermelon",
      price: "$10.99",
    },

    {
      image: z5,
      name: "Fresh Orange",
      price: "$8.99",
    },

    {
      image: x58,
      name: "Fresh Watermelon",
      price: "$10.99",
    },

    {
      image: x55,
      name: "Fresh Orange",
      price: "$8.99",
    },

  ];

  return (

    <section className="fruits-page">

      <h2>Fruits</h2>

      <div className="fruits-container">

        {fruits.map((item, index) => (

          <div className="fruit-card" key={index}>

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

export default Fruits;