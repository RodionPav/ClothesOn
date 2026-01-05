import "./ProductCard.scss";



export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="product-card__image"
        />
      </div>
      <div className="product-card__body">
        <div className="product-card__title">{item.title}</div>
        <div className="product-card__prices">
          <span className="product-card__price">{item.price}</span>
          {item.oldPrice && (
            <span className="product-card__old-price">{item.oldPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
