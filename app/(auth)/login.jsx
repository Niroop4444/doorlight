import { StyleSheet, Text, View, Image, Alert } from "react-native";
import React, { useRef, useState } from "react";
import { router } from "expo-router";

import { useAuth } from "../../context/auth_context";
import AppLogo from "../../assets/app-logo-title.png";
import GoogleLogo from "../../assets/google-logo.png";
import ThemedButtonIconText from "../../utils/components/themed_button_icon_text";
import ThemedTextField from "../../utils/components/themed_text_field";
import ThemedButton from "../../utils/components/themed_button";
import AuthRedirectText from "../../utils/components/auth_redirect_text";
import TermsPolicy from "../../utils/components/terms_policy";
import Loading from "../../utils/components/loading";
import CustomKeyboardView from "../../utils/components/custom_keyboard";

const LoginView = () => {
  const email = useRef("");
  const password = useRef("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.current || !password.current) {
      Alert.alert("Sign In", "Please fill all the fields!");
      return;
    }

    setLoading(true);
    let response = await login(email.current, password.current);
    setLoading(false);

    if (!response.success) {
      Alert.alert("Sign In", response.data);
    }
  };

  const goToForgotPassword = () => {
    router.push("(auth)/forgot_password");
  };

  return (
    <CustomKeyboardView style={styles.container}>
      <Image source={AppLogo} style={styles.logo} />
      <Text style={styles.title}>Sign in</Text>
      <Text style={styles.subtitle}>
        Access your personalized real estate experience
      </Text>

      <ThemedButtonIconText icon={GoogleLogo} title="Continue with Google" />

      <Text style={styles.orText}>OR</Text>

      <ThemedTextField
        label={"Email"}
        placeholder="Enter your Email"
        value={email}
        onChangeText={(value) => (email.current = value)}
      />
      <ThemedTextField
        label={"Password"}
        placeholder="Enter Password"
        value={password}
        onChangeText={(value) => (password.current = value)}
        secureTextEntry
      />

      <Text style={styles.forgotPassowrd} onPress={goToForgotPassword}>
        Forgot Password
      </Text>

      <View>
        {loading ? (
          <View style={{ alignItems: "center" }}>
            <Loading size={50} />
          </View>
        ) : (
          <ThemedButton title={"Sign In"} onPress={handleLogin} />
        )}
      </View>

      <AuthRedirectText
        message="Don't have an account?"
        actionText="Sign Up"
        redirectTo="signup"
        style={{ alignItems: "flex-start" }}
      />

      <TermsPolicy />
    </CustomKeyboardView>
  );
};
export default LoginView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "white",
    justifyContent: "center",
  },
  logo: {
    height: 40,
    width: 150,
    marginBottom: 20,
  },
  title: { fontSize: 32, fontWeight: "bold", marginVertical: 10 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 20 },
  orText: { textAlign: "center", marginVertical: 10, color: "#888" },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  forgotPassowrd: {
    color: "#A3000B",
    textAlign: "right",
    fontWeight: "500",
    marginVertical: 10,
  },
  signInButton: {
    backgroundColor: "#A3000B",
    padding: 15,
    borderRadius: 8,
    marginVertical: 20,
  },
  signInText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupText: { marginVertical: 5, fontWeight: "500" },
});
