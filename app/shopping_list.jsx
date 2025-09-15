import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useFocusEffect } from "expo-router";

export default function ShoppingList() {
  const [shoppingList, setShoppingList] = useState([]);
  const router = useRouter();

  // Load shopping list whenever this screen is focused
  useFocusEffect(
    React.useCallback(() => {
      const loadList = async () => {
        const list = await AsyncStorage.getItem("shoppingList");
        if (list) setShoppingList(JSON.parse(list));
      };
      loadList();
    }, [])
  );

  const removeFromList = async (index) => {
    const newList = [...shoppingList];
    newList.splice(index, 1);
    setShoppingList(newList);
    await AsyncStorage.setItem("shoppingList", JSON.stringify(newList));
  };

  const clearList = async () => {
    Alert.alert(
      "Clear Shopping List",
      "Are you sure you want to remove all items?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes",
          style: "destructive",
          onPress: async () => {
            setShoppingList([]);
            await AsyncStorage.removeItem("shoppingList");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>

      {shoppingList.length === 0 ? (
        <Text>Your shopping list is empty.</Text>
      ) : (
        <FlatList
          data={shoppingList}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.ingredientRow}>
              <Text>
                {item.name} - {item.quantity}
              </Text>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromList(index)}
              >
                <Text style={styles.removeButtonText}>X</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, { marginRight: 8 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { marginLeft: 8, backgroundColor: "#FF3B30" }]}
          onPress={clearList}
        >
          <Text style={styles.buttonText}>Clear All</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 20 },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  removeButton: {
    backgroundColor: "#FF3B30",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  removeButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 15,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
