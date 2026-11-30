import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Register"
>;

export default function RegisterScreen({
  navigation,
}: Props) {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must have at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!accepted) {
      setError("Please accept the terms.");
      return;
    }

    setLoading(true);

    const success = await register(
      name.trim(),
      email.trim(),
      password
    );

    setLoading(false);

    if (success) {
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    } else {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Create Account" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Join Shoppe Men</Text>

        <Text style={styles.subtitle}>
          Create your account and discover your style.
        </Text>

        <CustomInput
          label="Full Name"
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          icon="person-outline"
        />

        <CustomInput
          label="Email Address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="mail-outline"
        />

        <CustomInput
          label="Password"
          placeholder="Create password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        <CustomInput
          label="Confirm Password"
          placeholder="Repeat your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        <TouchableOpacity
          style={styles.terms}
          onPress={() => setAccepted(!accepted)}
        >
          <Ionicons
            name={accepted ? "checkbox" : "square-outline"}
            size={25}
            color={COLORS.primary}
          />

          <Text style={styles.termsText}>
            I agree to use this demonstration application.
          </Text>
        </TouchableOpacity>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
        />

        <View style={styles.bottom}>
          <Text style={styles.bottomText}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.link}>Sign In</Text>
          </TouchableOpacity>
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
    padding: 25,
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 28,
  },
  terms: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 15,
  },
  termsText: {
    flex: 1,
    color: COLORS.textLight,
    fontSize: 13,
    lineHeight: 20,
  },
  error: {
    color: COLORS.error,
    marginBottom: 12,
  },
  bottom: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 25,
  },
  bottomText: {
    color: COLORS.textLight,
  },
  link: {
    color: COLORS.primary,
    fontWeight: "bold",
  },
});