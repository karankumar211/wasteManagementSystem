import AboutUs from "./AboutUs.jsx";
import TopServices from "../modules/ecommerce/TopServices.jsx";
import TopProducts from "../modules/ecommerce/TopProducts.jsx";
import Navbar from "./Navbar.jsx";

const Home = () => {
  return (
    <div className="home-page-container">
      <Navbar />
      {/* Slide 1: About Us */}
      <AboutUs />
      {/* Slide 2: Top Services */}
      <TopServices />
      {/* Slide 3: Top Products */}
      <TopProducts />
    </div>
  );
};

export default Home;
