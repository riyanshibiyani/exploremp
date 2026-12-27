import { Link } from "react-router-dom";
import { useTripPlan } from "../context/TripPlanContext.jsx";

function Navbar() {
  const { favorites } = useTripPlan();

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        <span className="navbar__mark">MP</span>
        <span className="navbar__name">
          Explore<em>MP</em>
        </span>
      </Link>
      <nav className="navbar__links" aria-label="Main navigation">
        <Link to="/" className="navbar__link">Explore</Link>
        <Link to="/my-trip" className="navbar__trip-link">
          <span aria-hidden="true">♡</span>
          <span>My Trip</span>
          {favorites.length > 0 && (
            <span className="navbar__trip-count">{favorites.length}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
