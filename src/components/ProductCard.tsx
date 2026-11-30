import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Product } from "../types";
import { COLORS } from "../theme/colors";
import RatingStars from "./RatingStars";

interface Props {
  product: Product;
  isFavorite?: boolean;
  onPress: () => void;
  onFavorite?: () => void;
}

export default function ProductCard({
  product,
  isFavorite = false,
  onPress,
  onFavorite,
}: Props) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
        />

        {product.oldPrice && (
          <View style={styles.discount}>
            <Text style={styles.discountText}>
              -{Math.round(
                (1 - product.price / product.oldPrice) * 100
              )}%
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.favorite}
        onPress={onFavorite}
      >
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={23}
          color={isFavorite ? COLORS.error : COLORS.primary}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={onPress} style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <RatingStars rating={product.rating} size={12} />

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {product.price.toLocaleString()} ₸
          </Text>

          {product.oldPrice && (
            <Text style={styles.oldPrice}>
              {product.oldPrice.toLocaleString()} ₸
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 140,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 190,
    backgroundColor: COLORS.surface,
    resizeMode: "cover",
  },
  favorite: {
    position: "absolute",
    right: 10,
    top: 10,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  discount: {
    position: "absolute",
    left: 10,
    top: 10,
    backgroundColor: COLORS.primary,
    padding: 6,
    borderRadius: 6,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  info: {
    padding: 12,
    gap: 7,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
  priceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 7,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  oldPrice: {
    fontSize: 12,
    color: COLORS.textLight,
    textDecorationLine: "line-through",
  },
});