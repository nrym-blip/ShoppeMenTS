import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Splash"
>;

export default function SplashScreen({ navigation }: Props) {
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.replace("MainTabs");
      } else {
        navigation.replace("Onboarding");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [loading, isAuthenticated, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons
          name="bag-handle-outline"
          size={65}
          color={COLORS.white}
        />
      </View>

      <Text style={styles.title}>SHOPPE</Text>
      <Text style={styles.subtitle}>M E N</Text>

      <Text style={styles.slogan}>
        Style. Confidence. Everyday.
      </Text>

      <ActivityIndicator
        size="small"
        color={COLORS.secondary}
        style={styles.loading}
      />

      <Text style={styles.footer}>
        MEN'S FASHION STORE
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 115,
    height: 115,
    borderRadius: 32,
    backgroundColor: COLORS.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 46,
    fontWeight: "bold",
    color: COLORS.white,
    letterSpacing: 7,
  },
  subtitle: {
    fontSize: 24,
    color: COLORS.secondary,
    fontWeight: "600",
    marginTop: 5,
  },
  slogan: {
    color: "#BBBBBB",
    fontSize: 14,
    marginTop: 20,
  },
  loading: {
    marginTop: 40,
  },
  footer: {
    position: "absolute",
    bottom: 45,
    color: "#888888",
    fontSize: 11,
    letterSpacing: 3,
  },
});