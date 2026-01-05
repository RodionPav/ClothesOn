import "./ReviewCard.scss";

export default function ReviewCard({ review }) {
  const rating = Number(review.rating) || 0;
  return (
    <div
      className="review-card"
      aria-label={`Review by ${review.name} with ${rating} stars`}
    >
      <div className="review-card__header">
        <span className="review-card__name">{review.name}</span>
        <span className="review-card__stars" aria-label={`${rating} out of 5`}>
          {Array.from({ length: rating }).map((_, idx) => (
            <span key={idx} className="star filled">
              ★
            </span>
          ))}
        </span>
      </div>
      <p className="review-card__text">{review.text}</p>
    </div>
  );
}
