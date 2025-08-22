import { StyleSheet, Text, View } from "react-native";
import React from "react";

const MonthlyPaymentCard = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Payment</Text>
      <Text style={styles.price}>$2,286</Text>
    </View>
  );
};

export default MonthlyPaymentCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#3e3e3e",
    alignItems: "center",
    borderRadius: 12,
    margin: 16,
  },
  title: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    fontWeight: "500",
  },
  price: {
    color: "#fff",
    fontWeight: "bold",
    marginTop: 16,
    fontSize: 20,
  },
});
