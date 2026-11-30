import React from "react";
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
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  BottomTabParamList,
  RootStackParamList,
} from "../navigation/types";
import { useCart } from "../context/CartContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import EmptyState from "../components/EmptyState";
import QuantitySelector from "../components/QuantitySelector";
import CustomButton from "../components/CustomButton";

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, "Cart">,
  NativeStackScreenProps<RootStackParamList>
>;

export default function CartScreen({
  navigation,
}: Props) {
  const {
    items,
    total,
    totalItems,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const delivery = total >= 30000 ? 0 : 1500;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Shopping Cart" showBack={false} />

      {items.length === 0 ? (
        <EmptyState
          icon="cart-outline"
          title="Your Cart is Empty"
          message="Discover our collection and add your favorite products."
          buttonTitle="Start Shopping"
          onPress={() => navigation.navigate("Home")}
        />
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.count}>
              {totalItems} items in your cart
            </Text>

            {items.map((item) => (
              <View
                key={`${item.product.id}-${item.size}-${item.color}`}
                style={styles.card}
              >
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("ProductDetails", {
                      productId: item.product.id,
                    })
                  }
                >
                  <Image
                    source={{ uri: item.product.image }}
                    style={styles.image}
                  />
                </TouchableOpacity>

                <View style={styles.info}>
                  <View style={styles.topRow}>
                    <Text style={styles.name}>
                      {item.product.name}
                    </Text>

                    <TouchableOpacity
                      onPress={() =>
                        removeFromCart(
                          item.product.id,
                          item.size,
                          item.color
                        )
                      }
                    >
                      <Ionicons
                        name="trash-outline"
                        size={22}
                        color={COLORS.error}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.details}>
                    Size: {item.size} | {item.color}
                  </Text>

                  <Text style={styles.price}>
                    {(item.product.price * item.quantity)
                      .toLocaleString()} ₸
                  </Text>

                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrease={() =>
                      updateQuantity(
                        item.product.id,
                        item.size,
                        item.color,
                        item.quantity + 1
                      )
                    }
                    onDecrease={() =>
                      updateQuantity(
                        item.product.id,
                        item.size,
                        item.color,
                        item.quantity - 1
                      )
                    }
                  />
                </View>
              </View>
            ))}

            <View style={styles.deliveryBox}>
              <Ionicons
                name="car-outline"
                size={28}
                color={COLORS.success}
              />

              <Text style={styles.deliveryText}>
                {delivery === 0
                  ? "You qualify for free delivery!"
                  : "Free delivery on orders over 30,000 ₸"}
              </Text>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Subtotal</Text>

              <Text style={styles.value}>
                {total.toLocaleString()} ₸
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.label}>Delivery</Text>

              <Text style={styles.value}>
                {delivery === 0
                  ? "Free"
                  : `${delivery.toLocaleString()} ₸`}
              </Text>
            </View>

            <View style={styles.line} />

            <View style={styles.summaryRow}>
              <Text style={styles.total}>Total</Text>

              <Text style={styles.total}>
                {(total + delivery).toLocaleString()} ₸
              </Text>
            </View>

            <CustomButton
              title="Proceed to Checkout"
              onPress={() =>
                navigation.navigate("Checkout")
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
    padding: 18,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  count: {
    color: COLORS.textLight,
    marginBottom: 18,
    fontSize: 15,
  },
  card: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 15,
    gap: 14,
  },
  image: {
    width: 100,
    height: 135,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  info: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
  },
  details: {
    color: COLORS.textLight,
    fontSize: 13,
    marginVertical: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  deliveryBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#EAF7EF",
    padding: 16,
    borderRadius: 12,
  },
  deliveryText: {
    flex: 1,
    color: COLORS.success,
    fontSize: 14,
    fontWeight: "500",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    color: COLORS.textLight,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
  line: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 15,
  },
  total: {
    fontSize: 23,
    fontWeight: "bold",
  },
});