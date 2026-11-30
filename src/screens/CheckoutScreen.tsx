import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Checkout"
>;

export default function CheckoutScreen({ navigation }: Props) {
  const { items, total } = useCart();
  const { addresses } = useOrders();

  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");

  const selectedAddress =
    addresses.find((item) => item.id === selectedId) ||
    addresses[0];

  const delivery = total >= 30000 ? 0 : 1500;

  const handleContinue = () => {
    if (!selectedAddress) {
      setError("Please add a delivery address.");
      return;
    }

    setError("");

    navigation.navigate("Payment", {
      addressId: selectedAddress.id,
    });
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Checkout" />
        <EmptyState
          title="Your Cart is Empty"
          message="Add products before placing an order."
          buttonTitle="Start Shopping"
          onPress={() =>
            navigation.navigate("MainTabs", {
              screen: "Home",
            })
          }
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Checkout" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Delivery Address</Text>

        {addresses.map((address) => (
          <TouchableOpacity
            key={address.id}
            style={[
              styles.card,
              selectedAddress?.id === address.id &&
                styles.selected,
            ]}
            onPress={() => {
              setSelectedId(address.id);
              setError("");
            }}
          >
            <Ionicons
              name="location-outline"
              size={26}
              color={COLORS.primary}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{address.city}</Text>

              <Text style={styles.description}>
                {address.street}, {address.house}
                {address.apartment
                  ? `, Apt. ${address.apartment}`
                  : ""}
              </Text>
            </View>

            <Ionicons
              name={
                selectedAddress?.id === address.id
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={23}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}

        <CustomButton
          title="+ Add New Address"
          variant="outline"
          onPress={() => navigation.navigate("AddAddress")}
        />

        <Text style={styles.title}>Order Summary</Text>

        {items.map((item) => (
          <View
            key={`${item.product.id}-${item.size}-${item.color}`}
            style={styles.product}
          >
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item.product.name}
              </Text>

              <Text style={styles.description}>
                {item.size} | {item.color} | Qty: {item.quantity}
              </Text>

              <Text style={styles.price}>
                {(item.product.price * item.quantity)
                  .toLocaleString()} ₸
              </Text>
            </View>
          </View>
        ))}

        <Text style={styles.title}>Delivery Method</Text>

        <View style={styles.card}>
          <Ionicons
            name="car-outline"
            size={30}
            color={COLORS.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Standard Delivery</Text>

            <Text style={styles.description}>
              Estimated delivery: 2–5 days
            </Text>
          </View>

          <Text style={styles.price}>
            {delivery === 0 ? "Free" : "1,500 ₸"}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.row}>
          <Text style={styles.description}>Subtotal</Text>
          <Text style={styles.price}>
            {total.toLocaleString()} ₸
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.description}>Delivery</Text>
          <Text style={styles.price}>
            {delivery.toLocaleString()} ₸
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.total}>Total</Text>
          <Text style={styles.total}>
            {(total + delivery).toLocaleString()} ₸
          </Text>
        </View>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Continue to Payment"
          onPress={handleContinue}
        />
      </View>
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
    maxWidth: 800,
    alignSelf: "center",
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 15,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 5,
  },
  product: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 16,
  },
  image: {
    width: 75,
    height: 90,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 5,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  total: {
    fontSize: 23,
    fontWeight: "bold",
  },
  error: {
    color: COLORS.error,
    marginBottom: 10,
  },
});