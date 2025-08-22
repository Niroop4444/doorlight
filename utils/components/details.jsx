import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import IconTitleDropdown from "./icon_title_dropdown";

export default function Details({ details }) {
  const [showParkingDetails, setParkingDetails] = useState(false);
  const [showInteriorDetails, setInteriorDetails] = useState(false);
  const [showExteriorDetails, setExteriorDetails] = useState(false);
  const [showUtilitiesDetails, setUtilitiesDetails] = useState(false);
  const [showLocationDetails, setLocationDetails] = useState(false);
  const [showPublicFactsDetails, setPublicFactsDetails] = useState(false);

  const toggleParkingDetails = () => {
    setParkingDetails(!showParkingDetails);
  };

  const toggleInteriorDetails = () => {
    setInteriorDetails(!showInteriorDetails);
  };

  const toggleExteriorDetails = () => {
    setExteriorDetails(!showExteriorDetails);
  };

  const toggleUtilitiesDetails = () => {
    setUtilitiesDetails(!showUtilitiesDetails);
  };

  const toggleLocationDetails = () => {
    setLocationDetails(!showLocationDetails);
  };

  const togglePublicFactsDetails = () => {
    setPublicFactsDetails(!showPublicFactsDetails);
  };

  const parkingDetails = details.details?.parking || {};
  const interiorDetails = details.details?.interior?.room_information || {};
  const exteriorDetails = details.details?.exterior || {};
  const utilityDetails = details.details?.utilities || {};
  const locationDetails = details.details?.location || {};
  const publicFactsDetails = details.details?.public_facts || {};

  console.log("Address", details);
  return (
    <View style={styles.container}>
      <View
        style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 20 }}
      >
        <Text style={{ fontSize: 17 }}>
          <Text style={{ fontWeight: "bold" }}>Property details</Text> for{" "}
          {details.address?.addressline}, {details.address?.city},
          {details.address?.state}, {details.address?.zipcode}
        </Text>
      </View>

      {/*Parking*/}
      <IconTitleDropdown
        showDetails={showParkingDetails}
        onPress={toggleParkingDetails}
        icon="parking"
        title="Parking"
      />
      {showParkingDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(parkingDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/*Interior*/}
      <IconTitleDropdown
        showDetails={showInteriorDetails}
        onPress={toggleInteriorDetails}
        icon="sofa-single"
        title="Interior"
        iconLib="MaterialCommunityIcons"
      />
      {showInteriorDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(interiorDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/*Exterior*/}
      <IconTitleDropdown
        showDetails={showExteriorDetails}
        onPress={toggleExteriorDetails}
        icon="warehouse"
        title="Exterior"
      />
      {showExteriorDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(exteriorDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/*Utilities*/}
      <IconTitleDropdown
        showDetails={showUtilitiesDetails}
        onPress={toggleUtilitiesDetails}
        icon="home-repair-service"
        title="Utilities"
        iconLib="MaterialIcons"
      />
      {showUtilitiesDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(utilityDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/*Location*/}
      <IconTitleDropdown
        showDetails={showLocationDetails}
        onPress={toggleLocationDetails}
        icon="search-location"
        title="Location"
      />
      {showLocationDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(locationDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/*Public Facts*/}
      <IconTitleDropdown
        showDetails={showPublicFactsDetails}
        onPress={togglePublicFactsDetails}
        icon="group"
        title="Public Facts"
        iconLib="MaterialIcons"
      />
      {showPublicFactsDetails && (
        <View style={styles.detailContent}>
          <View style={styles.grid}>
            {Object.entries(publicFactsDetails).map(([key, value], index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.label}>{formatKey(key)}:</Text>
                <Text style={styles.value}>{String(value)}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const formatKey = (key) => {
  return key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  detailContent: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",
    marginBottom: 12,
  },
  label: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#333",
  },
  value: {
    fontSize: 14,
    color: "#555",
  },
});
