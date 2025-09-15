// app/utils/AuthContext.js
import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext({
  token: null,
  user: null,
  login: async () => {},
  logout: async () => {},
  isLoggedIn: false,
});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const isLoggedIn = !!token;

  useEffect(() => {
    (async () => {
      try {
        const t = await AsyncStorage.getItem("token");
        const u = await AsyncStorage.getItem("user");
        if (t) setToken(t);
        if (u) setUser(JSON.parse(u));
      } catch (err) {
        console.warn("AuthProvider load error", err);
      }
    })();
  }, []);

  async function login(newToken, userData) {
    try {
      await AsyncStorage.setItem("token", newToken);
      await AsyncStorage.setItem("user", JSON.stringify(userData || {}));
      setToken(newToken);
      setUser(userData || null);
    } catch (err) {
      console.warn("Auth login error", err);
    }
  }

  async function logout() {
    try {
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("user");
      setToken(null);
      setUser(null);
    } catch (err) {
      console.warn("Auth logout error", err);
    }
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}
