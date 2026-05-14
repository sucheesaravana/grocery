import React from "react";
import "./Nav.css";

import { NavLink } from "react-router-dom";

import {FaShoppingBag, FaSearch, FaShoppingCart, FaUser} from "react-icons/fa";

const Nav = () => {
  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="nav-logo">
        <FaShoppingBag className="logo-icon" />
        <h2>GroCo</h2>
      </div>

      {/* Navigation Links */}

      <ul className="nav-links">

        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About Us</NavLink>
        </li>

        <li>
          <NavLink to="/categories">Categories</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>

      </ul>

      {/* Icons */}

      <div className="nav-icons">
        <FaSearch className="icon" />
        <FaShoppingCart className="icon" />
        <FaUser className="icon" />
      </div>

    </nav>
  );
};

export default Nav;