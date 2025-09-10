import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Analytics from "./components/Analytics";
import Newsletter from "./components/Newsletter";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
const App = () => {
  return <div>
    <Navbar />
    <Hero />
    <Analytics />
    <Newsletter />
    <Products />
    <Testimonials />
    <Footer />
  </div>;
};

export default App;
