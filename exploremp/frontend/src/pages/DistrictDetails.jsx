import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPlaces } from "../api.js";
import CategoryFilter from "../components/CategoryFilter.jsx";
import PlaceCard from "../components/PlaceCard.jsx";
import SearchBar from "../components/SearchBar.jsx";

function DistrictDetails() {
  const { district = "" } = useParams();
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      setStatus("loading");
      fetchPlaces({
        district,
        category,
        search: search.trim(),
        signal: controller.signal,
      })
        .then((data) => {
          setPlaces(data);
          setStatus("ready");
        })
        .catch((error) => {
          if (error.name !== "AbortError") setStatus("error");
        });
    }, 250);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [category, district, search]);

  return (
    <section className="district-page">
      <div className="district-page__hero">
        <div className="district-page__hero-inner">
          <Link to="/" className="district-page__back">
            <span aria-hidden="true">←</span> All districts
          </Link>
          <span className="district-page__eyebrow">EXPLORE MADHYA PRADESH</span>
          <h1>{district}</h1>
          <p>
            Discover memorable places, local landmarks, and experiences across{" "}
            {district} district.
          </p>
          <div className="district-page__search">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          {status === "ready" && (
            <div className="district-page__summary" aria-live="polite">
              <span>{places.length}</span>
              {places.length === 1 ? " place to explore" : " places to explore"}
            </div>
          )}
        </div>
      </div>

      <div className="district-page__content">
        <div className="district-page__section-heading">
          <div>
            <span className="places-heading__eyebrow">FIND YOUR EXPERIENCE</span>
            <h2>Places in {district}</h2>
          </div>
          <Link to="/" className="district-page__change-link">
            Choose another district <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <CategoryFilter active={category} onSelect={setCategory} />

        {status === "loading" && (
          <p className="state-message">Finding places in {district}...</p>
        )}
        {status === "error" && (
          <p className="state-message state-message--error">
            Couldn't load places. Make sure the backend is running and try again.
          </p>
        )}
        {status === "ready" && places.length === 0 && (
          <p className="state-message">
            No places match your search in {district}. Try another category or search.
          </p>
        )}
        {status === "ready" && places.length > 0 && (
          <div className="place-grid">
            {places.map((place) => (
              <PlaceCard key={place._id} place={place} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default DistrictDetails;
