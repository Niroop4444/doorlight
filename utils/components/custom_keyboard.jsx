import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import React, { children } from "react";

const ios = Platform.OS == "ios";

const CustomKeyboardView = ({ children, style }) => {
  return (
    <KeyboardAvoidingView
      behavior={ios ? "padding" : "height"}
      style={[{ flex: 1 }, style]}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[{ flexGrow: 2 }, style]}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CustomKeyboardView;
