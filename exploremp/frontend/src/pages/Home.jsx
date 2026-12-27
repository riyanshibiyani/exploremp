import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPlaces } from "../api.js";
import DistrictFilter from "../components/DistrictFilter.jsx";
import AddPlaceForm from "../components/AddPlaceForm.jsx";

const MOODS = [
  { name: "Nature", icon: "🌿", description: "Wild escapes" },
  { name: "Historical", icon: "🏛️", description: "Stories in stone" },
  { name: "Religious", icon: "🪷", description: "Peaceful places" },
  { name: "Adventure", icon: "🧭", description: "Make it thrilling" },
];

function Home() {
  const navigate = useNavigate();
  const [mood, setMood] = useState("All");
  const [destination, setDestination] = useState(null);
  const [pickerStatus, setPickerStatus] = useState("idle");
  const [pickerMessage, setPickerMessage] = useState("");

  function handleDistrictSelect(nextDistrict) {
    if (nextDistrict !== "All") {
      navigate(`/districts/${encodeURIComponent(nextDistrict)}`);
    }
  }

  async function pickDestination(nextMood = mood) {
    setMood(nextMood);
    setPickerStatus("loading");
    setPickerMessage("");
    try {
      const places = await fetchPlaces({ category: nextMood });
      if (places.length === 0) {
        setDestination(null);
        setPickerStatus("empty");
        setPickerMessage("No places found for that mood yet. Try another.");
        return;
      }
      setDestination(places[Math.floor(Math.random() * places.length)]);
      setPickerStatus("ready");
    } catch (error) {
      setPickerStatus("error");
      setPickerMessage("Couldn't find a destination. Check your connection and try again.");
      console.error("Couldn't pick a surprise destination:", error);
    }
  }

  return (
    <>
      <section className="hero">
        <a
          className="hero__image-credit"
          href="https://commons.wikimedia.org/wiki/File:Bhedaghat_(Marble_Rocks)_Near_Jabalpur.jpg"
          target="_blank"
          rel="noreferrer"
        >
          Photo: Anshikasjv12 / Wikimedia Commons (CC BY-SA 4.0)
        </a>
      </section>

      <section className="hero-intro" aria-labelledby="home-hero-title">
        <div className="hero__content">
          <a className="hero__cta" href="#district-browser">
            Choose a district <span aria-hidden="true">↓</span>
          </a>
          <span className="hero__eyebrow">✦ THE HEART OF INDIA</span>
          <h1 id="home-hero-title">
            Find your own <em>Madhya Pradesh</em>
          </h1>
          <p>
            Ancient wonders, wild landscapes, and unforgettable journeys — your
            next discovery starts here.
          </p>
          <div className="hero__highlights" aria-label="ExploreMP highlights">
            <div><strong>55</strong><span>districts</span></div>
            <div><strong>4</strong><span>ways to explore</span></div>
            <div><strong>180+</strong><span>places to discover</span></div>
          </div>
        </div>
      </section>

      <section className="mood-picker" aria-labelledby="mood-picker-title">
        <div className="mood-picker__intro">
          <span className="places-heading__eyebrow">THE DESTINATION ROULETTE</span>
          <h2 id="mood-picker-title">Not sure where to go?</h2>
          <p>Pick a travel mood and let Madhya Pradesh surprise you.</p>
          <div className="mood-picker__buttons">
            {MOODS.map(({ name, icon, description }) => (
              <button
                key={name}
                className={`mood-picker__button ${mood === name ? "is-active" : ""}`}
                type="button"
                disabled={pickerStatus === "loading"}
                aria-pressed={mood === name}
                onClick={() => pickDestination(name)}
              >
                <span aria-hidden="true">{icon}</span>
                <strong>{name}</strong>
                <small>{description}</small>
              </button>
            ))}
          </div>
          <button
            className="mood-picker__surprise"
            type="button"
            disabled={pickerStatus === "loading"}
            onClick={() => pickDestination(mood)}
          >
            {pickerStatus === "loading" ? "Finding your next adventure…" : "Surprise me ↗"}
          </button>
        </div>
        {pickerStatus === "ready" && destination && (
          <article className="mood-picker__result" aria-live="polite">
            <img src={destination.image} alt="" loading="lazy" />
            <div>
              <span>{destination.category} · {destination.district}</span>
              <h3>{destination.name}</h3>
              <p>{destination.shortDescription}</p>
              <button
                type="button"
                onClick={() => navigate(`/places/${destination._id}`)}
              >
                Explore this place <span aria-hidden="true">↗</span>
              </button>
            </div>
          </article>
        )}
        {(pickerStatus === "error" || pickerStatus === "empty") && (
          <p className="mood-picker__message" role="status">{pickerMessage}</p>
        )}
      </section>

      <section className="places-section">
        <div className="places-heading">
          <div>
            <span className="places-heading__eyebrow">EXPLORE BY DISTRICT</span>
            <h2>Choose where to begin</h2>
            <p className="places-heading__note">
              Select a district to open its own page with places, photos, and details.
            </p>
          </div>
        </div>

        <DistrictFilter active="All" onSelect={handleDistrictSelect} />
      </section>

      <AddPlaceForm />
    </>
  );
}

export default Home;
