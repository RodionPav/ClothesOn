import React, { useState } from "react";
import "./PromoBanner.scss";
import MainButton from "../MainButton/MainButton";

function PromoBanner() {
  const handleClick = () => {
    console.log("Клик по кнопке");
  }; //!!!
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (ok) {
      setSubmitted(true);
      setError("");
      // запрос на сервер
    } else {
      setError("Пожалуйста, введите корректный email.");
    }
  };

  return (
    <div className="promo-banner" aria-label="Подписка на рассылку">
      <div className="banner__content">
        <div className="banner__content-text">
          Stay up to date about our latest offers
        </div>
        <form
          className="banner__content-form"
          onSubmit={handleSubmit}
          aria-label="Подписаться"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email"
            required
          />
          <MainButton
            className="Home__welcome__main__button"
            onClick={handleClick}
            variant="secondary"
            size="md"
            ariaLabel="Подписаться"
          >
            Subscribe to Newsletter
          </MainButton>
        </form>
      </div>
      {error && (
        <div className="banner__content-form-error" role="alert">
          {error}
        </div>
      )}
      {submitted && (
        //!!!
        <></>
      )}
    </div>
  );
}

export default PromoBanner;
