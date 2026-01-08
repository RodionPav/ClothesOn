import "./Header.scss";
import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
import loopIcon from "../../../public/home/loop.svg";
import profileIcon from "../../../public/home/profile.svg";
import cartIcon from "../../../public/home/cart.svg";

function Header() {
  // const cart = useSelector((state) => state.cart);
  return (
    <header className="header">
      <div className="header__wrapper">
        <a className="logo">SHOP.CO</a>
        <nav className="header__menu">
          <ul className="header__links__list">
            <li className="header__links__list-item">
              <Link to="/">Shop</Link>
            </li>
            <li className="header__links__list-item">
              <Link to="/category">On Sale</Link>
            </li>
            <li className="header__links__list-item">
              <Link to="/category">New Arrivals</Link>
            </li>
            <li className="header__links__list-item">
              <Link to="/category">Brands</Link>
            </li>
          </ul>
        </nav>
        <form className="search" aria-label="Search form" role="search">
          <label className="search__label">
            <img src={loopIcon} className="search__input-img" />
            <input
              id="search-input"
              className="search__input"
              type="text"
              placeholder="Search for products…"
            />
          </label>
        </form>
        <ul className="header__profile_list">
          <img src={profileIcon} className="header__profile_list-img" />
          <Link to="/cart">
            <img src={cartIcon} className="header__profile_list-img" />
          </Link>
        </ul>
      </div>
    </header>
  );
}

export default Header;
