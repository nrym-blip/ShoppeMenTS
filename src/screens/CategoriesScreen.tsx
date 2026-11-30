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
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Categories"
>;

export default function CategoriesScreen({
  navigation,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Categories" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Find Your Style</Text>

        <Text style={styles.subtitle}>
          Explore our men's fashion collections
        </Text>

        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate("Products", {
                categoryId: category.id,
                title: category.name,
              })
            }
          >
            <Image
              source={{ uri: category.image }}
              style={styles.image}
            />

            <View style={styles.info}>
              <Text style={styles.name}>
                {category.name}
              </Text>

              <Text style={styles.count}>
                {
                  products.filter(
                    (p) => p.category === category.id
                  ).length
                } products
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={24}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        ))}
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
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: COLORS.textLight,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 12,
    borderRadius: 18,
    marginBottom: 15,
    gap: 18,
  },
  image: {
    width: 95,
    height: 95,
    borderRadius: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  count: {
    color: COLORS.textLight,
    marginTop: 7,
  },
});