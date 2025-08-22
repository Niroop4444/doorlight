import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialIcons from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function IconTitleDropdown({
  showDetails,
  onPress,
  title,
  icon,
  iconLib = "FontAwesome5",
}) {
  const dropdownIcon = showDetails ? "chevron-up" : "chevron-down";

  const IconComponent =
    iconLib === "MaterialCommunityIcons"
      ? MaterialCommunityIcons
      : iconLib === "MaterialIcons"
      ? MaterialIcons
      : FontAwesome5;

  return (
    <View style={styles.container}>
      <View style={styles.dropdown}>
        <View style={styles.titleIcon}>
          <IconComponent name={icon} size={20} color="#263238" />
          <Text style={{ fontSize: 16, fontWeight: "700", color: "#263238" }}>
            {title}
          </Text>
        </View>
        <TouchableOpacity style={styles.iconBackground} onPress={onPress}>
          <FontAwesome5 name={dropdownIcon} size={12} color="#263238" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
    marginHorizontal: 5,
  },
  dropdown: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f2f2f7",
  },
  titleIcon: {
    flexDirection: "row",
    gap: 20,
  },
  iconBackground: {
    backgroundColor: "#fff",
    padding: 6,
    height: 25,
    width: 25,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
