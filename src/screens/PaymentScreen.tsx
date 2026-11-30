import React, { useState } from "react";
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
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Payment"
>;

const methods = [
  {
    id: "kaspi",
    name: "Kaspi Pay",
    description: "Demo Kaspi payment",
    icon: "phone-portrait-outline" as const,
    color: "#E53935",
  },
  {
    id: "card",
    name: "Bank Card",
    description: "Demo Visa / Mastercard",
    icon: "card-outline" as const,
    color: "#315BB5",
  },
  {
    id: "cash",
    name: "Cash on Delivery",
    description: "Pay when you receive your order",
    icon: "cash-outline" as const,
    color: "#26965C",
  },
];

export default function PaymentScreen({
  navigation,
  route,
}: Props) {
  const { items, total, clearCart } = useCart();
  const { addresses, addOrder } = useOrders();

  const [selected, setSelected] = useState("kaspi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const address = addresses.find(
    (item) => item.id === route.params.addressId
  );

  const delivery = total >= 30000 ? 0 : 1500;
  const finalTotal = total + delivery;

  const placeOrder = () => {
    if (loading) return;

    if (!address || items.length === 0) {
      setError("Please check your cart and delivery address.");
      return;
    }

    setLoading(true);
    setError("");

    const method = methods.find(
      (item) => item.id === selected
    );

    const fullAddress = [
      address.city,
      address.street,
      address.house,
      address.apartment
        ? `Apt. ${address.apartment}`
        : "",
    ].filter(Boolean).join(", ");

    const order = addOrder(
      items,
      finalTotal,
      fullAddress,
      method?.name || "Cash on Delivery"
    );

    clearCart();

    navigation.reset({
      index: 1,
      routes: [
        { name: "MainTabs" },
        {
          name: "OrderSuccess",
          params: { orderId: order.id },
        },
      ],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Payment" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.amountBox}>
          <Text style={styles.amountLabel}>
            Total Amount
          </Text>

          <Text style={styles.amount}>
            {finalTotal.toLocaleString()} ₸
          </Text>
        </View>

        <Text style={styles.title}>
          Select Payment Method
        </Text>

        {methods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.card,
              selected === method.id && styles.active,
            ]}
            onPress={() => setSelected(method.id)}
          >
            <View
              style={[
                styles.iconBox,
                { backgroundColor: method.color },
              ]}
            >
              <Ionicons
                name={method.icon}
                size={27}
                color={COLORS.white}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {method.name}
              </Text>

              <Text style={styles.description}>
                {method.description}
              </Text>
            </View>

            <Ionicons
              name={
                selected === method.id
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={24}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}

        <View style={styles.security}>
          <Ionicons
            name="shield-checkmark-outline"
            size={28}
            color={COLORS.success}
          />

          <Text style={styles.securityText}>
            Demo mode: no real money will be charged.
            Do not enter real bank card details.
          </Text>
        </View>

        {address && (
          <View style={styles.address}>
            <Text style={styles.name}>Deliver To</Text>

            <Text style={styles.description}>
              {address.city}, {address.street}, {address.house}
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title={`Place Order • ${finalTotal.toLocaleString()} ₸`}
          onPress={placeOrder}
          loading={loading}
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
    maxWidth: 700,
    alignSelf: "center",
  },
  amountBox: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 25,
  },
  amountLabel: {
    color: "#CCCCCC",
    fontSize: 15,
  },
  amount: {
    color: COLORS.white,
    fontSize: 35,
    fontWeight: "bold",
    marginTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    marginBottom: 15,
    gap: 13,
  },
  active: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  description: {
    color: COLORS.textLight,
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  security: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF7EF",
    padding: 16,
    borderRadius: 14,
    gap: 12,
    marginTop: 15,
  },
  securityText: {
    flex: 1,
    color: COLORS.success,
    fontSize: 13,
    lineHeight: 20,
  },
  address: {
    padding: 18,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    marginTop: 20,
  },
  footer: {
    padding: 20,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
  error: {
    color: COLORS.error,
    marginBottom: 12,
  },
});