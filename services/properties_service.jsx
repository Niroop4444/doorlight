import AsyncStorage from "@react-native-async-storage/async-storage";
import propertiesData from "../assets/properties.json";
import Property from "../models/property";

const CACHE_KEY = "properties_cache";

export async function fetchProperties() {
  const cached = await AsyncStorage.getItem(CACHE_KEY);

  if (cached) {
    return JSON.parse(cached).map((item) => Property.fromJson(item));
  }

  return new Promise((resolve) => {
    setTimeout(async () => {
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(propertiesData));
      resolve(propertiesData.map((item) => Property.fromJson(item)));
    }, 2000);
  });
}
