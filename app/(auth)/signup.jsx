import { StyleSheet, Text, View, Image, Alert } from "react-native";
import React, { useRef, useState } from "react";

import AppLogo from "../../assets/app-logo-title.png";
import GoogleLogo from "../../assets/google-logo.png";
import ThemedButtonIconText from "../../utils/components/themed_button_icon_text";
import ThemedTextField from "../../utils/components/themed_text_field";
import ThemedButton from "../../utils/components/themed_button";
import AuthRedirectText from "../../utils/components/auth_redirect_text";
import TermsPolicy from "../../utils/components/terms_policy";
import Loading from "../../utils/components/loading";
import CustomKeyboardView from "../../utils/components/custom_keyboard";
import { useAuth } from "../../context/auth_context";

const SignUpView = () => {
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const username = useRef("");
  const email = useRef("");
  const password = useRef("");

  const handleSignUp = async () => {
    if (!username.current || !email.current || !password.current) {
      Alert.alert("Sign Up", "Please fill all the fields!");
      return;
    }

    setLoading(true);
    let response = await register(
      username.current,
      email.current,
      password.current
    );
    setLoading(false);

    console.log("result", response);
    if (!response.success) {
      Alert.alert("Sign Up", response.data);
    }
  };

  return (
    <CustomKeyboardView style={styles.container}>
      <Image source={AppLogo} style={styles.logo} />
      <Text style={styles.title}>
        Sign in to access your personalized real estate experience
      </Text>
      <AuthRedirectText
        message="Already have an account?"
        actionText="Login"
        redirectTo="back"
        style={{ alignItems: "flex-end" }}
      />
      <ThemedButtonIconText icon={GoogleLogo} title="Continue with Google" />
      <Text style={styles.orText}>or continue with</Text>

      <ThemedTextField
        label={"Username"}
        placeholder="Enter Username"
        value={username}
        onChangeText={(value) => (username.current = value)}
      />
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
      <Text style={styles.passwordDescription}>
        One uppercase letter-One lowercase letter-One number-One special
        character : @$!%*?&-8 characters minimum
      </Text>

      <TermsPolicy />

      <View>
        {loading ? (
          <View style={{ alignItems: "center" }}>
            <Loading size={50} />
          </View>
        ) : (
          <ThemedButton title={"Sign Up"} onPress={handleSignUp} />
        )}
      </View>
    </CustomKeyboardView>
  );
};

export default SignUpView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 15,
    backgroundColor: "white",
  },
  logo: {
    height: 40,
    width: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    alignItems: "flex-end",
    textAlign: "right",
    color: "#666",
    fontWeight: "500",
    marginBottom: 20,
  },
  orText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#888",
  },
  passwordDescription: {
    fontSize: 10,
    color: "#888",
  },
  signUpText: { color: "white", textAlign: "center", fontSize: 16 },
  signUpButton: {
    backgroundColor: "#A3000B",
    padding: 15,
    borderRadius: 8,
    marginVertical: 20,
  },
});
