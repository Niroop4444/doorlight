import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function ListedByLastChecked({ id, listingDetails }) {
  return (
    <View style={styles.container}>
      <View style={styles.listedBy}>
        <Text style={styles.title}>Listed By </Text>
        <Text style={styles.description}>{listingDetails?.name}</Text>
        <Text>•</Text>
        <Text style={styles.description}>{id}</Text>
        <Text>•</Text>
        <Text style={styles.description}>Compass</Text>
      </View>
      <View style={styles.contact}>
        <Text style={styles.title}>Contact: </Text>
        <Text style={styles.description}>{listingDetails?.phone}</Text>
      </View>
      <View style={styles.lastChecked}>
        <Text style={{ fontWeight: "500" }}>Last Checked: </Text>
        <Text style={{ color: "#338e74" }}>2 minutes ago</Text>
        <Text>August 20, 2025 at 10:35 PM</Text>
      </View>
      <View style={{ flexDirection: "row", gap: 5 }}>
        <Text style={styles.title}>Source:</Text>
        <Text style={styles.description}>MLSListings #ML82013195</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  listedBy: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginBottom: 10,
  },
  lastChecked: { flexDirection: "row", gap: 2, marginBottom: 10 },
  contact: { flexDirection: "row", gap: 5, marginBottom: 10 },
  title: {
    fontSize: 14,
    fontWeight: "bold",
  },
  description: {
    color: "#7e7e7e",
    fontSize: 14,
  },
});
