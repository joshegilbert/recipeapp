import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Mock data to start
  useEffect(() => {
    setRecipes([
      {
        _id: "1",
        title: "Spaghetti Bolognese",
        description: "Classic Italian pasta dish",
      },
      { _id: "2", title: "Chicken Salad", description: "Healthy and fresh" },
      { _id: "3", title: "Pancakes", description: "Fluffy breakfast pancakes" },
    ]);
  }, []);

  const addRecipe = () => {
    if (!title) {
      Alert.alert("Please enter a recipe title");
      return;
    }

    const newRecipe = {
      _id: Math.random().toString(), // temporary ID
      title,
      description,
    };

    setRecipes([newRecipe, ...recipes]); // add new recipe at top
    setTitle("");
    setDescription("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recipes</Text>

      {/* Add Recipe Form */}
      <View style={styles.addForm}>
        <TextInput
          style={styles.input}
          placeholder="Recipe Title"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Description (optional)"
          value={description}
          onChangeText={setDescription}
        />
        <TouchableOpacity style={styles.button} onPress={addRecipe}>
          <Text style={styles.buttonText}>Add Recipe</Text>
        </TouchableOpacity>
      </View>

      {/* Recipe List */}
      <FlatList
        data={recipes}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.recipeTitle}>{item.title}</Text>
            {item.description ? <Text>{item.description}</Text> : null}
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 20 },
  addForm: { marginBottom: 20 },
  input: {
    width: "100%",
    padding: 12,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
  },
  button: {
    width: "100%",
    padding: 15,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  card: {
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#f9f9f9",
  },
  recipeTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 5 },
});
