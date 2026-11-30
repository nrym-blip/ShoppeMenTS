import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useOrders } from "../context/OrderContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "OrderDetails"
>;

export default function OrderDetailsScreen({
  navigation,
  route,
}: Props) {
  const { getOrder, cancelOrder } = useOrders();
  const [confirm, setConfirm] = useState(false);

  const order = getOrder(route.params.orderId);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Order Details" />

        <EmptyState
          title="Order Not Found"
          message="This order is unavailable."
        />
      </SafeAreaView>
    );
  }

  const statusColor =
    order.status === "Cancelled"
      ? COLORS.error
      : COLORS.success;

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Order Details" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.label}>Order Number</Text>

          <Text style={styles.orderId}>
            #{order.id}
          </Text>

          <Text style={styles.label}>
            Ordered on {order.date}
          </Text>

          <Text
            style={[
              styles.status,
              { color: statusColor },
            ]}
          >
            {order.status}
          </Text>
        </View>

        <Text style={styles.title}>Products</Text>

        {order.items.map((item, index) => (
          <View key={index} style={styles.product}>
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item.product.name}
              </Text>

              <Text style={styles.label}>
                Size: {item.size} | {item.color}
              </Text>

              <Text style={styles.label}>
                Quantity: {item.quantity}
              </Text>

              <Text style={styles.price}>
                {(item.product.price * item.quantity)
                  .toLocaleString()} ₸
              </Text>
            </View>
          </View>
        ))}

        <Text style={styles.title}>
          Delivery Information
        </Text>

        <View style={styles.card}>
          <Text style={styles.name}>
            Shipping Address
          </Text>

          <Text style={styles.label}>
            {order.address}
          </Text>
        </View>

        <Text style={styles.title}>
          Payment Information
        </Text>

        <View style={styles.card}>
          <Text style={styles.name}>
            {order.paymentMethod}
          </Text>

          <Text style={styles.label}>
            Demonstration payment
          </Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.total}>Total</Text>

          <Text style={styles.total}>
            {order.total.toLocaleString()} ₸
          </Text>
        </View>

        {order.status !== "Cancelled" && (
          <CustomButton
            title="Track Order"
            onPress={() =>
              navigation.navigate("Tracking", {
                orderId: order.id,
              })
            }
          />
        )}

        {order.status === "Processing" && (
          <>
            {confirm ? (
              <View style={styles.confirmBox}>
                <Text style={styles.warning}>
                  Are you sure you want to cancel this order?
                </Text>

                <CustomButton
                  title="Yes, Cancel Order"
                  onPress={() => {
                    cancelOrder(order.id);
                    setConfirm(false);
                  }}
                  style={{
                    backgroundColor: COLORS.error,
                  }}
                />

                <CustomButton
                  title="Keep Order"
                  variant="outline"
                  onPress={() => setConfirm(false)}
                />
              </View>
            ) : (
              <CustomButton
                title="Cancel Order"
                variant="outline"
                onPress={() => setConfirm(true)}
              />
            )}
          </>
        )}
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
    padding: 20,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  summary: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 22,
  },
  label: {
    color: COLORS.textLight,
    fontSize: 14,
    marginTop: 6,
    lineHeight: 21,
  },
  orderId: {
    fontSize: 23,
    fontWeight: "bold",
    marginVertical: 8,
  },
  status: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
  },
  product: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
    gap: 15,
  },
  image: {
    width: 85,
    height: 110,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  card: {
    backgroundColor: COLORS.surface,
    padding: 18,
    borderRadius: 14,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 25,
  },
  total: {
    fontSize: 24,
    fontWeight: "bold",
  },
  confirmBox: {
    padding: 16,
    backgroundColor: "#FFF1F1",
    borderRadius: 14,
    marginTop: 15,
  },
  warning: {
    color: COLORS.error,
    fontSize: 15,
    marginBottom: 12,
  },
});