import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Breakdown() {
  const items = [
    { value: "$1,822", label: "Principal & interest" },
    { value: "$0", label: "HOA Dues" },
    { value: "$100", label: "Home owner's insurance" },
    { value: "$365", label: "Property taxes" },
  ];

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={index} style={styles.cell}>
          <View style={styles.innerContent}>
            <Text style={styles.value}>{item.value}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        </View>
      ))}

      {/* Horizontal Divider */}
      <View style={styles.horizontalDivider} />

      {/* Vertical Divider */}
      <View style={styles.verticalDivider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    marginHorizontal: 16,
    marginVertical: 12,
  },
  cell: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
  innerContent: {
    padding: 22,
    alignItems: "center",
  },
  horizontalDivider: {
    position: "absolute",
    height: 1,
    backgroundColor: "#ddd",
    left: "10%",
    right: "10%",
    top: "50%",
    transform: [{ translateY: -0.5 }],
  },
  verticalDivider: {
    position: "absolute",
    width: 1,
    backgroundColor: "#ddd",
    top: "10%",
    bottom: "10%",
    left: "50%",
    transform: [{ translateX: -0.5 }],
  },
  value: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#000",
  },
  label: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
    marginTop: 4,
  },
});
