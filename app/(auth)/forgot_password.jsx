import { StyleSheet, Text, View, Image } from "react-native";
import React, { useRef } from "react";
import { router } from "expo-router";

import AppLogo from "../../assets/app-logo-title.png";
import ThemedTextField from "../../utils/components/themed_text_field";
import ThemedButton from "../../utils/components/themed_button";
import AuthRedirectText from "../../utils/components/auth_redirect_text";

const ForgotPassword = () => {
  const email = useRef("");

  const handleSubmit = () => {};
  return (
    <View style={styles.container}>
      <Image source={AppLogo} style={styles.logo} />
      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>
        Enter your email to receive an email to reset your password.
      </Text>
      <ThemedTextField
        label={"Email"}
        placeholder="Enter your Email"
        value={email}
        onChangeText={(value) => (email.current = value)}
        style={{ marginTop: 10 }}
      />
      <ThemedButton
        title={"Submit"}
        onPress={handleSubmit}
        style={styles.submit}
      />
      <AuthRedirectText
        message="Already have an account?"
        actionText="Login"
        redirectTo="back"
      />
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: "white",
    justifyContent: "center",
  },
  logo: {
    height: 40,
    width: 150,
    marginBottom: 20,
  },
  title: { fontSize: 32, fontWeight: "bold", marginVertical: 10 },
  subtitle: { color: "#555", marginBottom: 20 },
  submit: {
    marginVertical: 30,
  },
});
