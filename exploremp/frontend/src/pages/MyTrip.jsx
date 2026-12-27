import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchPlaces } from "../api.js";
import PlaceCard from "../components/PlaceCard.jsx";
import { DISTRICTS } from "../components/DistrictFilter.jsx";
import { useTripPlan } from "../context/TripPlanContext.jsx";

const DAY_OPTIONS = [1, 2, 3, 4, 5, 6, 7];
const TRIP_CATEGORIES = ["All", "Nature", "Historical", "Religious", "Adventure"];

function MyTrip() {
  const {
    favorites,
    itinerary,
    setPlaceDay,
    toggleFavorite,
    toggleItinerary,
    addItineraryPlaces,
  } = useTripPlan();
  const [district, setDistrict] = useState("Bhopal");
  const [duration, setDuration] = useState(1);
  const [category, setCategory] = useState("All");
  const [suggestions, setSuggestions] = useState([]);
  const [plannerStatus, setPlannerStatus] = useState("idle");
  const [plannerMessage, setPlannerMessage] = useState("");
  const days = [...new Set(itinerary.map((item) => item.day))].sort((a, b) => a - b);

  async function generateItinerary(event) {
    event.preventDefault();
    if (!DISTRICTS.includes(district)) {
      setSuggestions([]);
      setPlannerStatus("error");
      setPlannerMessage("Choose a district from the list.");
      return;
    }

    setPlannerStatus("loading");
    setPlannerMessage("");
    try {
      const places = await fetchPlaces({ district, category });
      const plannedPlaces = [...places]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, Number(duration) * 2)
        .map((place, index) => ({ place, day: Math.floor(index / 2) + 1 }));
      setSuggestions(plannedPlaces);
      setPlannerStatus("ready");
      if (plannedPlaces.length === 0) {
        setPlannerMessage(`No matching places found in ${district}. Try another district or travel style.`);
      }
    } catch (error) {
      setPlannerStatus("error");
      setPlannerMessage("Couldn't generate a plan. Check your connection and try again.");
      console.error("Couldn't generate a trip itinerary:", error);
    }
  }

  return (
    <section className="my-trip">
      <header className="my-trip__hero">
        <div className="my-trip__hero-inner">
          <span className="my-trip__eyebrow">YOUR PERSONAL TRAVEL BOARD</span>
          <h1>My Trip</h1>
          <p>Save the places you love and shape them into a simple day-by-day plan.</p>
          <div className="my-trip__stats">
            <span><strong>{favorites.length}</strong> saved places</span>
            <span><strong>{itinerary.length}</strong> on your itinerary</span>
          </div>
        </div>
      </header>

      <div className="my-trip__content">
        <section className="trip-builder" aria-labelledby="trip-builder-title">
          <span className="places-heading__eyebrow">YOUR MINI-ITINERARY, IN SECONDS</span>
          <h2 id="trip-builder-title">Smart trip builder</h2>
          <p>Choose a district and travel style. We’ll suggest top-rated stops, grouped two per day.</p>
          <form className="trip-builder__form" onSubmit={generateItinerary}>
            <label>
              District
              <input
                list="trip-districts"
                value={district}
                onChange={(event) => setDistrict(event.target.value)}
                required
                aria-label="Trip district"
              />
              <datalist id="trip-districts">
                {DISTRICTS.map((name) => <option value={name} key={name} />)}
              </datalist>
            </label>
            <label>
              Trip length
              <select value={duration} onChange={(event) => setDuration(event.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <option value={day} key={day}>{day} {day === 1 ? "day" : "days"}</option>
                ))}
              </select>
            </label>
            <label>
              Travel style
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {TRIP_CATEGORIES.map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
            </label>
            <button type="submit" disabled={plannerStatus === "loading"}>
              {plannerStatus === "loading" ? "Building…" : "Build my plan"}
            </button>
          </form>
          {plannerMessage && <p className="trip-builder__message" role="status">{plannerMessage}</p>}
          {plannerStatus === "ready" && suggestions.length > 0 && (
            <div className="trip-builder__preview" aria-live="polite">
              {suggestions.map(({ place, day }) => (
                <div className="trip-builder__stop" key={place._id}>
                  <span>Day {day}</span>
                  <strong>{place.name}</strong>
                  <small>{place.category} · ★ {place.rating}</small>
                </div>
              ))}
              <button
                type="button"
                className="trip-builder__add"
                onClick={() => {
                  const existingIds = new Set(itinerary.map((item) => item.place._id));
                  const newStops = suggestions.filter(({ place }) => !existingIds.has(place._id)).length;
                  addItineraryPlaces(suggestions);
                  setPlannerMessage(
                    newStops > 0
                      ? `${newStops} new ${newStops === 1 ? "stop" : "stops"} added to your itinerary. Existing planned places were kept.`
                      : "These stops are already in your itinerary."
                  );
                }}
              >
                Add stops to My Trip
              </button>
            </div>
          )}
        </section>

        <section className="my-trip__section" aria-labelledby="itinerary-title">
          <div className="my-trip__section-heading">
            <div>
              <span className="places-heading__eyebrow">MAKE IT A JOURNEY</span>
              <h2 id="itinerary-title">Your itinerary</h2>
            </div>
            {itinerary.length > 0 && (
              <span className="my-trip__count">{itinerary.length} planned</span>
            )}
          </div>

          {itinerary.length === 0 ? (
            <div className="my-trip__empty">
              <span className="my-trip__empty-mark" aria-hidden="true">✦</span>
              <h3>Your trip is ready to take shape</h3>
              <p>Use “Add to trip” on any place to start planning your days.</p>
              <Link to="/" className="place-details__map-link">Explore places</Link>
            </div>
          ) : (
            <div className="itinerary-days">
              {days.map((day) => (
                <section className="itinerary-day" key={day}>
                  <div className="itinerary-day__heading">
                    <span className="itinerary-day__number">{String(day).padStart(2, "0")}</span>
                    <div>
                      <span className="places-heading__eyebrow">YOUR JOURNEY</span>
                      <h3>Day {day}</h3>
                    </div>
                  </div>
                  <div className="itinerary-day__places">
                    {itinerary.filter((item) => item.day === day).map(({ place }) => (
                      <article className="itinerary-place" key={place._id}>
                        <img src={place.image} alt="" loading="lazy" />
                        <div className="itinerary-place__copy">
                          <span>{place.district} · {place.category}</span>
                          <h4>{place.name}</h4>
                          <Link to={`/places/${place._id}`}>View details <span aria-hidden="true">↗</span></Link>
                        </div>
                        <label className="itinerary-place__day">
                          <span>Move to</span>
                          <select
                            value={day}
                            aria-label={`Move ${place.name} to day`}
                            onChange={(event) => setPlaceDay(place._id, event.target.value)}
                          >
                            {DAY_OPTIONS.map((option) => (
                              <option value={option} key={option}>Day {option}</option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          className="itinerary-place__remove"
                          aria-label={`Remove ${place.name} from itinerary`}
                          onClick={() => toggleItinerary(place)}
                        >
                          ×
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>

        <section className="my-trip__section my-trip__saved" aria-labelledby="saved-places-title">
          <div className="my-trip__section-heading">
            <div>
              <span className="places-heading__eyebrow">KEEP YOUR INSPIRATION</span>
              <h2 id="saved-places-title">Saved places</h2>
            </div>
            {favorites.length > 0 && <span className="my-trip__count">{favorites.length} saved</span>}
          </div>
          {favorites.length === 0 ? (
            <div className="my-trip__empty my-trip__empty--compact">
              <span className="my-trip__empty-mark" aria-hidden="true">♡</span>
              <h3>No saved places yet</h3>
              <p>Tap the heart on a place card to keep it here for later.</p>
              <Link to="/" className="place-details__map-link">Find places to save</Link>
            </div>
          ) : (
            <div className="place-grid">
              {favorites.map((place) => (
                <div className="my-trip__favorite" key={place._id}>
                  <PlaceCard place={place} />
                  <div className="my-trip__favorite-actions">
                    <button
                      type="button"
                      className="my-trip__action"
                      onClick={() => toggleItinerary(place)}
                    >
                      {itinerary.some((item) => item.place._id === place._id)
                        ? "Remove from trip"
                        : "Add to trip"}
                    </button>
                    <button
                      type="button"
                      className="my-trip__action my-trip__action--remove"
                      onClick={() => toggleFavorite(place)}
                    >
                      Remove saved place
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

export default MyTrip;
