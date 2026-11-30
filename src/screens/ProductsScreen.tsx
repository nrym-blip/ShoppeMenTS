import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { products } from "../data/products";
import { COLORS } from "../theme/colors";
import { useFavorites } from "../context/FavoritesContext";
import ScreenHeader from "../components/ScreenHeader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Products"
>;

export default function ProductsScreen({
  navigation,
  route,
}: Props) {
  const params = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState("");
  const [localSort, setLocalSort] = useState("");

  const sort = localSort || params?.sort || "default";

  let filtered = products.filter((product) => {
    const categoryMatch =
      !params?.categoryId ||
      product.category === params.categoryId;

    const priceMatch =
      !params?.maxPrice ||
      product.price <= params.maxPrice;

    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const saleMatch =
      params?.sort !== "sale" ||
      !!product.oldPrice;

    return (
      categoryMatch &&
      priceMatch &&
      searchMatch &&
      saleMatch
    );
  });

  if (sort === "low") {
    filtered = [...filtered].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filtered = [...filtered].sort(
      (a, b) => b.price - a.price
    );
  }

  if (sort === "rating") {
    filtered = [...filtered].sort(
      (a, b) => b.rating - a.rating
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title={params?.title || "All Products"}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          onFilter={() => navigation.navigate("Filters")}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 15 }}
        >
          {[
            ["default", "All"],
            ["low", "Lowest Price"],
            ["high", "Highest Price"],
            ["rating", "Top Rated"],
          ].map(([value, label]) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.chip,
                sort === value && styles.activeChip,
              ]}
              onPress={() => setLocalSort(value)}
            >
              <Text
                style={{
                  color:
                    sort === value
                      ? COLORS.white
                      : COLORS.primary,
                }}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.result}>
          {filtered.length} products found
        </Text>

        {filtered.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No Products Found"
            message="Try changing your search or filters."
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
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginRight: 8,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
  },
  result: {
    color: COLORS.textLight,
    marginBottom: 15,
    fontSize: 14,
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