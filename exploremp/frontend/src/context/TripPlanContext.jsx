import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "exploremp-trip-plan";
const TripPlanContext = createContext(null);

function readSavedPlan() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { favorites: [], itinerary: [] };

    const parsed = JSON.parse(saved);
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : [],
    };
  } catch (error) {
    console.error("Couldn't read the saved ExploreMP trip plan:", error);
    return { favorites: [], itinerary: [] };
  }
}

export function TripPlanProvider({ children }) {
  const [plan, setPlan] = useState(readSavedPlan);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
      setStorageError("");
    } catch (error) {
      console.error("Couldn't save the ExploreMP trip plan:", error);
      setStorageError("Your browser couldn't save trip changes. Check its storage settings.");
    }
  }, [plan]);

  function toggleFavorite(place) {
    setPlan((current) => {
      const exists = current.favorites.some((item) => item._id === place._id);
      return {
        ...current,
        favorites: exists
          ? current.favorites.filter((item) => item._id !== place._id)
          : [...current.favorites, place],
      };
    });
  }

  function toggleItinerary(place) {
    setPlan((current) => {
      const exists = current.itinerary.some((item) => item.place._id === place._id);
      return {
        ...current,
        itinerary: exists
          ? current.itinerary.filter((item) => item.place._id !== place._id)
          : [...current.itinerary, { place, day: 1 }],
      };
    });
  }

  function addItineraryPlaces(places) {
    setPlan((current) => {
      const existingIds = new Set(current.itinerary.map((item) => item.place._id));
      const additions = places
        .filter(({ place }) => !existingIds.has(place._id))
        .map(({ place, day }) => ({ place, day: Number(day) }));
      if (additions.length === 0) return current;
      return { ...current, itinerary: [...current.itinerary, ...additions] };
    });
  }

  function setPlaceDay(placeId, day) {
    setPlan((current) => ({
      ...current,
      itinerary: current.itinerary.map((item) =>
        item.place._id === placeId ? { ...item, day: Number(day) } : item
      ),
    }));
  }

  const value = useMemo(
    () => ({
      favorites: plan.favorites,
      itinerary: plan.itinerary,
      storageError,
      toggleFavorite,
      toggleItinerary,
      addItineraryPlaces,
      setPlaceDay,
    }),
    [plan, storageError]
  );

  return <TripPlanContext.Provider value={value}>{children}</TripPlanContext.Provider>;
}

export function useTripPlan() {
  const context = useContext(TripPlanContext);
  if (!context) {
    throw new Error("useTripPlan must be used within a TripPlanProvider.");
  }
  return context;
}
