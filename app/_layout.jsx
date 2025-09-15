// app/_layout.jsx
import React, { useContext } from "react";
import { Stack } from "expo-router";
import { AuthProvider, AuthContext } from "../utils/AuthContext";

function InnerLayout() {
  const { isLoggedIn } = useContext(AuthContext);

  // you can customize which screens appear when logged in/out
  if (isLoggedIn) {
    return (
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="create" options={{ title: "Create Recipe" }} />
      </Stack>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="sign_up" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <InnerLayout />
    </AuthProvider>
  );
}
