import PromoBanner from "../../ui/PromoBanner/PromoBanner";
import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <PromoBanner />
      <div className="footer__columns">
        <div className="footer__col footer__col-main">
          <h4 className="footer__col__brand">SHOP.CO</h4>
          <p className="footer__col__subtitle">
            We have clothes that suits your style and which you're proud to
            wear. From women to men.
          </p>
          <div className="footer__col__socials" aria-label="Socials">
            <img
              src="/src/assets/images/socials/twitter-logo.png"
              alt="twitter-logo"
              className="footer__col__socials-img"
            />
            <img
              src="/src/assets/images/socials/facebook-logo.png"
              alt="facebook-logo"
              className="footer__col__socials-img"
            />
            <img
              src="/src/assets/images/socials/instagram-logo.png"
              alt="instagram-logo"
              className="footer__col__socials-img"
            />
            <img
              src="/src/assets/images/socials/git-logo.png"
              alt="git-logo"
              className="footer__col__socials-img"
            />
          </div>
        </div>
        <div className="footer__col">
          <h5 className="footer__col__title">COMPANY</h5>
          <ul className="footer__col__list">
            <li>About</li>
            <li>Features</li>
            <li>Works</li>
            <li>Career</li>
          </ul>
        </div>
        <div className="footer__col">
          <h5 className="footer__col__title">HELP</h5>
          <ul className="footer__col__list">
            <li>Customer Support</li>
            <li>Delivery Details</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer__col">
          <h5 className="footer__col__title">FAQ</h5>
          <ul className="footer__col__list">
            <li>Account</li>
            <li>Manage Deliveries</li>
            <li>Orders</li>
            <li>Payments</li>
          </ul>
        </div>
        <div className="footer__col">
          <h5 className="footer__col__title">Resources</h5>
          <ul className="footer__col__list">
            <li>Free eBooks</li>
            <li>Development Tutorial</li>
            <li>How to - Blog</li>
            <li>Youtube Playlist</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="footer__bottom__credit">
          Shop.co © 2000-2023. All Rights Reserved
        </div>
        <div className="footer__bottom__payments" aria-label="Payments">
          <img
            src="/src/assets/images/socials/Visa-logo.png"
            alt="visa-logo"
            className="footer__bottom__payments-card"
          />
          <img
            src="/src/assets/images/socials/mastercard-logo.png"
            alt="mastercard-logo"
            className="footer__bottom__payments-card"
          />
          <img
            src="/src/assets/images/socials/PayPal-logo.png"
            alt="PayPal-logo"
            className="footer__bottom__payments-card"
          />
          <img
            src="/src/assets/images/socials/apple-Pay-logo.png"
            alt="apple-Pay-logo"
            className="footer__bottom__payments-card"
          />
          <img
            src="/src/assets/images/socials/google-Pay-logo.png"
            alt="google-Pay-logo"
            className="footer__bottom__payments-card"
          />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
