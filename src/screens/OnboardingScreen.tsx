import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import CustomButton from "../components/CustomButton";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Onboarding"
>;

const slides = [
  {
    title: "Discover Your Style",
    description:
      "Explore the latest men's fashion and find your perfect everyday look.",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900",
  },
  {
    title: "Premium Collection",
    description:
      "Shop high-quality clothing, shoes and accessories in one place.",
    image:
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=900",
  },
  {
    title: "Easy Shopping",
    description:
      "Choose your favorites and enjoy a simple shopping experience.",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900",
  },
];

export default function OnboardingScreen({
  navigation,
}: Props) {
  const [index, setIndex] = useState(0);

  const slide = slides[index];

  const next = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      navigation.replace("Login");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.brand}>SHOPPE MEN</Text>

        <TouchableOpacity
          onPress={() => navigation.replace("Login")}
        >
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      <Image
        source={{ uri: slide.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <Text style={styles.title}>{slide.title}</Text>

        <Text style={styles.description}>
          {slide.description}
        </Text>

        <CustomButton
          title={
            index === slides.length - 1
              ? "Get Started"
              : "Next"
          }
          onPress={next}
        />

        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.login}>
            Already have an account? Sign In
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  brand: {
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  skip: {
    color: COLORS.textLight,
    fontSize: 15,
  },
  image: {
    flex: 1,
    width: "90%",
    minHeight: 180,
    alignSelf: "center",
    borderRadius: 25,
    backgroundColor: COLORS.surface,
    resizeMode: "cover",
  },
  content: {
    padding: 24,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 7,
    marginBottom: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 25,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: COLORS.text,
  },
  description: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
    lineHeight: 23,
    marginVertical: 16,
  },
  login: {
    textAlign: "center",
    color: COLORS.textLight,
    marginTop: 15,
    fontSize: 14,
  },
});