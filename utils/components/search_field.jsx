import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

const dummyData = [
  "South Lake Tahoe, CA, USA",
  "South Gate, CA, USA",
  "South San Francisco, CA, USA",
  "South Central, Los Angeles, CA, USA",
  "South Pasadena, CA, USA",
];

const SearchField = () => {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  const handleSearch = (text) => {
    setQuery(text);
    if (text) {
      const results = dummyData.filter((item) =>
        item.toLowerCase().includes(text.toLowerCase())
      );
      setFiltered(results);
    } else {
      setFiltered([]);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setFiltered([]);
  };

  return (
    <View style={styles.container}>
      {/* Search Bar Row */}
      <View style={styles.inputRow}>
        <Ionicons name="search" size={20} color="#A2A2A2" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Search..."
          placeholderTextColor={"#a2a2a2"}
          value={query}
          onChangeText={handleSearch}
        />

        {query.length > 0 && (
          <TouchableOpacity onPress={clearSearch}>
            <Ionicons name="close-circle" size={20} color="#a2a2a2" />
          </TouchableOpacity>
        )}
      </View>

      {/* Suggestions */}
      {filtered.length > 0 && (
        <View style={styles.suggestionBox}>
          <FlatList
            data={filtered}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity style={{ padding: 12 }}>
                <Text>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default SearchField;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6f6f6",
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  icon: {
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  suggestionBox: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#bbbcb7",
    borderRadius: 8,
    marginTop: 5,
    maxHeight: 200,
    width: "100%",
  },
});
