import { StyleSheet, Text, View } from "react-native";
import React from "react";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";

export default function MapLocation({ locationDetails }) {
  const INITIAL_REGION = {
    latitude: locationDetails?.latitude,
    longitude: locationDetails?.longitude,
    latitudeDelta: 2,
    longitudeDelta: 2,
  };
  return (
    <View style={{ height: 250, borderRadius: 12 }}>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        initialRegion={INITIAL_REGION}
      />
    </View>
  );
}
