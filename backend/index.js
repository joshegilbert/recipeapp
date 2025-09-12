const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { User, Recipe } = require("./models");
const config = require("./config");

mongoose
  .connect(config.mongodb.uri, { dbName: config.mongodb.dbName })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const app = express();
app.use(cors());
app.use(express.json());

// Auth routes
app.post("/signup", async (req, res) => {
  const { full_name, email, password } = req.body;
  try {
    const user = new User({ full_name, email, password });
    await user.save();
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: "Invalid login" });
    res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Recipe routes
app.get("/recipes", async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

app.post("/recipes", async (req, res) => {
  const { user_id, title, description, ingredients, steps } = req.body;
  try {
    const recipe = new Recipe({
      user_id,
      title,
      description,
      ingredients,
      steps,
    });
    await recipe.save();
    res.status(201).json(recipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

const PORT = process.env.PORT || config.server.port;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
