import "./Home.scss";
import welcomImg from "../../../public/home/welcome.jpg";
import Brands from "./../../components/Brands/Brands";
import ProductList from "../../components/ProductList/ProductList";
import ReviewList from "../../components/ReviewList/ReviewList";
import MainButton from "../../ui/MainButton/MainButton";

const Home = () => {
  const handleClick = () => {
    console.log("Клик по кнопке");
  }; //!!!
  return (
    <div className="Home">
      <div className="Home__welcome">
        <div className="Home__welcome__main">
          <h1 className="Home__welcome__main__title">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>
          <p className="Home__welcome__main__subtitle">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <MainButton
            className="Home__welcome__main__button"
            onClick={handleClick}
            variant="primary"
            size="md"
            ariaLabel="Подписаться"
          >
            Shop Now
          </MainButton>
          <div className="Home__welcome__statistics">
            <div className="Home__welcome__statistics-text">
              200+
              <p className="Home__welcome__statistics-subtext">
                International Brands
              </p>
            </div>
            <div className="Home__welcome__statistics-text">
              2,000+
              <p className="Home__welcome__statistics-subtext">
                High-Quality Products
              </p>
            </div>

            <div className="Home__welcome__statistics-text">
              30,000+
              <p className="Home__welcome__statistics-subtext">
                Happy Customers
              </p>
            </div>
          </div>
        </div>
        <div className="Home__welcome__img">
          <img
            src={welcomImg}
            alt="welcomeImg"
            className="Home__welcome__img-image"
          />
        </div>
        <div className="Home__welcome__brands">
          <Brands />
        </div>
      </div>
      <div className="Home__product__list">
        <h2 className="Home__product__list-title">NEW ARRIVALS</h2>
        <ProductList />
        <MainButton
          className="Home__product__list-button"
          onClick={handleClick}
          variant="secondary"
          size="md"
          ariaLabel="View"
        >
          View All
        </MainButton>
      </div>
      <div className="Home__reviews">
        <h2 className="Home__reviews-title">OUR HAPPY CUSTOMERS</h2>
        <ReviewList />
      </div>
    </div>
  );
};

export default Home;
