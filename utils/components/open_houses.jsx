import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

export default function OpenHouses() {
  return (
    <View>
      <Text style={styles.title}>Open Houses</Text>
      <View style={styles.container}>
        <Text style={styles.title1}>
          Experience personalized tours with our dedicated agents
        </Text>
        <Text style={styles.title2}>Schedule your tour now</Text>
        <View style={{ alignItems: "center" }}>
          <View style={styles.scheduleContainer}>
            <View style={styles.iconContainer}>
              <Ionicons name="calendar-outline" size={20} color="#616161" />
            </View>
            <View>
              <Text style={{ fontWeight: "700" }}>8/23 1:30 pm - 4:00 pm</Text>
              <Text style={{ fontWeight: "500", color: "#5a5a5a" }}>
                Hosted by: Sharon Chen
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  container: {
    backgroundColor: "#a3000b",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  title1: {
    fontWeight: "500",
    color: "#fff",
  },
  title2: {
    marginVertical: 20,
    fontWeight: "400",
    textDecorationLine: "underline",
    color: "#fff",
  },
  scheduleContainer: {
    backgroundColor: "#f6f6f6",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    gap: 10,
  },
  iconContainer: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
