import ReviewCard from "../../ui/ReviewCard/ReviewCard";
import "./ReviewList.scss";

const sampleReviews = [
  {
    id: 1,
    name: "Sarah M.",
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co.",
  },
  {
    id: 2,
    name: "Patrick K.",
    rating: 4,
    text: " From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    id: 3,
    name: "Ana F.",
    rating: 3,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    id: 4,
    name: "Ana F.",
    rating: 3,
    text: "that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    id: 5,
    name: "Ana F.",
    rating: 3,
    text: "to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
];

export default function ReviewList({ reviews = sampleReviews }) {
  return (
    <div className="review-list" aria-label="Review">
      <div className="review-list__track">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
