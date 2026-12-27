const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    district: { type: String, required: true, default: "Unknown" },
    category: {
      type: String,
      required: true,
      enum: ["Historical", "Nature", "Religious", "Adventure"],
    },
    shortDescription: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    imageSource: {
      type: String,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    openingTime: {
      type: String,
      required: true,
    },
    entryFee: {
      type: String,
      trim: true,
      default: "Not listed; please confirm with the venue before visiting.",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Place", placeSchema);
