import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { router } from "expo-router";

const AuthRedirectText = ({ message, actionText, redirectTo, style }) => {
  const handlePress = () => {
    if (redirectTo === "back") {
      router.back();
    } else {
      router.push(redirectTo);
    }
  };
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.message} onPress={handlePress}>
        {message} <Text style={styles.action}>{actionText}</Text>
      </Text>
    </View>
  );
};

export default AuthRedirectText;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginBottom: 20,
  },
  message: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },
  action: {
    color: "#A3000B",
    fontWeight: "bold",
    textDecorationLine: "underline",
    textDecorationColor: "#A3000B",
  },
});
