const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});
userSchema.index({ email: 1 }, { unique: true });

const recipeSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: { type: String, required: true },
  description: { type: String },
  ingredients: [{ type: String }],
  steps: [{ type: String }],
  created_at: { type: Date, default: Date.now },
});

const shoppingListSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      name: String,
      quantity: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

const ShoppingList = mongoose.model("ShoppingList", shoppingListSchema);
const User = mongoose.model("User", userSchema);
const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = { User, Recipe, ShoppingList };
