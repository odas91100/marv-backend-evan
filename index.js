const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((error) => console.log("MongoDB erreur", error.message));

const User = require("./models/User");

const userRoutes = require("./routes/user");
const marvelRoutes = require("./routes/marvel");
app.use("/api", userRoutes);
app.use("/api", marvelRoutes);

app.get("/", (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur le backend Marvel 🎯");
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started : ${PORT}`);
});
