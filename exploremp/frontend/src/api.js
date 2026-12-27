const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchPlaces({ category, search, district, signal } = {}) {
  const params = new URLSearchParams();
  if (category && category !== "All") params.append("category", category);
  if (district) params.append("district", district);
  if (search) params.append("search", search);

  const res = await fetch(`${API_URL}/places?${params.toString()}`, { signal });
  if (!res.ok) throw new Error("Failed to load places");
  return res.json();
}

export async function fetchPlaceById(id) {
  const res = await fetch(`${API_URL}/places/${id}`);
  if (!res.ok) throw new Error("Failed to load place");
  return res.json();
}

export async function submitPlace(place) {
  const res = await fetch(`${API_URL}/places`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(place),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || data.message || "Failed to add place");
  }
  return data;
}

export async function updatePlace(id, place) {
  const res = await fetch(`${API_URL}/places/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(place),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || data.message || "Failed to update place");
  }
  return data;
}
