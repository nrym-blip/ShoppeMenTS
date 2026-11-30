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
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Tracking"
>;

const steps = [
  {
    title: "Order Placed",
    description: "Your order has been received.",
    icon: "receipt-outline" as const,
  },
  {
    title: "Processing",
    description: "Your items are being prepared.",
    icon: "cube-outline" as const,
  },
  {
    title: "Shipped",
    description: "Your order is on its way.",
    icon: "car-outline" as const,
  },
  {
    title: "Delivered",
    description: "Your order has arrived.",
    icon: "checkmark-circle-outline" as const,
  },
];

export default function TrackingScreen({
  navigation,
  route,
}: Props) {
  const { getOrder } = useOrders();
  const order = getOrder(route.params.orderId);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Track Order" />

        <EmptyState
          title="Order Not Found"
          message="Tracking information is unavailable."
        />
      </SafeAreaView>
    );
  }

  const currentStep =
    order.status === "Delivered"
      ? 3
      : order.status === "Shipped"
      ? 2
      : 1;

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Track Order" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Ionicons
            name="car-outline"
            size={65}
            color={COLORS.white}
          />

          <Text style={styles.bannerTitle}>
            {order.status === "Cancelled"
              ? "Order Cancelled"
              : order.status === "Delivered"
              ? "Order Delivered"
              : "Your Order Status"}
          </Text>

          <Text style={styles.bannerText}>
            Order #{order.id}
          </Text>
        </View>

        {order.status === "Cancelled" ? (
          <View style={styles.cancelled}>
            <Text style={styles.cancelledText}>
              This order has been cancelled.
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.title}>
              Estimated Delivery
            </Text>

            <Text style={styles.delivery}>
              2–5 business days
            </Text>

            <Text style={styles.title}>
              Tracking History
            </Text>

            {steps.map((step, index) => {
              const completed = index <= currentStep;

              return (
                <View key={step.title} style={styles.step}>
                  <View style={styles.timeline}>
                    <View
                      style={[
                        styles.iconBox,
                        completed && styles.completed,
                      ]}
                    >
                      <Ionicons
                        name={step.icon}
                        size={24}
                        color={
                          completed
                            ? COLORS.white
                            : COLORS.textLight
                        }
                      />
                    </View>

                    {index < steps.length - 1 && (
                      <View
                        style={[
                          styles.line,
                          index < currentStep &&
                            styles.activeLine,
                        ]}
                      />
                    )}
                  </View>

                  <View style={styles.stepInfo}>
                    <Text
                      style={[
                        styles.stepTitle,
                        !completed && {
                          color: COLORS.textLight,
                        },
                      ]}
                    >
                      {step.title}
                    </Text>

                    <Text style={styles.description}>
                      {step.description}
                    </Text>

                    <Text style={styles.stepStatus}>
                      {index < currentStep
                        ? "Completed"
                        : index === currentStep
                        ? "In progress"
                        : "Pending"}
                    </Text>
                  </View>
                </View>
              );
            })}
          </>
        )}

        <View style={styles.address}>
          <Ionicons
            name="location-outline"
            size={28}
            color={COLORS.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitle}>
              Delivery Address
            </Text>

            <Text style={styles.description}>
              {order.address}
            </Text>
          </View>
        </View>

        <Text style={styles.note}>
          Demo tracking: delivery status is stored locally.
        </Text>

        <CustomButton
          title="Back to My Orders"
          onPress={() =>
            navigation.navigate("Orders")
          }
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
    padding: 20,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
  banner: {
    backgroundColor: COLORS.primary,
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 25,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
    textAlign: "center",
  },
  bannerText: {
    color: "#CCCCCC",
    fontSize: 14,
    marginTop: 10,
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 15,
  },
  delivery: {
    fontSize: 22,
    fontWeight: "600",
    color: COLORS.success,
    marginBottom: 20,
  },
  step: {
    flexDirection: "row",
    gap: 18,
  },
  timeline: {
    alignItems: "center",
    width: 50,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  completed: {
    backgroundColor: COLORS.success,
  },
  line: {
    width: 3,
    flex: 1,
    minHeight: 40,
    backgroundColor: COLORS.border,
  },
  activeLine: {
    backgroundColor: COLORS.success,
  },
  stepInfo: {
    flex: 1,
    paddingTop: 5,
    paddingBottom: 25,
  },
  stepTitle: {
    fontSize: 17,
    fontWeight: "bold",
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 21,
    marginTop: 6,
  },
  stepStatus: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 8,
    fontWeight: "600",
  },
  address: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    gap: 15,
    marginVertical: 20,
  },
  cancelled: {
    backgroundColor: "#FFF1F1",
    padding: 20,
    borderRadius: 14,
  },
  cancelledText: {
    color: COLORS.error,
    fontSize: 16,
    fontWeight: "600",
  },
  note: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "center",
    marginBottom: 15,
  },
});