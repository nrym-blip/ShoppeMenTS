import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { COLORS } from "../theme/colors";

interface Props {
  sizes: string[];
  selectedSize: string;
  onSelect: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
}: Props) {
  return (
    <View>
      <Text style={styles.label}>Select Size</Text>

      <View style={styles.row}>
        {sizes.map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => onSelect(size)}
            style={[
              styles.item,
              selectedSize === size && styles.active,
            ]}
          >
            <Text
              style={[
                styles.text,
                selectedSize === size && styles.activeText,
              ]}
            >
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: COLORS.text,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  item: {
    minWidth: 48,
    height: 45,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  active: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  text: {
    color: COLORS.text,
    fontWeight: "500",
  },
  activeText: {
    color: COLORS.white,
  },
});