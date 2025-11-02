import React from "react";
import "../styles/StarRating.css";

function StarRating({ rating, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="star-rating" role="radiogroup" aria-label="Star rating">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= rating ? "star selected" : "star"}
          aria-checked={star === rating}
          role="radio"
          onClick={() => onChange(star)}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default StarRating;
