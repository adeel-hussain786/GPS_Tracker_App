import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import FavLogo from "../assets/fav1.png"; // optional – you can remove if not needed

const FavouriteScreen = () => {
  return (
    <View style={styles.container}>
      <Image source={FavLogo} style={styles.icon} />
      <Text style={styles.title}>Coming Soon!</Text>
      <Text style={styles.subtitle}>Your favourite routes will appear here</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  icon: {
    width: 80,
    height: 80,
    tintColor: "#009688",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#004D40",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
  },
});

export default FavouriteScreen;
