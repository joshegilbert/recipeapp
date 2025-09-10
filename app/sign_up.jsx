import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const sign_up = () => {
  return (
    <View>
      <Text style={styles.header}>sign_up</Text>
      <Link href="/"> Back</Link>
    </View>
  );
};

export default sign_up;

const styles = StyleSheet.create({
  header: {
    color: "red",
  },
});
