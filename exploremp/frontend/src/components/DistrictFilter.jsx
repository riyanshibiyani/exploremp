import { useState } from "react";

export const DISTRICTS = [
  "Agar Malwa",
  "Alirajpur",
  "Anuppur",
  "Ashoknagar",
  "Balaghat",
  "Barwani",
  "Betul",
  "Bhind",
  "Bhopal",
  "Burhanpur",
  "Chhatarpur",
  "Chhindwara",
  "Damoh",
  "Datia",
  "Dewas",
  "Dhar",
  "Dindori",
  "Guna",
  "Gwalior",
  "Harda",
  "Indore",
  "Jabalpur",
  "Jhabua",
  "Katni",
  "Khandwa",
  "Khargone",
  "Maihar",
  "Mandla",
  "Mauganj",
  "Mandsaur",
  "Morena",
  "Narmadapuram",
  "Narsinghpur",
  "Neemuch",
  "Niwari",
  "Pandhurna",
  "Panna",
  "Raisen",
  "Rajgarh",
  "Ratlam",
  "Rewa",
  "Sagar",
  "Satna",
  "Sehore",
  "Seoni",
  "Shahdol",
  "Shajapur",
  "Sheopur",
  "Shivpuri",
  "Sidhi",
  "Singrauli",
  "Tikamgarh",
  "Ujjain",
  "Umaria",
  "Vidisha",
];

function DistrictFilter({ active, onSelect }) {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const filteredDistricts = DISTRICTS.filter((district) =>
    district.toLowerCase().includes(search.trim().toLowerCase())
  );
  const featuredDistricts = ["Indore", "Bhopal", "Ujjain", "Jabalpur", "Gwalior", "Chhatarpur"];
  const showDistrictList = showAll || search.trim().length > 0;

  function selectDistrict(district) {
    onSelect(district);
    setSearch("");
    if (district === "All") setShowAll(true);
  }

  return (
    <section id="district-browser" className="district-browser" aria-labelledby="district-browser-title">
      <div className="district-browser__heading">
        <div>
          <span className="district-filter__label">YOUR NEXT JOURNEY</span>
          <h3 id="district-browser-title">Where would you like to go?</h3>
          <p>Pick a district to discover its places, photos, and local highlights.</p>
        </div>
        <label className="district-search">
          <span className="sr-only">Search districts</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search districts..."
            aria-label="Search districts"
          />
        </label>
      </div>

      {!search.trim() && (
        <div className="district-featured" aria-label="Popular districts">
          <button
            type="button"
            className={`district-featured__card district-featured__card--all ${active === "All" ? "is-active" : ""}`}
            aria-pressed={active === "All"}
            onClick={() => selectDistrict("All")}
          >
            <span className="district-featured__mark" aria-hidden="true">MP</span>
            <span className="district-featured__copy">
              <strong>All districts</strong>
              <span>Explore across Madhya Pradesh</span>
            </span>
            <span className="district-featured__arrow" aria-hidden="true">↗</span>
          </button>
          {featuredDistricts.map((district, index) => (
            <button
              type="button"
              key={district}
              className={`district-featured__card district-featured__card--${index % 3} ${active === district ? "is-active" : ""}`}
              aria-pressed={active === district}
              onClick={() => selectDistrict(district)}
            >
              <span className="district-featured__mark" aria-hidden="true">
                {district.slice(0, 2).toUpperCase()}
              </span>
              <span className="district-featured__copy">
                <strong>{district}</strong>
                <span>Discover the district</span>
              </span>
              <span className="district-featured__arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      )}

      <div className="district-browser__all">
        {!search.trim() && (
          <button
            type="button"
            className="district-browser__toggle"
            aria-expanded={showAll}
            onClick={() => setShowAll((current) => !current)}
          >
            <span>{showAll ? "Show popular districts" : "Browse all 55 districts"}</span>
            <span aria-hidden="true">{showAll ? "−" : "+"}</span>
          </button>
        )}
        {showDistrictList && (
          <div className="district-list" aria-label="Madhya Pradesh districts">
            <button
              type="button"
              className={`district-option ${active === "All" ? "is-active" : ""}`}
              aria-pressed={active === "All"}
              onClick={() => selectDistrict("All")}
            >
              All districts
            </button>
            {filteredDistricts.map((district) => (
              <button
                type="button"
                key={district}
                className={`district-option ${active === district ? "is-active" : ""}`}
                aria-pressed={active === district}
                onClick={() => selectDistrict(district)}
              >
                {district}
              </button>
            ))}
            {filteredDistricts.length === 0 && (
              <p className="district-list__empty">No districts match “{search}”.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default DistrictFilter;
