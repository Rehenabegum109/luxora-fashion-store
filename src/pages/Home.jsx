import Categories from "../Components/catergories";
import FeaturedProducts from "../Components/FeaturedProducts";
import Hero from "../Components/Hero";
import Newsletter from "../Components/NewSeletter";
import WhyChooseUs from "../Components/WhyChooseUs";


const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <Newsletter />
    </>
  );
};

export default Home;