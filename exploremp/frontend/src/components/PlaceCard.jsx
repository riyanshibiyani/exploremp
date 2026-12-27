import { Link } from "react-router-dom";
import StarRating from "./StarRating.jsx";
import FavoriteButton from "./FavoriteButton.jsx";
import { useTripPlan } from "../context/TripPlanContext.jsx";

function PlaceCard({ place }) {
  const { itinerary, toggleItinerary } = useTripPlan();
  const isPlanned = itinerary.some((item) => item.place._id === place._id);

  return (
    <article className="place-card">
      <div className="place-card__image-wrap">
        <img src={place.image || "https://via.placeholder.com/300x200?text=No+Image"} alt={place.name} loading="lazy" />
        <span className={`place-card__badge place-card__badge--${place.category.toLowerCase()}`}>
          {place.category}
        </span>
        <FavoriteButton place={place} compact />
        <span className="place-card__image-location">
          <span aria-hidden="true">⌖</span> {place.district} · Madhya Pradesh
        </span>
      </div>
      <div className="place-card__body">
        <h3>{place.name}</h3>
        <p className="place-card__location"><span aria-hidden="true">⌖</span> {place.location}</p>
        <p className="place-card__desc">{place.shortDescription}</p>
        <div className="place-card__footer">
          <StarRating rating={place.rating} />
          {place.imageSource && (
            <span className="place-card__image-credit">Photo: Wikimedia Commons</span>
          )}
        </div>
        <button
          type="button"
          className={`place-card__plan-button ${isPlanned ? "is-planned" : ""}`}
          aria-pressed={isPlanned}
          onClick={() => toggleItinerary(place)}
        >
          <span aria-hidden="true">{isPlanned ? "✓" : "+"}</span>
          {isPlanned ? "Added to My Trip" : "Add to My Trip"}
        </button>
        <Link
          to={`/places/${place._id}`}
          className="place-card__details-link"
          aria-label={`Explore details for ${place.name}`}
        >
          <span>Explore details</span><span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default PlaceCard;
