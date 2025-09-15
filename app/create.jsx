// app/create.jsx
import React, { useState, useContext } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../utils/AuthContext";
import { createRecipeApi } from "../utils/api";

export default function CreateRecipe() {
  const router = useRouter();
  const { token } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState(""); // comma-separated
  const [steps, setSteps] = useState(""); // newline separated
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!token) {
      Alert.alert("Please login to create recipes");
      router.push("/login");
      return;
    }
    if (!title.trim()) {
      Alert.alert("Please add a title");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        ingredients: ingredients
          ? ingredients
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        steps: steps
          ? steps
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
      };
      await createRecipeApi(token, payload);
      Alert.alert("Created", "Recipe created successfully", [
        { text: "OK", onPress: () => router.replace("/home") },
      ]);
    } catch (err) {
      console.error("Create recipe error", err);
      Alert.alert("Error", err.message || "Failed to create recipe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Create Recipe</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Ingredients (comma separated)"
        value={ingredients}
        onChangeText={setIngredients}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <TextInput
        placeholder="Steps (one per line)"
        value={steps}
        onChangeText={setSteps}
        style={[styles.input, { height: 120 }]}
        multiline
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submit}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? "Creating..." : "Create Recipe"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2f80ed",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
