import { StyleSheet, Text, Image, View, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";

export default function PropertyCard({ property }) {
  const goToDetails = () => {
    router.push({
      pathname: "(home)/property_details",
      params: { property: JSON.stringify(property) },
    });
  };

  return (
    <TouchableOpacity onPress={goToDetails} activeOpacity={0.95}>
      <View style={styles.card}>
        {/* Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: property?.propertyImages?.[0]?.url }}
            style={styles.image}
          />

          {/*Status Text*/}
          <View style={styles.statusTag}>
            <Text style={styles.statusText}>
              {property?.status || "Unknown"}
            </Text>
          </View>

          {/* Favorite Icon */}
          <TouchableOpacity style={styles.favouriteButton}>
            <Ionicons name="heart" size={20} color="#4d4d4d" />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Price + Cashback Row */}
          <View style={styles.row}>
            <Text style={styles.price}>
              {property?.price?.toLocaleString() || "N/A"}
            </Text>
            <TouchableOpacity style={styles.cashbackBtn}>
              <FontAwesome name="dollar" size={16} color="#fff" />
              <Text style={styles.cashbackText}> Get Cashback</Text>
            </TouchableOpacity>
          </View>

          {/* Details */}
          <Text style={styles.details}>
            {property?.details?.beds} beds {property?.details?.baths} baths{" "}
            {property?.details?.sqft} sq ft
          </Text>

          {/* Address */}
          <Text style={styles.address}>
            <Text style={{ fontWeight: "bold" }}>
              {property?.address?.addressline || "Unknown"}
            </Text>
            {property?.address?.city && `, ${property?.address.city}`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 12,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 180,
  },
  statusTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#32cd32",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    textTransform: "capitalize",
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  favouriteButton: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
  },
  content: {
    padding: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4a4a4a",
  },
  details: {
    fontSize: 12,
    color: "#737373",
    marginVertical: 4,
  },
  address: {
    fontSize: 14,
    color: "#4a4a4a",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    padding: 10,
    alignItems: "flex-end",
  },
  cashbackBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#A3000B",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  cashbackText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});
