import React from "react";
import {
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Category } from "../types";
import { COLORS } from "../theme/colors";

interface Props {
  category: Category;
  onPress: () => void;
}

export default function CategoryCard({
  category,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: category.image }}
        style={styles.image}
      />

      <Text style={styles.name}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 85,
    alignItems: "center",
    marginRight: 12,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.surface,
  },
  name: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.text,
    marginTop: 8,
    textAlign: "center",
  },
});