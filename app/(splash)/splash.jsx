import { Image, StyleSheet, View } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";
import Icon from "../../assets/icon.png";
import { useAuth } from "../../context/auth_context";

export default function SplashView() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated === true) {
        router.replace("/(home)/home");
      } else {
        router.replace("/(auth)/login");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  return (
    <View style={styles.container}>
      <Image source={Icon} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  image: {
    width: 150,
    height: 150,
  },
});
