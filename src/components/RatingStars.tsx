import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";

interface Props {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export default function RatingStars({
  rating,
  size = 16,
  showValue = true,
}: Props) {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={
            rating >= star
              ? "star"
              : rating >= star - 0.5
              ? "star-half"
              : "star-outline"
          }
          size={size}
          color={COLORS.star}
        />
      ))}

      {showValue && (
        <Text style={styles.rating}>{rating.toFixed(1)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  rating: {
    fontSize: 13,
    color: COLORS.textLight,
    marginLeft: 5,
  },
});