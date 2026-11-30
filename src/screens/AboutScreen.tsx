import React from "react";
import {
  View, Text, Image, ScrollView, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";

const features = [
  {
    icon: "shirt-outline" as const,
    title: "Premium Fashion",
    description: "Modern clothing and accessories for men.",
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Easy Shopping",
    description: "A simple and convenient shopping experience.",
  },
  {
    icon: "car-outline" as const,
    title: "Delivery",
    description: "A demonstration of nationwide delivery in Kazakhstan.",
  },
  {
    icon: "heart-outline" as const,
    title: "Customer First",
    description: "Discover products that match your personal style.",
  },
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="About Us" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandBox}>
          <Ionicons name="bag-handle-outline" size={65} color={COLORS.white} />
          <Text style={styles.brand}>SHOPPE MEN</Text>
          <Text style={styles.slogan}>Style. Confidence. Everyday.</Text>
        </View>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1000",
          }}
          style={styles.image}
        />

        <Text style={styles.title}>Our Story</Text>

        <Text style={styles.paragraph}>
          Shoppe Men is a modern mobile shopping application designed
          for men's clothing, footwear and accessories. Our goal is to
          make discovering personal style simple and enjoyable.
        </Text>

        <Text style={styles.title}>Our Mission</Text>

        <Text style={styles.paragraph}>
          To create a convenient digital shopping experience with
          intuitive navigation, attractive design and useful features.
        </Text>

        <Text style={styles.title}>Why Shoppe Men?</Text>

        {features.map((item) => (
          <View key={item.title} style={styles.card}>
            <View style={styles.icon}>
              <Ionicons name={item.icon} size={27} color={COLORS.primary} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          </View>
        ))}

        <View style={styles.info}>
          <Text style={styles.name}>Application Information</Text>
          <Text style={styles.description}>Version: 1.0.0</Text>
          <Text style={styles.description}>React Native • Expo • TypeScript</Text>
          <Text style={styles.description}>Educational Mobile Application</Text>
          <Text style={styles.description}>Kazakhstan, 2026</Text>
        </View>

        <Text style={styles.footer}>© 2026 Shoppe Men</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 800, alignSelf: "center" },
  brandBox: { backgroundColor: COLORS.primary, padding: 35, borderRadius: 22, alignItems: "center" },
  brand: { fontSize: 29, fontWeight: "bold", letterSpacing: 4, color: COLORS.white, marginTop: 15 },
  slogan: { color: "#D5C1A7", marginTop: 12, fontSize: 14 },
  image: { width: "100%", height: 250, borderRadius: 20, marginTop: 20, backgroundColor: COLORS.surface },
  title: { fontSize: 24, fontWeight: "bold", marginTop: 25, marginBottom: 15 },
  paragraph: { color: COLORS.textLight, fontSize: 16, lineHeight: 26 },
  card: { flexDirection: "row", alignItems: "center", gap: 15, padding: 16, borderWidth: 1, borderColor: COLORS.border, borderRadius: 15, marginBottom: 14 },
  icon: { width: 50, height: 50, borderRadius: 14, backgroundColor: COLORS.surface, alignItems: "center", justifyContent: "center" },
  name: { fontSize: 17, fontWeight: "bold" },
  description: { color: COLORS.textLight, fontSize: 14, lineHeight: 21, marginTop: 7 },
  info: { backgroundColor: COLORS.surface, padding: 22, borderRadius: 16, marginTop: 20 },
  footer: { textAlign: "center", color: COLORS.textLight, marginVertical: 25 },
});