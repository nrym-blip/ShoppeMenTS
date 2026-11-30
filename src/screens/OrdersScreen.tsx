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
import OrderCard from "../components/OrderCard";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Orders"
>;

const filters = [
  "All",
  "Processing",
  "Delivered",
  "Cancelled",
];

export default function OrdersScreen({
  navigation,
}: Props) {
  const { orders } = useOrders();
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? orders
      : orders.filter((order) => order.status === filter);

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="My Orders" />

      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {filters.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.chip,
                filter === item && styles.active,
              ]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={{
                  color:
                    filter === item
                      ? COLORS.white
                      : COLORS.primary,
                  fontWeight: "500",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {filtered.length === 0 ? (
        <EmptyState
          icon="receipt-outline"
          title="No Orders Found"
          message="Your orders will appear here after checkout."
          buttonTitle="Explore Products"
          onPress={() =>
            navigation.navigate("MainTabs", {
              screen: "Home",
            })
          }
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.count}>
            {filtered.length} orders
          </Text>

          {filtered.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() =>
                navigation.navigate("OrderDetails", {
                  orderId: order.id,
                })
              }
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  filterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  chip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 22,
    marginRight: 10,
  },
  active: {
    backgroundColor: COLORS.primary,
  },
  content: {
    padding: 20,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  count: {
    color: COLORS.textLight,
    marginBottom: 18,
    fontSize: 15,
  },
});