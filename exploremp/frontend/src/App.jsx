import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import MyTrip from "./pages/MyTrip.jsx";
import DistrictDetails from "./pages/DistrictDetails.jsx";
import PlaceDetails from "./pages/PlaceDetails.jsx";
import { TripPlanProvider, useTripPlan } from "./context/TripPlanContext.jsx";

function AppContent() {
  const { storageError } = useTripPlan();

  return (
    <div className="app">
      <Navbar />
      {storageError && <p className="storage-notice" role="alert">{storageError}</p>}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/districts/:district" element={<DistrictDetails />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route path="/my-trip" element={<MyTrip />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>ExploreMP <span aria-hidden="true">✦</span> Find your own Madhya Pradesh</p>
        <Link to="/" className="site-footer__link">Explore places</Link>
      </footer>
    </div>
  );
}

function App() {
  return (
    <TripPlanProvider>
      <AppContent />
    </TripPlanProvider>
  );
}

export default App;
