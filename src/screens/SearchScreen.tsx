import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  BottomTabParamList,
  RootStackParamList,
} from "../navigation/types";
import { products } from "../data/products";
import { useFavorites } from "../context/FavoritesContext";
import { COLORS } from "../theme/colors";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import ScreenHeader from "../components/ScreenHeader";

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, "Search">,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SearchScreen({
  navigation,
}: Props) {
  const [search, setSearch] = useState("");
  const { isFavorite, toggleFavorite } = useFavorites();

  const suggestions = [
    "Shirt",
    "Hoodie",
    "Sneakers",
    "Jacket",
    "Watch",
    "Jeans",
  ];

  const filtered = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Search" showBack={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          onFilter={() => navigation.navigate("Filters")}
        />

        {!search.trim() && (
          <View>
            <Text style={styles.title}>
              Popular Searches
            </Text>

            <View style={styles.suggestions}>
              {suggestions.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.chip}
                  onPress={() => setSearch(item)}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <Text style={styles.title}>
          {search.trim()
            ? `Results (${filtered.length})`
            : "Explore Products"}
        </Text>

        {filtered.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No Results"
            message="Try searching for another product."
            buttonTitle="Clear Search"
            onPress={() => setSearch("")}
          />
        ) : (
          <View style={styles.grid}>
            {filtered.map((product) => (
              <View key={product.id} style={styles.item}>
                <ProductCard
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onFavorite={() => toggleFavorite(product)}
                  onPress={() =>
                    navigation.navigate("ProductDetails", {
                      productId: product.id,
                    })
                  }
                />
              </View>
            ))}
          </View>
        )}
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
    padding: 18,
    width: "100%",
    maxWidth: 1000,
    alignSelf: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 18,
  },
  suggestions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  item: {
    width: "48%",
  },
});