import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "OrderSuccess"
>;

export default function OrderSuccessScreen({
  navigation,
  route,
}: Props) {
  const { getOrder } = useOrders();
  const order = getOrder(route.params.orderId);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.circle}>
          <Ionicons
            name="checkmark-circle"
            size={110}
            color={COLORS.success}
          />
        </View>

        <Text style={styles.brand}>SHOPPE MEN</Text>

        <Text style={styles.title}>
          Order Successful!
        </Text>

        <Text style={styles.subtitle}>
          Thank you for shopping with us.
          Your order has been placed successfully.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Order Number</Text>

          <Text style={styles.value}>
            #{route.params.orderId}
          </Text>

          {order && (
            <>
              <View style={styles.line} />

              <Text style={styles.label}>
                Order Total
              </Text>

              <Text style={styles.value}>
                {order.total.toLocaleString()} ₸
              </Text>

              <View style={styles.line} />

              <Text style={styles.label}>
                Estimated Delivery
              </Text>

              <Text style={styles.value}>
                2–5 business days
              </Text>
            </>
          )}
        </View>

        <CustomButton
          title="Track My Order"
          onPress={() =>
            navigation.navigate("Tracking", {
              orderId: route.params.orderId,
            })
          }
        />

        <CustomButton
          title="Continue Shopping"
          variant="outline"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: "MainTabs" }],
            })
          }
        />

        <Text style={styles.footer}>
          Style. Confidence. Everyday.
        </Text>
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
    flexGrow: 1,
    justifyContent: "center",
    padding: 28,
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#EAF7EF",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 25,
  },
  brand: {
    fontSize: 15,
    fontWeight: "bold",
    letterSpacing: 3,
    color: COLORS.secondary,
    textAlign: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
    lineHeight: 24,
    marginVertical: 20,
  },
  card: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    marginBottom: 25,
  },
  label: {
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: "center",
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 7,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  footer: {
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 25,
    fontSize: 13,
  },
});