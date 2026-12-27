require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const placesRouter = require("./routes/places");
const { seedPlaces } = require("./seed");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/exploremp";

app.use(cors());
app.use(express.json());

app.use("/api/places", placesRouter);

app.get("/", (req, res) => {
  res.send("ExploreMP API is running");
});

const startServer = async () => {
  let mongod;
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.warn("MongoDB connection failed, starting in-memory server:", err.message);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri);
    console.log("Connected to in-memory MongoDB");
  }
  await seedPlaces();
  console.log("Tourist place catalog is up to date");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
};

startServer();
