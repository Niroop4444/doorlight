import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function StatusDot({ status }) {
  let backgroundColor = "#999";

  switch (status?.toLowerCase()) {
    case "active":
      backgroundColor = "green";
      break;
    case "warning":
      backgroundColor = "orange";
      break;
    case "sold":
      backgroundColor = "red";
      break;
    default:
      backgroundColor = "#999";
  }
  return (
    <View style={styles.container}>
      <View style={[styles.dot, { backgroundColor }]} />
      <Text style={styles.textStyle}>STATUS - {status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  textStyle: {
    textTransform: "uppercase",
    fontSize: 12,
    fontWeight: "500",
    color: "#7e7e7e",
  },
});
