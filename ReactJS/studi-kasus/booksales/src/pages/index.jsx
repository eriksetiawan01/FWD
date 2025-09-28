import React from "react";
import Header from "../components/shared/Header";
import Hero from "../components/shared/Hero";
import ProductList from "../components/shared/ProductList";
import Footer from "../components/shared/Footer";

function Home() {
  return (
    <>
      <Header />
      <div className="container">
        <Hero />
        <ProductList />
      </div>
      <Footer />
    </>
  );
}

export default Home;
