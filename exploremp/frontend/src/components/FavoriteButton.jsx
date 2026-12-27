import { useTripPlan } from "../context/TripPlanContext.jsx";

function FavoriteButton({ place, compact = false }) {
  const { favorites, toggleFavorite } = useTripPlan();
  const isSaved = favorites.some((item) => item._id === place._id);

  return (
    <button
      type="button"
      className={`favorite-button ${compact ? "favorite-button--compact" : ""} ${isSaved ? "is-saved" : ""}`}
      aria-label={`${isSaved ? "Remove" : "Save"} ${place.name} ${isSaved ? "from" : "to"} wishlist`}
      aria-pressed={isSaved}
      onClick={() => toggleFavorite(place)}
    >
      <span aria-hidden="true">{isSaved ? "♥" : "♡"}</span>
      {!compact && <span>{isSaved ? "Saved" : "Save place"}</span>}
    </button>
  );
}

export default FavoriteButton;
