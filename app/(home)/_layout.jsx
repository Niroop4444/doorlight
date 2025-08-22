import { StyleSheet, Image, View } from "react-native";
import React from "react";
import AppLogo from "../../assets/app-logo-title.png";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

function AppBar() {
  return (
    <View style={styles.appbar}>
      <Image source={AppLogo} style={styles.logo} resizeMode="cover" />
    </View>
  );
}

export default function HomeLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppBar />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appbar: {
    height: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
  },
  logo: {
    height: 40,
    width: 150,
  },
});
