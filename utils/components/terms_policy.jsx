import { StyleSheet, Text } from "react-native";
import React from "react";

const TermsPolicy = () => {
  return (
    <Text style={{ marginTop: 20 }}>
      By signing in, you accept our{" "}
      <Text style={styles.termsText}>Terms of Use</Text> &{" "}
      <Text style={styles.termsText}>Privacy Policy</Text>.
    </Text>
  );
};

export default TermsPolicy;

const styles = StyleSheet.create({
  termsText: { textDecorationLine: "underline" },
});
