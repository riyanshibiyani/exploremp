const CATEGORIES = [
  { name: "All", icon: "✦", description: "Everything" },
  { name: "Historical", icon: "⌂", description: "Heritage & history" },
  { name: "Nature", icon: "❧", description: "Lakes & landscapes" },
  { name: "Religious", icon: "✺", description: "Temples & sacred sites" },
  { name: "Adventure", icon: "↗", description: "Trails & wildlife" },
];

function CategoryFilter({ active, onSelect }) {
  return (
    <div className="category-filter-wrap">
      <div className="category-filter__intro">
        <span className="category-filter__eyebrow">CHOOSE YOUR EXPERIENCE</span>
        <p>What kind of journey are you in the mood for?</p>
      </div>
      <div className="category-filter" role="tablist" aria-label="Filter by category">
      {CATEGORIES.map(({ name, icon, description }) => (
        <button
          key={name}
          type="button"
          role="tab"
          aria-selected={active === name}
          className={`category-pill category-pill--${name.toLowerCase()} ${
            active === name ? "is-active" : ""
          }`}
          onClick={() => onSelect(name)}
        >
          <span className="category-pill__icon" aria-hidden="true">{icon}</span>
          <span className="category-pill__copy">
            <strong>{name === "All" ? "All places" : name}</strong>
            <span>{description}</span>
          </span>
        </button>
      ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
