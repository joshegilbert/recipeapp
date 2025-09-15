import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  StyleSheet,
  SafeAreaView,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "../utils/AuthContext";
import { fetchRecipes } from "../utils/api";

export default function Home() {
  const router = useRouter();
  const { token, logout, isLoggedIn } = useContext(AuthContext);

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [authPromptVisible, setAuthPromptVisible] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchRecipes();
        setRecipes(Array.isArray(data) ? data : []);
      } catch (err) {
        console.warn("Failed to fetch recipes", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function refreshList() {
    setLoading(true);
    try {
      const data = await fetchRecipes();
      setRecipes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn(err);
    } finally {
      setLoading(false);
    }
  }

  function onViewPress(recipe) {
    if (token) {
      setSelected(recipe);
    } else {
      setSelected(recipe);
      setAuthPromptVisible(true);
    }
  }

  function onSavePress(recipe) {
    if (!token) {
      setSelected(recipe);
      setAuthPromptVisible(true);
      return;
    }
    Alert.alert("Saved", "Recipe saved (stub).");
  }

  function closeDetail() {
    setSelected(null);
    setAuthPromptVisible(false);
  }

  async function addIngredient(ingredient) {
    const list = JSON.parse(await AsyncStorage.getItem("shoppingList")) || [];
    list.push({ name: ingredient, quantity: "1" });
    await AsyncStorage.setItem("shoppingList", JSON.stringify(list));
    Alert.alert("Added", `${ingredient} added to shopping list`);
  }

  async function addAllIngredients(ingredients) {
    const list = JSON.parse(await AsyncStorage.getItem("shoppingList")) || [];
    ingredients.forEach((ing) => list.push({ name: ing, quantity: "1" }));
    await AsyncStorage.setItem("shoppingList", JSON.stringify(list));
    Alert.alert("Added", "All ingredients added to shopping list");
  }

  function renderCard({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.recipeTitle}>{item.title}</Text>
        {item.description ? (
          <Text style={styles.desc}>{item.description}</Text>
        ) : null}

        <View style={styles.cardButtons}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => onViewPress(item)}
          >
            <Text style={styles.btnText}>View</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.ghostBtn]}
            onPress={() => onSavePress(item)}
          >
            <Text style={[styles.btnText, styles.ghostText]}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text style={styles.header}>Recipes</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {isLoggedIn ? (
            <>
              <TouchableOpacity
                style={[styles.headerBtn, { marginRight: 8 }]}
                onPress={() => router.push("/create")}
              >
                <Text style={{ color: "#fff" }}>Create</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.headerBtn,
                  { backgroundColor: "#ff3b30", marginRight: 8 },
                ]}
                onPress={() => router.push("/shopping_list")}
              >
                <Text style={{ color: "#fff" }}>Shopping List</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.headerBtn, { backgroundColor: "#ff3b30" }]}
                onPress={async () => {
                  await logout();
                  router.replace("/login");
                }}
              >
                <Text style={{ color: "#fff" }}>Logout</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => router.push("/login")}
            >
              <Text style={{ color: "#fff" }}>Sign in</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item._id}
          renderItem={renderCard}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}

      {/* Detail Modal */}
      <Modal
        visible={!!selected}
        animationType="slide"
        onRequestClose={closeDetail}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selected?.title}</Text>
            <Pressable onPress={closeDetail}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>

          <View style={styles.modalBody}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {(selected?.ingredients || [])
              .slice(0, token ? undefined : 3)
              .map((ing, i) => (
                <View
                  key={i}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <Text>• {ing}</Text>
                  {token && (
                    <TouchableOpacity
                      style={{
                        backgroundColor: "#2f80ed",
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 6,
                      }}
                      onPress={() => addIngredient(ing)}
                    >
                      <Text style={{ color: "#fff" }}>Add</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}

            {token && (
              <TouchableOpacity
                style={[styles.primaryBtn, { marginTop: 12 }]}
                onPress={() => addAllIngredients(selected.ingredients)}
              >
                <Text style={styles.primaryBtnText}>
                  Add All to Shopping List
                </Text>
              </TouchableOpacity>
            )}

            <Text style={[styles.sectionTitle, { marginTop: 12 }]}>Steps</Text>
            {(selected?.steps || [])
              .slice(0, token ? undefined : 1)
              .map((s, i) => (
                <Text key={i} style={styles.modalText}>
                  {i + 1}. {s}
                </Text>
              ))}

            {!token && (
              <View style={styles.lockedOverlay}>
                <Text style={styles.lockTitle}>Want the full recipe?</Text>
                <Text style={styles.lockBody}>
                  Sign in to see full steps, save recipes, and add ingredients
                  to your shopping list.
                </Text>

                <View style={{ marginTop: 12 }}>
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    onPress={() => setAuthPromptVisible(true)}
                  >
                    <Text style={styles.primaryBtnText}>Sign in / Sign up</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.secondaryBtn, { marginTop: 8 }]}
                    onPress={() =>
                      Alert.alert("Continuing as guest — read-only.")
                    }
                  >
                    <Text style={styles.secondaryBtnText}>
                      Continue as guest
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </SafeAreaView>
      </Modal>

      {/* Auth Prompt Modal */}
      <Modal
        visible={authPromptVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAuthPromptVisible(false)}
      >
        <View style={styles.authBackdrop}>
          <View style={styles.authBox}>
            <Text style={styles.authTitle}>Sign in to continue</Text>
            <Text style={styles.authSub}>
              Save recipes, view full steps, and sync across devices.
            </Text>

            <View style={{ marginTop: 16 }}>
              <TouchableOpacity
                style={[styles.primaryBtn, { width: "100%" }]}
                onPress={() => {
                  setAuthPromptVisible(false);
                  router.push("/login");
                }}
              >
                <Text style={styles.primaryBtnText}>Sign in / Sign up</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.secondaryBtn, { width: "100%", marginTop: 8 }]}
                onPress={() => setAuthPromptVisible(false)}
              >
                <Text style={styles.secondaryBtnText}>Maybe later</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  header: { fontSize: 32, fontWeight: "700", marginBottom: 12 },
  headerBtn: {
    backgroundColor: "#2f80ed",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  card: {
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  recipeTitle: { fontSize: 18, fontWeight: "700", marginBottom: 6 },
  desc: { color: "#555" },
  cardButtons: { flexDirection: "row", marginTop: 12 },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#2f80ed",
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "700" },
  ghostBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#2f80ed",
    marginLeft: 8,
  },
  ghostText: { color: "#2f80ed" },

  modalContainer: { flex: 1, padding: 18 },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalTitle: { fontSize: 22, fontWeight: "700" },
  closeText: { color: "#2f80ed", fontWeight: "700" },
  modalBody: { marginTop: 18 },

  sectionTitle: { fontWeight: "700", marginBottom: 6 },
  modalText: { marginBottom: 6 },

  lockedOverlay: {
    marginTop: 18,
    padding: 12,
    backgroundColor: "#fff7f0",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ffd8a8",
  },
  lockTitle: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  lockBody: { color: "#555", marginBottom: 8 },

  primaryBtn: {
    backgroundColor: "#2f80ed",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  primaryBtnText: { color: "#fff", fontWeight: "700" },
  secondaryBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#2f80ed",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  secondaryBtnText: { color: "#2f80ed", fontWeight: "700" },

  authBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  authBox: {
    width: "86%",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 10,
  },
  authTitle: { fontSize: 18, fontWeight: "800" },
  authSub: { marginTop: 6, color: "#555" },
});
