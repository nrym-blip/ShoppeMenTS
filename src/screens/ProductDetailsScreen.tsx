import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { products } from "../data/products";
import { COLORS } from "../theme/colors";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import ScreenHeader from "../components/ScreenHeader";
import RatingStars from "../components/RatingStars";
import SizeSelector from "../components/SizeSelector";
import QuantitySelector from "../components/QuantitySelector";
import CustomButton from "../components/CustomButton";
import EmptyState from "../components/EmptyState";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "ProductDetails"
>;

export default function ProductDetailsScreen({
  navigation,
  route,
}: Props) {
  const product = products.find(
    (item) => item.id === route.params.productId
  );

  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [size, setSize] = useState(
    product?.sizes[0] || ""
  );

  const [color, setColor] = useState(
    product?.colors[0] || ""
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Product" />
        <EmptyState
          title="Product Not Found"
          message="This product is unavailable."
        />
      </SafeAreaView>
    );
  }

  const handleAdd = () => {
    addToCart(product, size, color, quantity);
    setAdded(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Product Details"
        rightIcon={
          isFavorite(product.id)
            ? "heart"
            : "heart-outline"
        }
        onRightPress={() => toggleFavorite(product)}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>{product.name}</Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Reviews", {
                productId: product.id,
              })
            }
          >
            <RatingStars rating={product.rating} size={20} />

            <Text style={styles.reviewLink}>
              View customer reviews
            </Text>
          </TouchableOpacity>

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

          <View style={styles.line} />

          <Text style={styles.label}>Description</Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          <View style={styles.section}>
            <SizeSelector
              sizes={product.sizes}
              selectedSize={size}
              onSelect={(value) => {
                setSize(value);
                setAdded(false);
              }}
            />
          </View>

          <Text style={styles.label}>Select Color</Text>

          <View style={styles.colors}>
            {product.colors.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.colorButton,
                  color === item && styles.activeColor,
                ]}
                onPress={() => {
                  setColor(item);
                  setAdded(false);
                }}
              >
                <Text
                  style={{
                    color:
                      color === item
                        ? COLORS.white
                        : COLORS.primary,
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.quantityRow}>
            <Text style={styles.label}>Quantity</Text>

            <QuantitySelector
              quantity={quantity}
              onIncrease={() => {
                setQuantity(quantity + 1);
                setAdded(false);
              }}
              onDecrease={() => {
                setQuantity(Math.max(1, quantity - 1));
                setAdded(false);
              }}
            />
          </View>

          {added && (
            <Text style={styles.success}>
              Successfully added to your cart!
            </Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.total}>
          Total: {(product.price * quantity).toLocaleString()} ₸
        </Text>

        <CustomButton
          title="Add to Cart"
          onPress={handleAdd}
        />

        <CustomButton
          title="View Cart"
          variant="outline"
          onPress={() =>
            navigation.navigate("MainTabs", {
              screen: "Cart",
            })
          }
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
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  image: {
    width: "100%",
    height: 340,
    backgroundColor: COLORS.surface,
    resizeMode: "cover",
  },
  info: {
    padding: 22,
  },
  name: {
    fontSize: 27,
    fontWeight: "bold",
    marginBottom: 12,
  },
  reviewLink: {
    color: COLORS.secondary,
    marginTop: 7,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginVertical: 20,
  },
  price: {
    fontSize: 27,
    fontWeight: "bold",
  },
  oldPrice: {
    color: COLORS.textLight,
    textDecorationLine: "line-through",
    fontSize: 17,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 20,
  },
  label: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 10,
  },
  description: {
    color: COLORS.textLight,
    lineHeight: 24,
    fontSize: 15,
  },
  section: {
    marginVertical: 25,
  },
  colors: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 25,
  },
  colorButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  activeColor: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  quantityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  success: {
    color: COLORS.success,
    marginTop: 20,
    fontWeight: "600",
  },
  footer: {
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
});