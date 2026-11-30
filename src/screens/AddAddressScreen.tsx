import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "AddAddress"
>;

const cities = [
  "Almaty",
  "Astana",
  "Shymkent",
  "Karaganda",
  "Taraz",
  "Aktobe",
  "Atyrau",
  "Turkistan",
];

export default function AddAddressScreen({
  navigation,
}: Props) {
  const { addAddress } = useOrders();

  const [city, setCity] = useState("Almaty");
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [apartment, setApartment] = useState("");
  const [error, setError] = useState("");

  const save = () => {
    if (!city.trim() || !street.trim() || !house.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    addAddress({
      city: city.trim(),
      street: street.trim(),
      house: house.trim(),
      apartment: apartment.trim(),
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Add Address" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>
          Delivery Information
        </Text>

        <Text style={styles.subtitle}>
          Enter the address where you want to receive your order.
        </Text>

        <Text style={styles.label}>Select City</Text>

        <View style={styles.cities}>
          {cities.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.city,
                city === item && styles.active,
              ]}
              onPress={() => setCity(item)}
            >
              <Text
                style={{
                  color:
                    city === item
                      ? COLORS.white
                      : COLORS.primary,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <CustomInput
          label="City"
          placeholder="Enter city"
          value={city}
          onChangeText={setCity}
          icon="location-outline"
        />

        <CustomInput
          label="Street"
          placeholder="Enter street name"
          value={street}
          onChangeText={setStreet}
          icon="map-outline"
        />

        <CustomInput
          label="House Number"
          placeholder="Enter house number"
          value={house}
          onChangeText={setHouse}
          icon="home-outline"
        />

        <CustomInput
          label="Apartment (Optional)"
          placeholder="Enter apartment number"
          value={apartment}
          onChangeText={setApartment}
          icon="business-outline"
        />

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Save Address"
          onPress={save}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 24,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
  },
  cities: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 25,
  },
  city: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  active: {
    backgroundColor: COLORS.primary,
  },
  error: {
    color: COLORS.error,
    marginBottom: 15,
  },
});