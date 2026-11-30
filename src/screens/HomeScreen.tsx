import React from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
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
import { COLORS } from "../theme/colors";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, "Home">,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>SHOPPE MEN</Text>
            <Text style={styles.greeting}>
              Hello, {user?.name || "Guest"}!
            </Text>
          </View>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate("Notifications")}
          >
            <Ionicons name="notifications-outline" size={25} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.search}
          onPress={() => navigation.navigate("Search")}
        >
          <Ionicons name="search-outline" size={23} />
          <Text style={styles.searchText}>
            Search your style...
          </Text>
        </TouchableOpacity>

        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1000",
          }}
          style={styles.banner}
          imageStyle={{ borderRadius: 20 }}
        >
          <View style={styles.overlay}>
            <Text style={styles.collection}>
              NEW COLLECTION
            </Text>

            <Text style={styles.bannerTitle}>
              Elevate Your{"\n"}Everyday Style
            </Text>

            <Text style={styles.bannerText}>
              Discover premium men's fashion
            </Text>

            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => navigation.navigate("Products")}
            >
              <Text style={styles.shopText}>Shop Now</Text>
              <Ionicons name="arrow-forward" size={18} />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("Categories")}
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() =>
                navigation.navigate("Products", {
                  categoryId: category.id,
                  title: category.name,
                })
              }
            />
          ))}
        </ScrollView>

        <View style={styles.sale}>
          <Ionicons
            name="pricetag-outline"
            size={30}
            color={COLORS.white}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.saleTitle}>
              Special Offers
            </Text>
            <Text style={styles.saleText}>
              Save on your favorite styles
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Products", {
                title: "Special Offers",
                sort: "sale",
              })
            }
          >
            <Ionicons
              name="arrow-forward-circle"
              size={32}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Popular Products
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("Products")}
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {products.slice(0, 8).map((product) => (
            <View key={product.id} style={styles.gridItem}>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  brand: {
    fontSize: 23,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  greeting: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 5,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 14,
    gap: 12,
    marginBottom: 20,
  },
  searchText: {
    color: COLORS.textLight,
    fontSize: 15,
  },
  banner: {
    height: 250,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: COLORS.primary,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.48)",
    padding: 22,
    justifyContent: "center",
  },
  collection: {
    color: "#E5C69F",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 12,
  },
  bannerText: {
    color: COLORS.white,
    fontSize: 13,
  },
  shopButton: {
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
  },
  shopText: {
    fontWeight: "bold",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
  },
  seeAll: {
    color: COLORS.secondary,
    fontWeight: "600",
  },
  sale: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 16,
    marginTop: 25,
    gap: 15,
  },
  saleTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "bold",
  },
  saleText: {
    color: "#CCCCCC",
    fontSize: 13,
    marginTop: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",
  },
});