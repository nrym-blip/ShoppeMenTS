import React from "react";
import {
  View,
  Text,
  ScrollView,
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
import { useFavorites } from "../context/FavoritesContext";
import { COLORS } from "../theme/colors";
import ProductCard from "../components/ProductCard";
import ScreenHeader from "../components/ScreenHeader";
import EmptyState from "../components/EmptyState";

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, "Favorites">,
  NativeStackScreenProps<RootStackParamList>
>;

export default function FavoritesScreen({
  navigation,
}: Props) {
  const {
    favorites,
    toggleFavorite,
  } = useFavorites();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader
        title="My Favorites"
        showBack={false}
      />

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No Favorites Yet"
          message="Save the products you love and find them here."
          buttonTitle="Explore Products"
          onPress={() => navigation.navigate("Home")}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.count}>
            {favorites.length} saved products
          </Text>

          <View style={styles.grid}>
            {favorites.map((product) => (
              <View key={product.id} style={styles.item}>
                <ProductCard
                  product={product}
                  isFavorite={true}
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
        </ScrollView>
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
    maxWidth: 1000,
    alignSelf: "center",
  },
  count: {
    fontSize: 15,
    color: COLORS.textLight,
    marginBottom: 20,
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