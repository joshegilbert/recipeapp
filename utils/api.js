// app/_utils/api.js
import Constants from "expo-constants";

/**
 * Auto-detect a base host so fetch works on:
 * - iOS simulator (localhost)
 * - Android emulator (10.0.2.2) - handled by using debuggerHost IP
 * - Physical device (LAN IP)
 *
 * It inspects Constants.manifest.debuggerHost (e.g. "192.168.1.42:19000")
 */
function getDevHost() {
  try {
    const dh =
      Constants.manifest?.debuggerHost ||
      Constants.expoConfig?.extra?.debuggerHost;
    if (dh) {
      const host = dh.split(":")[0];
      // Android emulator special-case: if host is 'localhost' and platform is Android, use 10.0.2.2
      return host;
    }
  } catch (err) {
    // ignore
  }
  // fallback to your computer's LAN IP
  return "144.38.230.139";
}

const HOST = getDevHost();
// Port is your backend port (8080)
export const BASE = `http://${HOST}:8080`;

// Public helpers
export async function fetchRecipes() {
  const res = await fetch(`${BASE}/recipes`);
  if (!res.ok) throw new Error("Failed to fetch recipes");
  return res.json();
}

export async function loginApi(email, password) {
  const res = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  return data;
}

export async function signupApi(full_name, email, password) {
  const res = await fetch(`${BASE}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Signup failed");
  return data;
}

export async function createRecipeApi(token, recipe) {
  const res = await fetch(`${BASE}/recipes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(recipe),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create recipe");
  return data;
}

export async function getShoppingList(token) {
  const res = await fetch(`${BASE}/shopping-list`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function addShoppingItem(token, item) {
  const res = await fetch(`${BASE}/shopping-list`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(item),
  });
  return res.json();
}

export async function removeShoppingItem(token, index) {
  const res = await fetch(`${BASE}/shopping-list/${index}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function clearShoppingList(token) {
  const res = await fetch(`${BASE}/shopping-list`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
