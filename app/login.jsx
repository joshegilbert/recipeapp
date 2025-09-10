import { ImageBackground, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const login = () => {
  return (
    <View style={styles.background}>
      <Text style={styles.header}>Create Account</Text>
      <Link href="/"> Back</Link>
    </View>
  );
};

export default login;

const styles = StyleSheet.create({
  header: {
    color: "red",
  },
  background: {
    backgroundColor: "white",
    alignItems: "center",
  },
});
