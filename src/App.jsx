import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Categories from "./pages/Categories";
import Contact from "./pages/Contact";
import AvainMilk from "./sessions/AvainMilk";
import CheckOut from "./sessions/CheckOut";
import AddCard from "./sessions/AddCard";
import PaymentDetails from "./sessions/PaymentDetails";
import PaymentConfirmed from "./sessions/PaymentConfirmed";
import Tracking from "./sessions/Tracking";
import Vegetables from "./sessions/Vegetables";
import Fruits from "./sessions/Fruits";
import DairyProducts from "./sessions/DairyProducts";
import FreshMeat from "./sessions/FreshMeats";

function App() {
  return (
    <>
      <Nav />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/avainMilk" element={<AvainMilk />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/addcard" element={<AddCard />} />
        <Route path="/paymentdetails" element={<PaymentDetails />} />
        <Route path="/paymentconfirmed" element={<PaymentConfirmed />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/vegetables" element={<Vegetables />} />
        <Route path="/fruits" element={<Fruits />} />
        <Route path="/dairy" element={<DairyProducts />} />
        <Route path="/meats" element={<FreshMeat />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
      <Footer />
    </>
  );
}

export default App;