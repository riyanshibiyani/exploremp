const express = require("express");
const router = express.Router();
const Place = require("../models/Place");
const mongoose = require("mongoose");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/places
// Supports optional query params: ?category=Nature, ?district=Bhopal, and ?search=fort
router.get("/", async (req, res) => {
  try {
    const { category, search, district } = req.query;
    const filter = {};
    if (district && district !== "All") {
      filter.district = {
        $regex: `^${escapeRegex(String(district).trim())}$`,
        $options: "i",
      };
    }
    if (category && category !== "All") {
      filter.category = category;
    }

    if (search) {
      const searchPattern = { $regex: escapeRegex(String(search).trim()), $options: "i" };
      filter.$and = [{
        $or: [
          { name: searchPattern },
          { location: searchPattern },
          { district: searchPattern },
          { shortDescription: searchPattern },
          { fullDescription: searchPattern },
        ],
      }];
    }

    const places = await Place.find(filter)
      .select("name location district category shortDescription image imageSource rating")
      .sort({ createdAt: -1 });
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch places", error: err.message });
  }
});

// GET /api/places/:id
router.get("/:id", async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch place", error: err.message });
  }
});

// POST /api/places  (handy for adding new places while developing)
router.post("/", async (req, res) => {
  try {
    const place = new Place(req.body);
    const saved = await place.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Failed to create place", error: err.message });
  }
});

// PUT /api/places/:id
router.put("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid place ID" });
  }

  const fields = [
    "name",
    "location",
    "district",
    "category",
    "shortDescription",
    "fullDescription",
    "image",
    "imageSource",
    "rating",
    "openingTime",
    "entryFee",
  ];
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const updates = Object.fromEntries(
    fields
      .filter((field) => Object.hasOwn(body, field))
      .map((field) => [field, body[field]])
  );

  try {
    const place = await Place.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.json(place);
  } catch (err) {
    res.status(400).json({ message: "Failed to update place", error: err.message });
  }
});

module.exports = router;
