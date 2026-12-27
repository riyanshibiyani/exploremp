import { useState } from "react";
import { submitPlace, updatePlace } from "../api.js";
import { DISTRICTS } from "./DistrictFilter.jsx";

const CATEGORIES = ["Historical", "Nature", "Religious", "Adventure"];

const INITIAL_PLACE = {
  name: "",
  district: "",
  category: "",
  location: "",
  shortDescription: "",
  fullDescription: "",
  image: "",
  imageSource: "",
  rating: "",
  openingTime: "",
  entryFee: "",
};

function AddPlaceForm() {
  const [place, setPlace] = useState(INITIAL_PLACE);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [savedPlace, setSavedPlace] = useState(null);
  const [editingId, setEditingId] = useState(null);

  function updateField(event) {
    const { name, value } = event.target;
    setPlace((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const payload = {
        ...place,
        rating: Number(place.rating),
      };
      const saved = editingId
        ? await updatePlace(editingId, payload)
        : await submitPlace(payload);
      setSavedPlace(saved);
      setEditingId(null);
      setPlace(INITIAL_PLACE);
      setStatus("success");
      setMessage(
        editingId
          ? `${saved.name} has been updated.`
          : `${saved.name} has been added and is now available to explore.`
      );
    } catch (error) {
      console.error("Couldn't save the submitted destination:", error);
      setStatus("error");
      setMessage(error.message);
    }
  }

  function startEditing() {
    setPlace({
      ...INITIAL_PLACE,
      ...savedPlace,
      rating: String(savedPlace.rating),
      imageSource: savedPlace.imageSource || "",
      entryFee: savedPlace.entryFee || "",
    });
    setEditingId(savedPlace._id);
    setStatus("idle");
    setMessage("");
  }

  function cancelEditing() {
    setPlace(INITIAL_PLACE);
    setEditingId(null);
    setStatus("success");
    setMessage(`${savedPlace.name} is unchanged.`);
  }

  return (
    <section className="community-submit" aria-labelledby="community-submit-title">
      <div className="community-submit__intro">
        <span className="places-heading__eyebrow">A PLACE YOU LOVE?</span>
        <h2 id="community-submit-title">Share it with fellow explorers</h2>
        <p>
          Add a local favorite or hidden gem to the ExploreMP community.
          Your destination will appear in the district listings after submission.
        </p>
      </div>

      {savedPlace && !editingId && (
        <div className="community-submit__saved">
          <span>Recently added: <strong>{savedPlace.name}</strong></span>
          <button type="button" onClick={startEditing}>Edit this place</button>
        </div>
      )}

      <form className="community-submit__form" onSubmit={handleSubmit}>
        <label>
          Place name
          <input name="name" value={place.name} onChange={updateField} required maxLength={120} />
        </label>
        <label>
          District
          <select name="district" value={place.district} onChange={updateField} required>
            <option value="" disabled>Select a district</option>
            {DISTRICTS.map((district) => (
              <option value={district} key={district}>{district}</option>
            ))}
          </select>
        </label>
        <label>
          Category
          <select name="category" value={place.category} onChange={updateField} required>
            <option value="" disabled>Select a category</option>
            {CATEGORIES.map((category) => (
              <option value={category} key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Location or address
          <input name="location" value={place.location} onChange={updateField} required maxLength={200} />
        </label>
        <label className="community-submit__wide">
          Short description
          <input
            name="shortDescription"
            value={place.shortDescription}
            onChange={updateField}
            required
            maxLength={240}
          />
        </label>
        <label className="community-submit__wide">
          More about this place
          <textarea
            name="fullDescription"
            value={place.fullDescription}
            onChange={updateField}
            required
            rows={4}
            maxLength={3000}
          />
        </label>
        <label>
          Photo URL
          <input name="image" type="url" value={place.image} onChange={updateField} required />
        </label>
        <label>
          Photo credit / source URL (optional)
          <input name="imageSource" type="url" value={place.imageSource} onChange={updateField} />
        </label>
        <label>
          Your rating
          <select name="rating" value={place.rating} onChange={updateField} required>
            <option value="" disabled>Rate from 1 to 5</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option value={rating} key={rating}>{rating} {rating === 1 ? "star" : "stars"}</option>
            ))}
          </select>
        </label>
        <label>
          Opening hours
          <input
            name="openingTime"
            value={place.openingTime}
            onChange={updateField}
            placeholder="Unknown — please confirm"
            required
            maxLength={160}
          />
        </label>
        <label className="community-submit__wide">
          Entry fee (optional)
          <input name="entryFee" value={place.entryFee} onChange={updateField} maxLength={160} />
        </label>

        <div className="community-submit__actions">
          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting"
              ? editingId ? "Saving changes…" : "Adding place…"
              : editingId ? "Save changes" : "Add this destination"}
          </button>
          {editingId && (
            <button
              type="button"
              className="community-submit__cancel"
              onClick={cancelEditing}
            >
              Cancel editing
            </button>
          )}
          {message && (
            <p className={`community-submit__message community-submit__message--${status}`} role="status">
              {message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

export default AddPlaceForm;
