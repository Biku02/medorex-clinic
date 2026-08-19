import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, size = 14, showValue = true, reviewsCount }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={star <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-navy-100 text-navy-100"}
          />
        ))}
      </div>
      {showValue && <span className="text-xs font-semibold text-navy-600">{rating}</span>}
      {reviewsCount != null && <span className="text-xs text-navy-400">({reviewsCount})</span>}
    </div>
  );
}
