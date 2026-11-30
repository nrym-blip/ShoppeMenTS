import React, { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { products } from "../data/products";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import RatingStars from "../components/RatingStars";

type Props = NativeStackScreenProps<RootStackParamList, "Reviews">;

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export default function ReviewsScreen({ route }: Props) {
  const { user } = useAuth();
  const product = products.find((item) => item.id === route.params.productId);

  const storageKey = `shoppe_reviews_${route.params.productId}`;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    AsyncStorage.getItem(storageKey)
      .then((value) => setReviews(value ? JSON.parse(value) : []))
      .catch(() => setReviews([]))
      .finally(() => setReady(true));
  }, [storageKey]);

  const submit = async () => {
    if (!ready) return;

    if (comment.trim().length < 3) {
      setError("Please write your review.");
      return;
    }

    const review: Review = {
      id: Date.now().toString(),
      name: user?.name || "Guest",
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString(),
    };

    const updated = [review, ...reviews];

    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(updated));
      setReviews(updated);
      setComment("");
      setRating(5);
      setError("");
    } catch {
      setError("Unable to save review.");
    }
  };

  const average = reviews.length
    ? reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length
    : product?.rating || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Customer Reviews" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.product}>{product?.name || "Product"}</Text>
          <Text style={styles.score}>{average.toFixed(1)}</Text>
          <RatingStars rating={average} size={24} />
          <Text style={styles.subtitle}>{reviews.length} local reviews</Text>
        </View>

        <Text style={styles.title}>Write a Review</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRating(star)}>
              <Ionicons
                name={star <= rating ? "star" : "star-outline"}
                size={36}
                color={COLORS.star}
              />
            </TouchableOpacity>
          ))}
        </View>

        <CustomInput
          label="Your Review"
          placeholder="Share your experience..."
          value={comment}
          onChangeText={setComment}
          multiline
        />

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton title="Submit Review" onPress={submit} />

        <Text style={styles.title}>All Reviews</Text>

        {reviews.length === 0 && (
          <Text style={styles.subtitle}>Be the first to write a review.</Text>
        )}

        {reviews.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.date}</Text>
            </View>

            <RatingStars rating={item.rating} size={18} />
            <Text style={styles.comment}>{item.comment}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 700, alignSelf: "center" },
  summary: { backgroundColor: COLORS.surface, padding: 25, borderRadius: 20, alignItems: "center" },
  product: { fontSize: 20, fontWeight: "bold", textAlign: "center" },
  score: { fontSize: 50, fontWeight: "bold", marginVertical: 12 },
  subtitle: { color: COLORS.textLight, marginTop: 8, fontSize: 13 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 22 },
  stars: { flexDirection: "row", justifyContent: "center", gap: 12, marginBottom: 25 },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 16, padding: 18, marginBottom: 15 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  name: { fontSize: 16, fontWeight: "bold" },
  comment: { fontSize: 15, lineHeight: 23, marginTop: 12 },
  error: { color: COLORS.error, marginBottom: 12 },
});