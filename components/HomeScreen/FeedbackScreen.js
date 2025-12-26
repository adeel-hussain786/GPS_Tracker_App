

import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

const FeedbackScreen = () => {
  const [feedback, setFeedback] = useState("");

  const handleFeedback = () => {
    console.log("User feedback:", feedback);
    setFeedback("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>We Value Your Feedback</Text>
      <Text style={styles.subHeader}>
        Help us improve your experience
      </Text>

      <View style={styles.ratingContainer}>
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.star}>⭐</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Write your feedback here..."
        placeholderTextColor="#777"
        multiline
        value={feedback}
        onChangeText={setFeedback}
      />

      <TouchableOpacity style={styles.button} onPress={handleFeedback}>
        <Text style={styles.buttonText}>Submit Feedback</Text>
      </TouchableOpacity>

      <Text style={styles.thankText}>Thank you for helping us improve!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 70,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#004D40",
    textAlign: "center",
  },
  subHeader: {
    fontSize: 14,
    color: "#555",
    marginTop: 6,
    textAlign: "center",
    marginBottom: 30,
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
  },
  star: {
    fontSize: 34,
    color: "#FFD700",
    marginHorizontal: 4,
  },
  input: {
    width: "100%",
    height: 140,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    textAlignVertical: "top",
    elevation: 2,
  },
  button: {
    backgroundColor: "#009688",
    width: "85%",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 35,
    elevation: 3,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  thankText: {
    marginTop: 25,
    fontSize: 14,
    color: "#444",
    fontWeight: "500",
  },
});

export default FeedbackScreen;
