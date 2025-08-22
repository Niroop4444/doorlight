import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function AddressLine({ address }) {
  return (
    <View style={styles.container}>
      <Text style={styles.address}>
        <Text style={{ fontWeight: "bold" }}>
          {address?.addressline || "Unknown"}
        </Text>
        {address?.city && `, ${address.city}`}
        {address?.state && `, ${address.state}`}
        {address?.zipcode && `, ${address.zipcode}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
  },
  address: {
    fontSize: 14,
    color: "#4a4a4a",
  },
});
