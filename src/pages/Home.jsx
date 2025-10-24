import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/api";
import Header from "../components/Header/Header.jsx";
import HeroSection from "../components/HeroSection/HeroSection.jsx";
import ServiceCategory from "../components/ServiceCategory/ServiceCategory.jsx";
import ProductCard from "../components/ProductCard/ProductCard.jsx";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await fetchProducts();
      console.log(data);
      setProducts(data);
    })();
  }, []);

  return (
    <>
      <Header />
      <HeroSection />
      <ServiceCategory />
      {/* Carousel instead of grid */}
      <ProductCard products={products} />
    </>
  );
};

export default Home;
