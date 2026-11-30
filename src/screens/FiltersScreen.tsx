import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { categories } from "../data/categories";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Filters"
>;

export default function FiltersScreen({
  navigation,
}: Props) {
  const [categoryId, setCategoryId] = useState("");
  const [maxPrice, setMaxPrice] = useState(0);
  const [sort, setSort] = useState("default");

  const prices = [0, 10000, 20000, 30000, 50000];

  const sorting = [
    { value: "default", label: "Recommended" },
    { value: "low", label: "Price: Low to High" },
    { value: "high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rating" },
  ];

  const reset = () => {
    setCategoryId("");
    setMaxPrice(0);
    setSort("default");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Filters" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Category</Text>

        <View style={styles.row}>
          {[
            { id: "", name: "All" },
            ...categories,
          ].map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.chip,
                categoryId === category.id &&
                  styles.active,
              ]}
              onPress={() => setCategoryId(category.id)}
            >
              <Text
                style={{
                  color:
                    categoryId === category.id
                      ? COLORS.white
                      : COLORS.primary,
                }}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.title}>Maximum Price</Text>

        <View style={styles.row}>
          {prices.map((price) => (
            <TouchableOpacity
              key={price}
              style={[
                styles.chip,
                maxPrice === price && styles.active,
              ]}
              onPress={() => setMaxPrice(price)}
            >
              <Text
                style={{
                  color:
                    maxPrice === price
                      ? COLORS.white
                      : COLORS.primary,
                }}
              >
                {price === 0
                  ? "Any Price"
                  : `${price.toLocaleString()} ₸`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.title}>Sort By</Text>

        {sorting.map((item) => (
          <TouchableOpacity
            key={item.value}
            style={styles.option}
            onPress={() => setSort(item.value)}
          >
            <Text style={styles.optionText}>
              {item.label}
            </Text>

            <Ionicons
              name={
                sort === item.value
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={25}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title="Apply Filters"
          onPress={() =>
            navigation.replace("Products", {
              title: "Filtered Products",
              categoryId: categoryId || undefined,
              maxPrice: maxPrice || undefined,
              sort,
            })
          }
        />

        <CustomButton
          title="Reset Filters"
          variant="outline"
          onPress={reset}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 22,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  active: {
    backgroundColor: COLORS.primary,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionText: {
    fontSize: 16,
  },
  footer: {
    padding: 20,
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
  },
});