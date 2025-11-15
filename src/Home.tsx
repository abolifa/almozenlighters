import About from "./components/about";
import Contact from "./components/contact";
import Hero from "./components/hero";
import Products from "./components/products";
import WhyUs from "./components/why-us";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      <Products />
      <Contact />
    </>
  );
};

export default Home;
