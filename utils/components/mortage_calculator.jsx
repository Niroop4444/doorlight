import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import ThemedTextField from "./themed_text_field";

export default function MortageCalculator() {
  return (
    <View>
      <Text style={styles.title}>Mortage Calculator</Text>
      <ThemedTextField label="Purchase Price" />
      <ThemedTextField label="Down payment" />
      <ThemedTextField label="Loan Program" />
      <ThemedTextField label="Yesterday's market index rate" />

      <View style={styles.advanceContainer}>
        <Text style={styles.title1}>Advanced Options</Text>
        <ThemedTextField label="Annual property tax rate" />
        <Text style={styles.description}>
          The median property tax rate in this county is about 1.25%, but your
          rate may be different depending on your location, or any special local
          taxes. This tax is calculated as a percentage of your home’s assessed
          value. It’s paid either annually, twice a year, or included in your
          monthly mortgage payment.
        </Text>
        <ThemedTextField label="Annual homeowners insurance" />
        <Text style={styles.description}>
          I average rate for this property is 0.22% insurance rates vary by
          provider and area.
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity>
          <Text style={styles.textButton}>Reset Calculator</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  advanceContainer: {
    backgroundColor: "#f6f6f6",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  title1: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 10,
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginVertical: 8,
  },
  textButton: {
    textDecorationLine: "underline",
  },
});
