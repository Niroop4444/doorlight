import { StyleSheet, Text, View } from "react-native";
import React from "react";
import IconTitleDesc from "./icon_title_desc";

export default function AboutHome({ propertyDetails }) {
  return (
    <View>
      <Text style={styles.title}>About this home</Text>
      <View style={styles.row}>
        <IconTitleDesc
          iconName={"home-outline"}
          title={propertyDetails.property_type}
          description="Property Type"
        />
        <IconTitleDesc
          iconName={"build"}
          title={propertyDetails?.year_built}
          description="Year Built"
        />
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
  row: {
    marginBottom: 20,
    flexDirection: "row",
  },
});
