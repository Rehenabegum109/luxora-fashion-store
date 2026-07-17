import Categories from "../Components/catergories";
import CustomerReviews from "../Components/CustomerReviews";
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
      <CustomerReviews />
      <Newsletter />
    </>
  );
};

export default Home;