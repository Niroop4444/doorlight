import {
  StyleSheet,
  Image,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
  Dimensions,
} from "react-native";
import React, { useState, useMemo } from "react";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
import StatusDot from "../../utils/components/status_dot";
import AddressLine from "../../utils/components/address_line";
import HouseDetail from "../../utils/components/house_detail";
import Overview from "../../utils/components/overview";
import AboutHome from "../../utils/components/about_home";
import ListedByLastChecked from "../../utils/components/listed_by_last_checked";
import Details from "../../utils/components/details";
import OpenHouses from "../../utils/components/open_houses";
import MortageCalculator from "../../utils/components/mortage_calculator";
import Breakdown from "../../utils/components/breakdown";
import MonthlyPaymentCard from "../../utils/components/monthly_payment_card";
import MapLocation from "../../utils/components/map_location";

export default function PropertyDetails() {
  const { property } = useLocalSearchParams();
  const parsedProperty = useMemo(() => JSON.parse(property), [property]);
  const [showModal, setShowModal] = useState(false);

  const { width, height } = Dimensions.get("window");

  const handleFabPress = () => {
    console.log("Floating Action Button Pressed!");
  };
  return (
    <View>
      <ScrollView style={styles.scrollViewContainer}>
        <TouchableOpacity
          style={styles.imageWrapper}
          onPress={() => setShowModal(true)}
          activeOpacity={0.9}
        >
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: parsedProperty?.propertyImages?.[0]?.url }}
              style={styles.image}
            />

            <View style={styles.statusTag}>
              <Text style={styles.statusText}>
                {parsedProperty?.status || "Unknown"}
              </Text>
            </View>

            <TouchableOpacity style={styles.favouriteButton}>
              <Ionicons name="heart" size={20} color="#4d4d4d" />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        <Modal visible={showModal} transparent={true} animationType="fade">
          <View style={styles.modalContainer}>
            <FlatList
              data={parsedProperty?.propertyImages || []}
              horizontal
              pagingEnabled
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item.url }}
                  style={{
                    width: width,
                    height: height,
                    resizeMode: "contain",
                  }}
                />
              )}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowModal(false)}
            >
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </Modal>
        <View style={styles.details}>
          <StatusDot status={parsedProperty?.status} />

          <Text style={styles.priceStyle}>
            ${parsedProperty?.price.toLocaleString("en-US")}
          </Text>

          <AddressLine address={parsedProperty?.address} />

          <MapLocation locationDetails={parsedProperty?.coordinates} />

          <HouseDetail details={parsedProperty?.details} />

          <Overview description={parsedProperty?.overview} />

          <AboutHome propertyDetails={parsedProperty?.details} />

          <ListedByLastChecked
            id={parsedProperty?.id}
            listingDetails={parsedProperty?.agent}
          />

          <OpenHouses />

          <MortageCalculator />

          <MonthlyPaymentCard />

          <Breakdown />

          <Details details={parsedProperty} />
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={handleFabPress}
        activeOpacity={0.8}
      >
        <FontAwesome6 name="money-check-dollar" size={24} color="#fff" />
        <Text style={{ fontWeight: "bold", color: "#fff" }}>GET CASHBACK</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollViewContainer: { backgroundColor: "#fff" },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 250,
  },
  statusTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#32cd32",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    textTransform: "capitalize",
  },
  favouriteButton: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
  },
  details: {
    marginHorizontal: 30,
    marginVertical: 20,
  },
  status: {
    flexDirection: "row",
    position: "absolute",
    top: 10,
    left: 10,
    alignItems: "center",
    paddingHorizontal: 8,
  },
  priceStyle: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: "bold",
  },
  fab: {
    position: "absolute",
    bottom: 20,
    backgroundColor: "#a30008",
    borderRadius: 12,
    width: "80%",
    flexDirection: "row",
    gap: 12,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    alignSelf: "center",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 6,
    borderRadius: 20,
  },
});
