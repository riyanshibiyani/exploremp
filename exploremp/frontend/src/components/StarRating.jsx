function StarRating({ rating, size = 16 }) {
  const rounded = Math.round(rating);

  return (
    <div className="star-rating" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={n <= rounded ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className="star-rating__star"
        >
          <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76" />
        </svg>
      ))}
      <span className="star-rating__value">{rating.toFixed(1)}</span>
    </div>
  );
}

export default StarRating;
