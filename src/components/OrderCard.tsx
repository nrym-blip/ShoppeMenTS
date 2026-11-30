import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Order } from "../types";
import { COLORS } from "../theme/colors";

interface Props {
  order: Order;
  onPress: () => void;
}

export default function OrderCard({
  order,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.header}>
        <Text style={styles.id}>Order #{order.id}</Text>

        <View style={styles.statusBox}>
          <Text style={styles.status}>{order.status}</Text>
        </View>
      </View>

      <Text style={styles.date}>{order.date}</Text>

      <View style={styles.images}>
        {order.items.slice(0, 3).map((item, index) => (
          <Image
            key={index}
            source={{ uri: item.product.image }}
            style={styles.image}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.count}>
          {order.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          )} items
        </Text>

        <Text style={styles.total}>
          {order.total.toLocaleString()} ₸
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginBottom: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  id: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
  },
  statusBox: {
    backgroundColor: "#E5F5EC",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  status: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: "600",
  },
  date: {
    color: COLORS.textLight,
    fontSize: 13,
    marginTop: 8,
  },
  images: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 15,
  },
  image: {
    width: 65,
    height: 75,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  count: {
    color: COLORS.textLight,
    fontSize: 14,
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },
});