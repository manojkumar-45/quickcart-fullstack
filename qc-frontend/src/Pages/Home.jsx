import React from "react";
import "./Home.css";
import Hero from "../Components/Hero";
import Products from "../Components/Products";
import Gadgets from "../Components/Gadgets";
import Contact from '../Components/Contact'

const Home = () => {
  return (
    <div>
      <Hero />
      <Products />
      <Gadgets />
      <Contact/>
    </div>
  );
};

export default Home;
