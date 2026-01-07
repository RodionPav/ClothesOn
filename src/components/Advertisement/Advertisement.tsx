import "./Advertisement.scss";
import React from "react";

export default function Advertisement() {
  const [hidden, setHidden] = React.useState(false);
  const [closing, setClosing] = React.useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setHidden(true), 300); 
  };

  if (hidden) return null;

  return (
    <div className={`Advertisement ${closing ? "Advertisement--closing" : ""}`}>
      <div className="Advertisement__wrapper">
        <div className="Advertisement-text">
          Sign up and get 20% off to your first order.
        </div>
        <a href="#!" className="Advertisement-link">
          Sign Up Now
        </a>
        <button
          aria-label="Скрыть рекламу"
          className="Advertisement-close"
          onClick={handleClose}
        >
          ×
        </button>
      </div>
    </div>
  );
}