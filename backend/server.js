const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const courseRoutes = require("./routes/courseRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", courseRoutes);

// MongoDB connection (Compass way)
mongoose
  .connect("mongodb://127.0.0.1:27017/courseDB")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
