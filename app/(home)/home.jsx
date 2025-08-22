import {
  StyleSheet,
  View,
  StatusBar,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/auth_context";
import SearchField from "../../utils/components/search_field";
import PropertyCard from "../../utils/components/property_card";
import { fetchProperties } from "../../services/properties_service";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [properties, setProperties] = useState([]);
  const { logout, user } = useAuth();

  // Set navigation options
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      const data = await fetchProperties();
      setProperties(data);
      setLoading(false);
    };
    loadProperties();
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <View style={styles.searchField}>
          <SearchField />
        </View>
        <Ionicons name="filter-circle-outline" size={35} color={"grey"} />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#A3000B"
          style={{ marginTop: 50 }}
        />
      ) : (
        <FlatList
          data={properties}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PropertyCard property={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  searchField: {
    width: "85%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
});
