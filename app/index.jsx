import { StyleSheet, Text, View, Image, SafeAreaView } from "react-native";
import React from "react";
import Logo from "../assets/img/temp_logo.webp";
import { Link } from "expo-router";

const Home = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image source={Logo} style={styles.logo} />

        <Text style={styles.title}>Suppa</Text>

        <Text style={styles.subtitle}>Food from phone to table</Text>

        {/* This is the new button using the Link component directly */}
        <Link
          href="/sign_up"
          style={[styles.button, styles.buttonPrimary]}
          onPress={() => console.log("Sign Up Pressed")}
        >
          <Text style={styles.buttonTextPrimary}>Create Account</Text>
        </Link>

        {/* This is the new button using the Link component directly */}
        <Link
          href="/login"
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => console.log("Sign In Pressed")}
        >
          <Text style={styles.buttonTextSecondary}>Sign In</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const theme = {
  colors: {
    primary: "#007AFF",
    background: "#F5F5F7",
    text: "#222",
    textSecondary: "#666",
    white: "#FFFFFF",
    black: "#000",
    transparent: "transparent",
  },
  fontSizes: {
    title: 40,
    body: 16,
  },
  fontWeights: {
    bold: "bold",
    semiBold: "600",
  },
  spacing: {
    small: 8,
    medium: 15,
    large: 20,
    xlarge: 24,
    xxlarge: 50,
  },
  sizing: {
    borderRadius: 12,
    buttonWidth: 200,
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.large,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: theme.spacing.xlarge,
  },
  title: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  subtitle: {
    fontSize: theme.fontSizes.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xxlarge,
  },
  button: {
    width: theme.sizing.buttonWidth,
    paddingVertical: theme.spacing.medium,
    alignItems: "center",
    borderRadius: theme.sizing.borderRadius,
    marginBottom: theme.spacing.medium,
  },
  buttonPrimary: {
    backgroundColor: theme.colors.primary,
    // iOS Shadow
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    textAlign: "center",
    // Android Shadow
    elevation: 5,
  },
  buttonSecondary: {
    backgroundColor: theme.colors.transparent,
    borderWidth: 1,
    textAlign: "center",
    borderColor: theme.colors.primary,
  },
  buttonTextPrimary: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.body,
    fontWeight: theme.fontWeights.semiBold,
  },
  buttonTextSecondary: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.body,
    fontWeight: theme.fontWeights.semiBold,
  },
});
