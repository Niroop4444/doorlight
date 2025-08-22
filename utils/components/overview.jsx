import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React, { useState } from "react";

export default function Overview({ description }) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  const shortText = description.split(" ").slice(0, 20).join(" ") + "...";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project Overview</Text>

      <Text style={styles.description}>
        {showFullDescription ? (
          description
        ) : (
          <Text>
            {shortText.replace("...", "")}
            <Text style={styles.fadeText}>...</Text>
          </Text>
        )}
      </Text>

      {/* Outlined Button */}
      <TouchableOpacity
        style={styles.outlinedButton}
        onPress={toggleDescription}
      >
        <Text style={styles.outlinedButtonText}>
          {showFullDescription ? "Show less" : "Show more"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#4a4a4a",
    lineHeight: 22,
  },
  fadeText: {
    opacity: 0.5,
  },
  outlinedButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#7f7f7f",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  outlinedButtonText: {
    color: "#7f7f7f",
    fontWeight: "600",
  },
});
