import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Address"
>;

export default function AddressScreen({ navigation }: Props) {
  const { addresses, removeAddress } = useOrders();

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="My Addresses" />

      {addresses.length === 0 ? (
        <EmptyState
          icon="location-outline"
          title="No Saved Addresses"
          message="Add your delivery address for faster checkout."
          buttonTitle="Add Address"
          onPress={() => navigation.navigate("AddAddress")}
        />
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>
              Saved Addresses ({addresses.length})
            </Text>

            {addresses.map((address, index) => (
              <View key={address.id} style={styles.card}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="home-outline"
                    size={26}
                    color={COLORS.primary}
                  />
                </View>

                <View style={styles.info}>
                  <Text style={styles.name}>
                    Address {index + 1}
                  </Text>

                  <Text style={styles.text}>
                    {address.city}
                  </Text>

                  <Text style={styles.text}>
                    {address.street}, {address.house}
                  </Text>

                  {!!address.apartment && (
                    <Text style={styles.text}>
                      Apartment: {address.apartment}
                    </Text>
                  )}
                </View>

                <TouchableOpacity
                  onPress={() => removeAddress(address.id)}
                >
                  <Ionicons
                    name="trash-outline"
                    size={23}
                    color={COLORS.error}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <CustomButton
              title="+ Add New Address"
              onPress={() =>
                navigation.navigate("AddAddress")
              }
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 20,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    gap: 15,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  footer: {
    padding: 20,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
});