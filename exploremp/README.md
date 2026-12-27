# ExploreMP — Tourist Place Discovery Website

A simple MERN-stack website to discover tourist places in Madhya Pradesh, built as a college minor project.

## Tech Stack
- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

## Project Structure
```
exploremp/
├── backend/
│   ├── models/Place.js       # Mongoose schema
│   ├── routes/places.js      # API routes
│   ├── server.js             # Express app entry point
│   ├── seed.js                # Tourist place data seeder
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/        # Navbar, SearchBar, CategoryFilter, PlaceCard, StarRating
    │   ├── pages/              # Home, PlaceDetails
    │   ├── api.js              # Fetch helpers
    │   ├── App.jsx
    │   └── index.css
    └── .env.example
```

## Setup & Run

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally (or a MongoDB Atlas connection string)

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run seed               # adds/updates the curated places in your MongoDB database
npm run dev                 # starts the API on http://localhost:5000
```

### 3. Frontend
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env      # edit VITE_API_URL if your backend runs elsewhere
npm run dev                 # starts the site on http://localhost:5173
```

Visit **http://localhost:5173** in your browser.

## API Endpoints
| Method | Endpoint                          | Description                              |
|--------|------------------------------------|-------------------------------------------|
| GET    | `/api/places`                     | List all places                           |
| GET    | `/api/places?category=Nature`     | Filter by category                        |
| GET    | `/api/places?district=Bhopal`     | Filter by district                        |
| GET    | `/api/places?search=fort`         | Search names, districts, locations, and descriptions |
| GET    | `/api/places/:id`                 | Get one place's full details, including visitor information |
| POST   | `/api/places`                     | Add a community-submitted place (JSON body, see model) |
| PUT    | `/api/places/:id`                 | Update a place (JSON body, see model) |

Place listings return only the fields needed for browse cards; use the individual-place endpoint for full descriptions and visitor information.

## Notes for Presentation
- Categories: Historical, Nature, Religious, and Adventure — filter pills on district pages. Each place appears only in its assigned category, and a district may have no places in some categories.
- Browse all 55 current Madhya Pradesh districts. Selecting a district shows its places, which can then be filtered by category.
- Each place card shows image, name, location, short description, and a 1–5 star rating.
- Every place card has an **Explore details** button linking to a page with the full description, location, timings, entry-fee information, and Google Maps directions. Fees not verified in the catalog are clearly marked for confirmation with the venue.
- Save favorite places and add destinations to **My Trip**, where they can be organized into a day-by-day itinerary. Saved places and trip plans are kept in the current browser and do not require an account.
- The seed script includes a curated catalog of notable destinations across all 55 districts with distinct, attributed Wikimedia Commons photos. When an exact place photo is unavailable, it uses a unique category-related image. It adds or updates records without clearing other database entries; the catalog is not an exhaustive list of every local attraction.
- Fully responsive: card grid reflows from a single column on mobile to a multi-column grid on larger screens.
