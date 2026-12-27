import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPlaceById } from "../api.js";
import StarRating from "../components/StarRating.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";
import { useTripPlan } from "../context/TripPlanContext.jsx";

function PlaceDetails() {
  const { id } = useParams();
  const { itinerary, toggleItinerary } = useTripPlan();
  const [place, setPlace] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    fetchPlaceById(id)
      .then((data) => {
        setPlace(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  if (status === "loading") {
    return <p className="state-message">Loading place details...</p>;
  }

  if (status === "error" || !place) {
    return (
      <div className="details-error">
        <p className="state-message state-message--error">We couldn't find that place.</p>
        <Link to="/" className="back-link">
          ← Back to all places
        </Link>
      </div>
    );
  }

  return (
    <article className="place-details">
      <Link to="/" className="back-link">
        ← Back to all places
      </Link>

      <div className="place-details__image-wrap">
        <img src={place.image} alt={place.name} />
        <span
          className={`place-card__badge place-card__badge--${place.category.toLowerCase()}`}
        >
          {place.category}
        </span>
      </div>

      <div className="place-details__body">
        <h1>{place.name}</h1>
        <p className="place-details__location">📍 {place.location}</p>
        <p className="place-details__district">{place.district}, Madhya Pradesh</p>
        <div className="place-details__save-actions">
          <FavoriteButton place={place} />
          <button
            type="button"
            className={`place-details__plan-button ${itinerary.some((item) => item.place._id === place._id) ? "is-planned" : ""}`}
            aria-pressed={itinerary.some((item) => item.place._id === place._id)}
            onClick={() => toggleItinerary(place)}
          >
            {itinerary.some((item) => item.place._id === place._id)
              ? "✓ Added to My Trip"
              : "+ Add to My Trip"}
          </button>
        </div>
        <div className="place-details__map-actions">
          <a
            className="place-details__map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${place.name}, ${place.location}`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            View on Google Maps
          </a>
          <a
            className="place-details__directions-link"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
              `${place.name}, ${place.location}`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </a>
        </div>
        <StarRating rating={place.rating} size={20} />

        <h2 className="place-details__section-title">About this place</h2>
        <p className="place-details__desc">
          {place.fullDescription || place.shortDescription}
        </p>
        {place.imageSource && (
          <p className="place-details__image-credit">
            Photo source:{" "}
            <a href={place.imageSource} target="_blank" rel="noreferrer">
              Wikimedia Commons
            </a>
          </p>
        )}

        <h2 className="place-details__section-title">Visitor information</h2>
        <div className="place-details__meta">
          <div>
            <span className="place-details__meta-label">Timings</span>
            <span className="place-details__meta-value">
              {place.openingTime || "Please confirm with the venue before visiting."}
            </span>
          </div>
          <div>
            <span className="place-details__meta-label">Entry fee</span>
            <span className="place-details__meta-value">
              {place.entryFee || "Not listed; please confirm with the venue before visiting."}
            </span>
          </div>
          <div>
            <span className="place-details__meta-label">Location</span>
            <span className="place-details__meta-value">
              {place.location}, {place.district}, Madhya Pradesh
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PlaceDetails;
