const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { User, Recipe } = require("./models");
const config = require("./config");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Recipe, ShoppingList } = require("./models");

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
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    // hash password
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ full_name, email, password: hashed });
    await user.save();

    // never send password back
    const userSafe = {
      _id: user._id,
      full_name: user.full_name,
      email: user.email,
      created_at: user.created_at,
    };
    res.status(201).json({ message: "User created", user: userSafe });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ message: "Email already registered" });
    res.status(400).json({ message: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    // create a JWT (optional but recommended)
    const token = jwt.sign(
      { sub: user._id, email: user.email },
      process.env.SESSION_SECRET,
      { expiresIn: "7d" }
    );

    const userSafe = {
      _id: user._id,
      full_name: user.full_name,
      email: user.email,
    };
    res
      .status(200)
      .json({ message: "Login successful", token, user: userSafe });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Recipe routes
app.get("/recipes", async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

app.post("/recipes", auth, async (req, res) => {
  const { title, description, ingredients, steps } = req.body;
  try {
    const recipe = new Recipe({
      user_id: req.user.sub, // comes from token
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

//ShoppingList

app.get("/", authenticate, async (req, res) => {
  const list = await ShoppingList.findOne({ user: req.user._id });
  res.json(list?.items || []);
});

router.post("/", authenticate, async (req, res) => {
  const { name, quantity } = req.body;
  let list = await ShoppingList.findOne({ user: req.user._id });
  if (!list) {
    list = new ShoppingList({ user: req.user._id, items: [] });
  }
  list.items.push({ name, quantity });
  await list.save();
  res.json(list.items);
});

router.delete("/:index", authenticate, async (req, res) => {
  const index = parseInt(req.params.index);
  const list = await ShoppingList.findOne({ user: req.user._id });
  if (!list) return res.status(404).json({ message: "List not found" });
  list.items.splice(index, 1);
  await list.save();
  res.json(list.items);
});

router.delete("/:index", authenticate, async (req, res) => {
  const index = parseInt(req.params.index);
  const list = await ShoppingList.findOne({ user: req.user._id });
  if (!list) return res.status(404).json({ message: "List not found" });
  list.items.splice(index, 1);
  await list.save();
  res.json(list.items);
});

// middleware to protect routes
function auth(req, res, next) {
  const header = req.headers["authorization"];
  if (!header) return res.status(401).json({ message: "No token provided" });

  const token = header.split(" ")[1]; // format: "Bearer <token>"
  if (!token) return res.status(401).json({ message: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, process.env.SESSION_SECRET);
    req.user = decoded; // attach decoded token to request
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

const PORT = process.env.PORT || config.server.port;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
