import { StyleSheet, Text, View } from "react-native";
import React from "react";
import MaterialIcon from "react-native-vector-icons/MaterialIcons";
import FontAwesomeIcon from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcon from "react-native-vector-icons/MaterialCommunityIcons";

export default function HouseDetail({ details }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconText}>
        <FontAwesomeIcon name="bed" size={15} color="#7e7e7e" />
        <Text style={styles.statusText}>{details?.beds} beds</Text>
      </View>

      <View style={styles.iconText}>
        <MaterialIcon name="bathtub" size={15} color="#7e7e7e" />
        <Text style={styles.statusText}>{details?.baths} baths</Text>
      </View>

      <View style={styles.iconText}>
        <MaterialCommunityIcon
          name="package-variant-closed"
          size={15}
          color="#7e7e7e"
        />
        <Text style={styles.statusText}>{details?.sqft} Sqft</Text>
      </View>

      <View style={styles.iconText}>
        <MaterialIcon name="construction" size={15} color="#7e7e7e" />
        <Text style={styles.statusText}>{details?.year_built} Built</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
  },
  iconText: {
    flexDirection: "row",
    gap: 5,
  },
  statusText: {
    fontSize: 12,
  },
});
